import { randomUUID } from "node:crypto";

const posts = [];

function createId() {
  return `${Date.now()}-${randomUUID()}`;
}

export function createPost({ title, description, createdBy }) {
  const now = new Date().toISOString();
  const post = {
    id: createId(),
    title: title.trim(),
    description: description.trim(),
    createdBy,
    createdAt: now,
    updatedAt: now,
  };

  posts.push(post);
  return post;
}

export function getPostsByUser({ userId, page, limit }) {
  const userPosts = posts
    .filter((post) => post.createdBy === userId)
    .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt));

  const totalItems = userPosts.length;
  const totalPages = Math.ceil(totalItems / limit);
  const skip = (page - 1) * limit;
  const data = userPosts.slice(skip, skip + limit);

  return {
    data,
    pagination: {
      currentPage: page,
      totalPages,
      totalItems,
      limit,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  };
}
