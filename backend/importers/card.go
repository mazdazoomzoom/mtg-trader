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

func CardImporter(db *gorm.DB) {
	// Auto-migrate schema
	db.AutoMigrate(&models.Card{})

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
		if item.Type == "default_cards" {
			url = item.DownloadURI
			break
		}
	}
	if url == "" {
		log.Fatal("No default_cards found in bulk data")
		return
	}

	fmt.Println("Downloading bulk data from:", url)
	filepath := "temp/default_cards.json"
	if err := utils.DownloadBulkFile(url, filepath); err != nil {
		panic(err)
	}

	fmt.Println("Importing cards into database...")
	if err := services.ImportCards(db, filepath); err != nil {
		panic(err)
	}

	fmt.Println("Cards imported successfully")
	// Delete the temporary file after import
	if err := os.Remove(filepath); err != nil {
		log.Println("Error deleting temporary file:", err)
	}

	// Log the import
	importLog := models.ImportLog{
		ImportType: "all_cards",
		RunAt:      time.Now().UTC(),
	}
	if err := db.Create(&importLog).Error; err != nil {
		log.Println("Error logging import:", err)
	}
}
