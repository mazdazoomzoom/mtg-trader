package importers

import (
	"fmt"
	"log"
	"mtg-trader/internal/models"
	"mtg-trader/internal/services"
	"time"

	"gorm.io/gorm"
)

func SetImporter(db *gorm.DB) {
	// Auto-migrate schema
	db.AutoMigrate(&models.Set{})

	if err := services.ImportSets(db); err != nil {
		log.Fatal("Failed to import sets:", err)
		return
	}

	log.Println("Sets import completed successfully")
	fmt.Println("Sets imported successfully")

	// Log the import
	importLog := models.ImportLog{
		ImportType: "sets",
		RunAt:      time.Now().UTC(),
	}
	if err := db.Create(&importLog).Error; err != nil {
		log.Println("Error logging import:", err)
	}
}
