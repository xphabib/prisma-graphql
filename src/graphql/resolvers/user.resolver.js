import { prisma } from "../../db/prisma.js";

export const userResolver = {
  Query: {
    users: () => prisma.user.findMany(),
    user: (_, args) =>
      prisma.user.findUnique({
        where: { id: args.id },
        include: { posts: true },
      }),
  },

  Mutation: {
    createUser: (_, args) =>
      prisma.user.create({ data: args }),
  },

  User: {
    posts: (parent) =>
      prisma.post.findMany({ where: { userId: parent.id } }),
  },
};
