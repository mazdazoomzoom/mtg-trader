package services

import (
	"mtg-trader/internal/models"

	"gorm.io/gorm"
)

func GetSets(db *gorm.DB) (*[]models.Set, error) {
	// Fetch all sets from the database
	var sets []models.Set
	err := db.Order("release_date desc").Find(&sets).Error
	if err != nil {
		return nil, err
	}
	return &sets, nil
}

func GetSetByCode(db *gorm.DB, code string) (*models.Set, error) {
	// Fetch a specific set by its code
	var set models.Set
	err := db.Where("code = ?", code).First(&set).Error
	if err != nil {
		return nil, err
	}
	return &set, nil
}

func GetSetByName(db *gorm.DB, name string) (*models.Set, error) {
	// Fetch a specific set by its name
	var set models.Set
	err := db.Where("name = ?", name).First(&set).Error
	if err != nil {
		return nil, err
	}
	return &set, nil
}
