package services

import (
	"encoding/json"
	"mtg-trader/internal/models"
	"os"

	"gorm.io/gorm"
	"gorm.io/gorm/clause"
)

func ImportOracleCards(db *gorm.DB, filepath string) error {
	file, err := os.Open(filepath)
	if err != nil {
		return err
	}
	defer file.Close()

	decoder := json.NewDecoder(file)

	// Bulk file is an array -> read start token "["
	_, err = decoder.Token()
	if err != nil {
		return err
	}

	batch := make([]models.OracleCard, 0, 1000)

	for decoder.More() {
		var card models.OracleCard
		if err := decoder.Decode(&card); err != nil {
			return err
		}

		batch = append(batch, card)
		if len(batch) >= 1000 {
			if err := db.Clauses(
				// Upsert (Replace existing if conflict)
				clause.OnConflict{
					UpdateAll: true,
				},
			).Create(&batch).Error; err != nil {
				return err
			}
			batch = batch[:0] // Reset the batch
		}
	}

	// Flush last batch
	if len(batch) > 0 {
		if err := db.Clauses(
			clause.OnConflict{UpdateAll: true},
		).Create(&batch).Error; err != nil {
			return err
		}
	}

	return nil
}
