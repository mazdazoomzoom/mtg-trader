package services

import (
	"mtg-trader/internal/models"

	"gorm.io/gorm"
)

func GetRandomCard(db *gorm.DB) (*models.Card, error) {
	var oracle_card models.OracleCard
	err := db.Order("random()").First(&oracle_card).Error
	if err != nil {
		return nil, err
	}

	// Get random printing for the card
	var cards []models.Card
	err = db.Where("oracle_id = ?", oracle_card.OracleID).Order("random()").Find(&cards).Error
	if err != nil || len(cards) == 0 {
		return nil, err
	}

	card := cards[0]
	return &card, nil
}

func GetCardsBySetCode(db *gorm.DB, setCode string) ([]models.Card, error) {
	var cards []models.Card
	err := db.Where("set_code = ?", setCode).Find(&cards).Error
	if err != nil {
		return nil, err
	}
	return cards, nil
}
