package models

import "time"

type ImportLog struct {
	ID         uint      `gorm:"primaryKey"`
	ImportType string    `gorm:"index"` // e.g. "all_cards", "oracle_cards", "prices"
	RunAt      time.Time `gorm:"index"`
}
