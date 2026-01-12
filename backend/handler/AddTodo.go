package handler

import (
	"landingpage-backend/initializers"
	"landingpage-backend/models"
	"net/http"

	"github.com/gin-gonic/gin"
)

func AddTodo(c *gin.Context) {
	var req struct {
		Text string `json:"text"`
	}
	if err := c.BindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Save to DB
	todo := models.Todo{Text: req.Text, Completed: false}
	initializers.DB.Create(&todo)

	c.JSON(http.StatusCreated, todo) // Return new todo
}
