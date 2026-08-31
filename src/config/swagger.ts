/**
 * API documentation configuration using Swagger/OpenAPI.
 *
 * The generated specification loads route-level JSDoc annotations and exposes
 * the UI at `/api-docs` for local exploration and testing.
 */

import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Application } from 'express';

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Medical Supply API',
      version: '1.0.0',
      description: 'API documentation for the Node.js, TypeScript, Sequelize, and JWT application.',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Local server'
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        }
      }
    }
  },
  apis: ['./src/routes/*.ts'],
};

const swaggerSpec = swaggerJSDoc(options);

/**
 * Mounts the Swagger UI and exposes the OpenAPI documentation.
 *
 * @param app - The Express application instance.
 */
export const setupSwagger = (app: Application) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    explorer: true,
    swaggerOptions: {
      persistAuthorization: true,
    },
  }));
  console.log('Swagger docs available at http://localhost:3000/api-docs');
};