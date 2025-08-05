package importers

import (
	"fmt"
	"log"
	"mtg-trader/internal/models"
	"mtg-trader/internal/services"
	"mtg-trader/internal/utils"
	"os"
	"time"

	"gorm.io/gorm"
)

func RulingsImporter(db *gorm.DB) {

	// Auto-migrate schema
	db.AutoMigrate(&models.Ruling{})

	bulkData, err := utils.GetBulkDataURL()
	if err != nil {
		panic(err)
	}

	if len(bulkData.Data) == 0 {
		log.Fatal("No bulk data available")
		return
	}

	url := ""
	for _, item := range bulkData.Data {
		if item.Type == "rulings" {
			url = item.DownloadURI
			break
		}
	}
	if url == "" {
		log.Fatal("No rulings found in bulk data")
		return
	}

	fmt.Println("Downloading bulk data from:", url)
	filepath := "temp/rulings.json"
	if err := utils.DownloadBulkFile(url, filepath); err != nil {
		panic(err)
	}

	fmt.Println("Importing rulings into database...")
	if err := services.ImportRulings(db, filepath); err != nil {
		panic(err)
	}

	log.Println("Rulings import completed successfully")
	// Delete the temporary file after import
	if err := os.Remove(filepath); err != nil {
		log.Println("Error deleting temporary file:", err)
	}

	// Log the import
	importLog := models.ImportLog{
		ImportType: "rulings",
		RunAt:      time.Now().UTC(),
	}
	if err := db.Create(&importLog).Error; err != nil {
		log.Println("Error logging import:", err)
	}
}
