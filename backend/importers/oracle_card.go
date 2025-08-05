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

func OracleCardsImporter(db *gorm.DB) {
	// Auto-migrate schema
	db.AutoMigrate(&models.OracleCard{})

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
		if item.Type == "oracle_cards" {
			url = item.DownloadURI
			break
		}
	}
	if url == "" {
		log.Fatal("No oracle cards found in bulk data")
		return
	}

	fmt.Println("Downloading bulk data from:", url)
	filepath := "temp/oracle_cards.json"
	if err := utils.DownloadBulkFile(url, filepath); err != nil {
		panic(err)
	}

	fmt.Println("Importing oracle cards into database...")
	if err := services.ImportOracleCards(db, filepath); err != nil {
		panic(err)
	}

	fmt.Println("Oracle Cards imported successfully")
	// Delete the temporary file after import
	if err := os.Remove(filepath); err != nil {
		log.Println("Error deleting temporary file:", err)
	}

	// Log the import
	importLog := models.ImportLog{
		ImportType: "oracle_cards",
		RunAt:      time.Now().UTC(),
	}
	if err := db.Create(&importLog).Error; err != nil {
		log.Println("Error logging import:", err)
	}
}
