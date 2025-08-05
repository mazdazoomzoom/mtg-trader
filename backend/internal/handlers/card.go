package handlers

import (
	"mtg-trader/internal/database"
	"mtg-trader/internal/services"

	"github.com/gin-gonic/gin"
)

func RandomCardHandler(c *gin.Context) {
	card, err := services.GetRandomCard(database.DB)
	if err != nil {
		c.JSON(500, gin.H{"error": "Failed to fetch random card"})
		return
	}
	c.JSON(200, card)
}
