package main

import (
	"landingpage-backend/handler"
	"landingpage-backend/initializers"
	"landingpage-backend/models"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	// Setup DB
	initializers.ConnectToDB()
	initializers.DB.AutoMigrate(&models.Todo{})

	// Setup Gin
	r := gin.Default()
	r.Use(cors.Default()) // Allow frontend

	// Routes
	r.GET("/api/todos", handler.ListTodos)
	r.POST("/api/todos", handler.AddTodo)
	r.DELETE("/api/todos/:id", removeTodo)

	r.Run(":8080") // Start server
}

func removeTodo(c *gin.Context) {
	id := c.Param("id")
	var todo models.Todo
	if err := initializers.DB.First(&todo, id).Error; err != nil {
		c.JSON(404, gin.H{"error": "Not found"})
		return
	}
	initializers.DB.Delete(&todo)
	c.JSON(200, gin.H{"message": "Deleted"})
}
