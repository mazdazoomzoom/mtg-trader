package models

import "github.com/google/uuid"

type Ruling struct {
	ID          uuid.UUID `gorm:"type:uuid;default:gen_random_uuid();primaryKey"`
	OracleID    uuid.UUID `gorm:"type:uuid;index" json:"oracle_id"`
	Source      string    `json:"source"`
	PublishedAt string    `json:"published_at"`
	Comment     string    `json:"comment"`
}
