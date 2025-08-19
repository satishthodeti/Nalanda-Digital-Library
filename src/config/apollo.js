import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { ApolloServerPluginLandingPageLocalDefault, ApolloServerPluginLandingPageProductionDefault } from '@apollo/server/plugin/landingPage/default';
import bodyParser from 'body-parser';

import typeDefs from '../graphql/schema.js';
import resolvers from '../graphql/resolvers.js';
import { buildContext } from '../utils/context.js';
import { env } from './env.js';

export async function createApolloServer(app, httpServer) {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    // Enable introspection in non-production; toggle via env.nodeEnv
    introspection: env.nodeEnv !== 'production',  
    plugins: [
      ApolloServerPluginDrainHttpServer({ httpServer }),
      env.nodeEnv === 'production'
        ? ApolloServerPluginLandingPageProductionDefault({ embed: true })
        : ApolloServerPluginLandingPageLocalDefault({ embed: true }),
    ],
  });

  await server.start();

  // ✅ Attach Apollo middleware to Express
  app.use(
    '/graphql',
    bodyParser.json(),
    expressMiddleware(server, {
      context: async ({ req }) => buildContext({ req }),
    })
  );
}
