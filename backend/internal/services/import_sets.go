package services

import (
	"encoding/json"
	"fmt"
	"io"
	"mtg-trader/internal/models"
	"net/http"

	"gorm.io/gorm"
	"gorm.io/gorm/clause"
)

type scryfallSet struct {
	Code       string `json:"code"`
	Name       string `json:"name"`
	ReleasedAt string `json:"released_at"`
	SetType    string `json:"set_type"`
	CardCount  int    `json:"card_count"`
	IconSvgUri string `json:"icon_svg_uri"`
}

func ImportSets(db *gorm.DB) error {
	resp, err := http.Get("https://api.scryfall.com/sets")
	if err != nil {
		return fmt.Errorf("failed to fetch sets: %w", err)
	}
	defer resp.Body.Close()

	body, _ := io.ReadAll(resp.Body)
	var setsResp struct {
		Data []scryfallSet `json:"data"`
	}
	if err := json.Unmarshal(body, &setsResp); err != nil {
		return fmt.Errorf("failed to parse sets JSON: %w", err)
	}

	// Batch insert or upsert
	for _, s := range setsResp.Data {
		// Fetch the actual SVG content
		svgResp, err := http.Get(s.IconSvgUri)
		if err != nil {
			return fmt.Errorf("failed to fetch svg for set %s: %w", s.Code, err)
		}
		svgBytes, err := io.ReadAll(svgResp.Body)
		svgResp.Body.Close()
		if err != nil {
			return fmt.Errorf("failed to read svg body for set %s: %w", s.Code, err)
		}

		set := models.Set{
			Code:        s.Code,
			Name:        s.Name,
			ReleaseDate: s.ReleasedAt,
			SetType:     s.SetType,
			CardCount:   s.CardCount,
			IconSvg:     string(svgBytes), // store raw SVG
		}

		if err := db.Clauses(
			// Upsert on conflict (Postgres only)
			clause.OnConflict{
				UpdateAll: true,
			},
		).Create(&set).Error; err != nil {
			return err
		}
	}

	fmt.Printf("Imported %d sets\n", len(setsResp.Data))
	return nil
}
