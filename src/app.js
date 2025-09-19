const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
require("dotenv").config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan("combined"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Welcome route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Notes API -- Student Learning Module",
    version: "1.0.0",
    status: "running",
    endpoints: {
      notes: "/api/notes",
      health: "/health",
      documentation: "/api-docs",
    },
    features: [
      "Create and manage notes",
      "Search functionality",
      "Category organization",
      "Pin important notes",
      "Archive old notes",
    ],
  });
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || "development",
  });
});

// Swagger Documentation
const { swaggerUi, specs } = require("./config/swagger");
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(specs, {
    customCss: ".swagger-ui .topbar { display: none }",
    customSiteTitle: "Notes API Documentation",
    swaggerOptions: {
      docExpansion: "none",
      filter: true,
      showRequestHeaders: true,
    },
  })
);

// API Routes
const notesRoutes = require("./routes/notes");
app.use("/api/notes", notesRoutes);

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.originalUrl,
    suggestion: "Check /api-docs for available endpoints",
  });
});

// Global error handler
const errorHandler = require("./middleware/errorHandler");
app.use(errorHandler);

module.exports = app;