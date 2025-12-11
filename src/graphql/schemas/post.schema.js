export const postType = `#graphql
  type Post {
    id: ID!
    title: String!
    content: String!
    user: User
  }

  extend type Query {
    posts: [Post]
    post(id: Int!): Post
  }

  extend type Mutation {
    createPost(title: String!, content: String!, userId: Int!): Post
  }
`;
