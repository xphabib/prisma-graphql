import { prisma } from "../../db/prisma.js";

export const postResolver = {
  Query: {
    posts: () => prisma.post.findMany({ include: { user: true } }),
    post: (_, args) =>
      prisma.post.findUnique({
        where: { id: args.id },
        include: { user: true },
      })
  },

  Mutation: {
    createPost: (_, args) =>
      prisma.post.create({ data: args }),
  },

  Post: {
    user: (parent) =>
      prisma.user.findUnique({ where: { id: parent.userId } }),
  },
};
