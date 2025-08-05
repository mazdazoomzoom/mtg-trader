package main

import (
	"flag"
	"fmt"
	"log"
	"mtg-trader/importers"
	"mtg-trader/internal/database"
	"os"
	"strings"

	"github.com/joho/godotenv"
)

func init() {
	err := godotenv.Load()
	if err != nil {
		log.Fatal("Error loading .env file")
	}

	// Initialize database connection here
	database.InitDB(os.Getenv("DATABASE_URL"))
	if database.DB == nil {
		log.Fatal("Failed to connect to the database")
	}
	log.Println("Database connection established")
}

func main() {
	// Define the flag for update type
	updateType := flag.String("update", "", "What to update: cards, sets, rulings, or oracle-cards")

	// Parse the flags
	flag.Parse()

	// Validate the input
	if *updateType == "" {
		fmt.Println("Error: -update flag is required")
		fmt.Println("Usage: go run main.go -update=<type>")
		fmt.Println("Options: cards, sets, rulings, oracle-cards")
		os.Exit(1)
	}

	// Normalize to lowercase for comparison
	updateType = flag.String("temp", strings.ToLower(*updateType), "")

	log.Println("Application started")

	// Handle the different update types
	switch *updateType {
	case "cards":
		fmt.Println("Updating Cards...")
		importers.CardImporter(database.DB)
	case "sets":
		fmt.Println("Updating Sets...")
		importers.SetImporter(database.DB)
	case "rulings":
		fmt.Println("Updating Rulings...")
		importers.RulingsImporter(database.DB)
	case "oracle-cards":
		fmt.Println("Updating Oracle Cards...")
		importers.OracleCardsImporter(database.DB)
	default:
		fmt.Printf("Error: Unknown update type '%s'\n", *updateType)
		fmt.Println("Valid options: cards, sets, rulings, oracle-cards")
		os.Exit(1)
	}

}
