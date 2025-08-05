package routes

import (
	"mtg-trader/internal/handlers"

	"github.com/gin-gonic/gin"
)

func RegisterRoutes(r *gin.Engine) {
	{
		api := r.Group("/api/v1")

		// Card routes
		api.GET("/cards/random", handlers.RandomCardHandler)

		// Set routes
		api.GET("/sets", handlers.GetSetsHandler)
		api.GET("/sets/:code", handlers.GetSetCardsByCodeHandler)
	}
}
