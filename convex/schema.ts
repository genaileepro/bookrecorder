import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  books: defineTable({
    title: v.string(),
    author: v.string(),
    isbn: v.optional(v.string()),
    genre: v.optional(v.string()),
    // Reading progress
    totalPages: v.optional(v.number()),
    currentPage: v.optional(v.number()),
    // Dates
    dateStarted: v.optional(v.number()),
    dateRead: v.optional(v.number()),
    // Review
    rating: v.optional(v.number()),
    notes: v.optional(v.string()),
    // Status
    status: v.union(v.literal("want-to-read"), v.literal("reading"), v.literal("read")),
    createdAt: v.number(),
  }),
});