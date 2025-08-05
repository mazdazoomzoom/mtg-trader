package utils

import (
	"encoding/json"
	"io"
	"net/http"
	"os"
	"time"
)

type BulkDataItem struct {
	ID          string    `json:"id"`
	Type        string    `json:"type"`
	UpdatedAt   time.Time `json:"updated_at"`
	DownloadURI string    `json:"download_uri"`
	Name        string    `json:"name"`
}

type BulkDataResponse struct {
	Data []BulkDataItem `json:"data"`
}

func GetBulkDataURL() (BulkDataResponse, error) {
	// This function should return the URL for fetching bulk data.
	resp, err := http.Get("https://api.scryfall.com/bulk-data")
	if err != nil {
		return BulkDataResponse{}, err
	}
	defer resp.Body.Close()

	var bulk BulkDataResponse
	if err := json.NewDecoder(resp.Body).Decode(&bulk); err != nil {
		return BulkDataResponse{}, err
	}

	return bulk, nil // No default_cards found
}

func DownloadBulkFile(url, filepath string) error {
	resp, err := http.Get(url)
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	out, err := os.Create(filepath)
	if err != nil {
		return err
	}
	defer out.Close()

	_, err = io.Copy(out, resp.Body)
	return err
}
