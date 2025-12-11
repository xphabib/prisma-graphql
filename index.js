import express from "express";
import { ApolloServer } from "apollo-server-express";
import { typeDefs, resolvers } from "./src/graphql/index.js";

async function start() {
  const app = express();
  const server = new ApolloServer({ typeDefs, resolvers });

  await server.start();
  server.applyMiddleware({ app, path: "/graphql" });

  app.listen(4000, () =>
    console.log("🚀 GraphQL running at http://localhost:4000/graphql")
  );
}

start();
