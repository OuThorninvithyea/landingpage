package handler

import (
	"landingpage-backend/initializers"
	"landingpage-backend/models"
	"net/http"

	"github.com/gin-gonic/gin"
)

func ListTodos(c *gin.Context) {
	var todos []models.Todo
	if err := initializers.DB.Find(&todos).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch todos"})
		return
	}

	c.JSON(http.StatusOK, todos)
}
