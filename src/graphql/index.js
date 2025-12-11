import { baseType } from "./schemas/base.schema.js";
import { userType } from "./schemas/user.schema.js";
import { postType } from "./schemas/post.schema.js";

import { userResolver } from "./resolvers/user.resolver.js";
import { postResolver } from "./resolvers/post.resolver.js";

export const typeDefs = [baseType, userType, postType];
export const resolvers = [userResolver, postResolver];
