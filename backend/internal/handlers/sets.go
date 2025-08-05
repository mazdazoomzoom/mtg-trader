package handlers

import (
	"mtg-trader/internal/database"
	"mtg-trader/internal/services"
	"net/http"

	"github.com/gin-gonic/gin"
)

func GetSetsHandler(c *gin.Context) {
	sets, err := services.GetSets(database.DB)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch sets"})
		return
	}
	c.JSON(http.StatusOK, sets)
}

func GetSetCardsByCodeHandler(c *gin.Context) {
	code := c.Param("code")
	// Get Set by code
	set, err := services.GetSetByCode(database.DB, code)
	if err != nil || set == nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Set not found"})
		return
	}

	// Get cards by set code
	cards, err := services.GetCardsBySetCode(database.DB, code)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Set not found"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"set": set, "cards": cards})
}
