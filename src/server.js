import { env } from './config/env.js';

import http from 'http';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import fs from 'fs';
const swaggerDocument = JSON.parse(fs.readFileSync('./swagger.json', 'utf8'));

import { createApolloServer } from './config/apollo.js';
import { errorHandler, notFoundHandler } from './middlewares/error.js';
import routes from './routes/index.js';
import { connectToDatabase } from './config/database.js';

const app = express();

// Security & middleware
app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));

// Basic rate limit
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
app.use(limiter);

// Swagger setup
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// REST routes
app.use('/api', routes);

// Health
app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));

// Apollo Server
const httpServer = http.createServer(app);
await createApolloServer(app, httpServer);

// 404 and error handlers (after routes and GraphQL)
app.use(notFoundHandler);
app.use(errorHandler);

// DB connect
await connectToDatabase();

const PORT = env.PORT;
httpServer.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on port ${PORT}`);
  console.log(`GraphQL ready at http://localhost:${PORT}/graphql`);
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
});

export default app;
