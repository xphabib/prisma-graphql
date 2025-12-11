export const userType = `#graphql
  type User {
    id: ID!
    name: String!
    email: String!
    posts: [Post]
  }

  extend type Query {
    users: [User]
    user(id: Int!): User
  }

  extend type Mutation {
    createUser(name: String!, email: String!): User
  }
`;
