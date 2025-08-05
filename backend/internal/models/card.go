package models

import (
	"github.com/google/uuid"
	"github.com/lib/pq"
	"gorm.io/datatypes"
)

type Card struct {
	ID            uuid.UUID      `gorm:"type:uuid;primaryKey;" json:"id"`
	OracleID      uuid.UUID      `gorm:"type:uuid;index" json:"oracle_id"`
	Name          string         `gorm:"index" json:"name"`
	Lang          string         `json:"lang"`
	ReleasedAt    *string        `json:"released_at"`
	ManaCost      string         `json:"mana_cost"`
	Cmc           float64        `gorm:"index" json:"cmc"`
	TypeLine      string         `gorm:"index" json:"type_line"`
	OracleText    string         `json:"oracle_text"`
	Rarity        string         `gorm:"index" json:"rarity"`
	SetCode       string         `gorm:"index" json:"set"`
	SetName       string         `json:"set_name"`
	Colors        pq.StringArray `gorm:"type:text[];index:,using:GIN" json:"colors"`
	ColorIdentity pq.StringArray `gorm:"type:text[];index:,using:GIN" json:"color_identity"`
	Keywords      pq.StringArray `gorm:"type:text[];index:,using:GIN" json:"keywords"`
	SearchVector  string         `gorm:"type:tsvector;index:,using:GIN" json:"-"`
	Legalities    datatypes.JSON `gorm:"type:jsonb" json:"legalities"`
	Prices        datatypes.JSON `gorm:"type:jsonb" json:"prices"`
	ImageUris     datatypes.JSON `gorm:"type:jsonb" json:"image_uris"`
	EdhrecRank    *int           `gorm:"index" json:"edhrec_rank"`
	PennyRank     *int           `gorm:"index" json:"penny_rank"`
}

