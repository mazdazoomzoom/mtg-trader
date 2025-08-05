package models

import (
	"github.com/google/uuid"
	"github.com/lib/pq"
	"gorm.io/datatypes"
)

type OracleCard struct {
	ID            uuid.UUID      `gorm:"type:uuid;primaryKey" json:"id"`
	OracleID      uuid.UUID      `gorm:"type:uuid;index:idx_oracle_id" json:"oracle_id"`
	Name          string         `gorm:"index:idx_name" json:"name"`
	ManaCost      string         `json:"mana_cost"`
	Cmc           float64        `gorm:"index" json:"cmc"`
	TypeLine      string         `gorm:"index" json:"type_line"`
	OracleText    string         `json:"oracle_text"`
	Colors        pq.StringArray `gorm:"type:text[];index:,using:GIN" json:"colors"`
	ColorIdentity pq.StringArray `gorm:"type:text[];index:,using:GIN" json:"color_identity"`
	Keywords      pq.StringArray `gorm:"type:text[];index:,using:GIN" json:"keywords"`
	Legalities    datatypes.JSON `gorm:"type:jsonb" json:"legalities"`
}
