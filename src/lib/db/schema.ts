import {
  pgTable,
  pgEnum,
  uuid,
  text,
  varchar,
  timestamp,
  boolean,
  integer,
  index,
  uniqueIndex,
  check,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

// ==========================================
// ENUMS
// ==========================================

export const projectStatusEnum = pgEnum("project_status", [
  "draft",
  "published",
  "archived",
]);

export const reviewerVisibilityEnum = pgEnum("reviewer_visibility", [
  "registered_public",
  "registered_anonymous",
  "guest_nickname",
  "guest_anonymous",
]);

// ==========================================
// USERS
// Clerk manages authentication.
// Neon stores application profile data.
// ==========================================

export const users = pgTable(
  "users",
  {
    // Clerk user ID
    id: text("id").primaryKey(),

    username: varchar("username", { length: 50 }).unique(),

    displayName: varchar("display_name", { length: 100 }),

    email: text("email"),

    avatarUrl: text("avatar_url"),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),

    updatedAt: timestamp("updated_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  }
);

// ==========================================
// CATEGORIES
// ==========================================

export const categories = pgTable(
  "categories",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    name: varchar("name", { length: 100 }).notNull(),

    slug: varchar("slug", { length: 120 }).notNull().unique(),

    description: text("description"),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  }
);

// ==========================================
// PROJECTS
// ==========================================

export const projects = pgTable(
  "projects",
  {
    // Permanent internal project identity
    id: uuid("id").defaultRandom().primaryKey(),

    // Optional public identifier, e.g. RIT-000001
    publicId: varchar("public_id", { length: 30 }).unique(),

    ownerId: text("owner_id")
      .notNull()
      .references(() => users.id, { onDelete: "restrict" }),

    categoryId: uuid("category_id").references(
      () => categories.id,
      { onDelete: "set null" }
    ),

    name: varchar("name", { length: 150 }).notNull(),

    slug: varchar("slug", { length: 180 }).notNull().unique(),

    description: text("description").notNull(),

    logoUrl: text("logo_url"),

    bannerUrl: text("banner_url"),

    websiteUrl: text("website_url"),

    demoUrl: text("demo_url"),

    githubUrl: text("github_url"),

    version: varchar("version", { length: 50 }),

    license: varchar("license", { length: 100 }),

    status: projectStatusEnum("status")
      .default("draft")
      .notNull(),

    // Vex-Coder-7B can be featured independently.
    isFeatured: boolean("is_featured")
      .default(false)
      .notNull(),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),

    updatedAt: timestamp("updated_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("projects_owner_id_idx").on(table.ownerId),
    index("projects_category_id_idx").on(table.categoryId),
    index("projects_status_idx").on(table.status),
    index("projects_featured_idx").on(table.isFeatured),
  ]
);

// ==========================================
// PROJECT REVIEWS
// ==========================================

export const reviews = pgTable(
  "reviews",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),

    // Null for guest reviews.
    authorUserId: text("author_user_id").references(
      () => users.id,
      { onDelete: "set null" }
    ),

    visibility: reviewerVisibilityEnum("visibility").notNull(),

    // Used for guest nickname reviews.
    guestNickname: varchar("guest_nickname", { length: 50 }),

    title: varchar("title", { length: 150 }).notNull(),

    content: text("content").notNull(),

    rating: integer("rating").notNull(),

    pros: text("pros"),

    cons: text("cons"),

    isEdited: boolean("is_edited")
      .default(false)
      .notNull(),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),

    updatedAt: timestamp("updated_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("reviews_project_id_idx").on(table.projectId),
    index("reviews_author_user_id_idx").on(table.authorUserId),
    index("reviews_created_at_idx").on(table.createdAt),

    check(
      "reviews_rating_check",
      sql`${table.rating} >= 1 AND ${table.rating} <= 5`
    ),
  ]
);