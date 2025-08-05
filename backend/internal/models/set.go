package models

type Set struct {
	Code        string `gorm:"primaryKey"`
	Name        string `gorm:"index"`
	ReleaseDate string `json:"released_at"`
	SetType     string `json:"set_type"`
	CardCount   int    `json:"card_count"`
	IconSvg     string `gorm:"type:text"`
}
