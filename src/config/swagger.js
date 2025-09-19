const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Notes API',
      version: '1.0.0',
      description: 'A comprehensive Notes API for managing personal notes with advanced features',
      contact: {
        name: 'API Support',
        email: 'support@notesapi.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server'
      },
      {
        url: 'https://your-production-url.com',
        description: 'Production server'
      }
    ],
    components: {
      schemas: {
        Note: {
          type: 'object',
          required: ['title', 'content'],
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              description: 'Unique identifier for the note'
            },
            title: {
              type: 'string',
              maxLength: 200,
              description: 'Title of the note'
            },
            content: {
              type: 'string',
              description: 'Content of the note'
            },
            category: {
              type: 'string',
              maxLength: 50,
              default: 'general',
              description: 'Category of the note'
            },
            tags: {
              type: 'array',
              items: {
                type: 'string'
              },
              default: [],
              description: 'Tags associated with the note'
            },
            isPinned: {
              type: 'boolean',
              default: false,
              description: 'Whether the note is pinned'
            },
            isArchived: {
              type: 'boolean',
              default: false,
              description: 'Whether the note is archived'
            },
            priority: {
              type: 'string',
              enum: ['low', 'medium', 'high'],
              default: 'medium',
              description: 'Priority level of the note'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp'
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            message: {
              type: 'string',
              description: 'Error message'
            }
          }
        },
        Success: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true
            },
            data: {
              type: 'object',
              description: 'Response data'
            },
            message: {
              type: 'string',
              description: 'Success message'
            }
          }
        },
        Pagination: {
          type: 'object',
          properties: {
            currentPage: {
              type: 'integer',
              description: 'Current page number'
            },
            totalPages: {
              type: 'integer',
              description: 'Total number of pages'
            },
            totalItems: {
              type: 'integer',
              description: 'Total number of items'
            },
            itemsPerPage: {
              type: 'integer',
              description: 'Number of items per page'
            }
          }
        }
      },
      parameters: {
        Page: {
          name: 'page',
          in: 'query',
          description: 'Page number for pagination',
          schema: {
            type: 'integer',
            minimum: 1,
            default: 1
          }
        },
        Limit: {
          name: 'limit',
          in: 'query',
          description: 'Number of items per page',
          schema: {
            type: 'integer',
            minimum: 1,
            maximum: 100,
            default: 10
          }
        },
        Search: {
          name: 'search',
          in: 'query',
          description: 'Search term for filtering notes',
          schema: {
            type: 'string'
          }
        },
        Category: {
          name: 'category',
          in: 'query',
          description: 'Filter notes by category',
          schema: {
            type: 'string'
          }
        },
        Archived: {
          name: 'archived',
          in: 'query',
          description: 'Filter by archived status',
          schema: {
            type: 'boolean',
            default: false
          }
        },
        Pinned: {
          name: 'pinned',
          in: 'query',
          description: 'Filter by pinned status',
          schema: {
            type: 'boolean'
          }
        },
        Priority: {
          name: 'priority',
          in: 'query',
          description: 'Filter by priority level',
          schema: {
            type: 'string',
            enum: ['low', 'medium', 'high']
          }
        },
        SortBy: {
          name: 'sortBy',
          in: 'query',
          description: 'Field to sort by',
          schema: {
            type: 'string',
            enum: ['title', 'createdAt', 'updatedAt', 'category', 'priority'],
            default: 'updatedAt'
          }
        },
        SortOrder: {
          name: 'sortOrder',
          in: 'query',
          description: 'Sort order',
          schema: {
            type: 'string',
            enum: ['ASC', 'DESC'],
            default: 'DESC'
          }
        },
        Query: {
          name: 'q',
          in: 'query',
          description: 'Search query',
          required: true,
          schema: {
            type: 'string'
          }
        },
        NoteId: {
          name: 'id',
          in: 'path',
          description: 'Note ID',
          required: true,
          schema: {
            type: 'string',
            format: 'uuid'
          }
        },
        CategoryParam: {
          name: 'category',
          in: 'path',
          description: 'Category name',
          required: true,
          schema: {
            type: 'string'
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js', './src/controllers/*.js']
};

const specs = swaggerJsdoc(options);

module.exports = { swaggerUi, specs };