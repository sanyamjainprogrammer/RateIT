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
  jsonb,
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

export const projectMemberRoleEnum = pgEnum("project_member_role", [
  "admin",
  "developer",
  "editor",
  "viewer",
]);

export const verificationStatusEnum = pgEnum("verification_status", [
  "unverified",
  "pending",
  "verified",
  "failed",
  "expired",
]);

export const projectDomainTypeEnum = pgEnum("project_domain_type", [
  "rateit_subdomain",
  "custom_domain",
]);

export const reportStatusEnum = pgEnum("report_status", [
  "pending",
  "reviewing",
  "resolved",
  "dismissed",
]);

// ==========================================
// USERS
// Clerk manages authentication.
// Neon stores application profile data.
// ==========================================

export const users = pgTable("users", {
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
});

// ==========================================
// CATEGORIES
// ==========================================

export const categories = pgTable("categories", {
  id: uuid("id").defaultRandom().primaryKey(),

  name: varchar("name", { length: 100 }).notNull(),

  slug: varchar("slug", { length: 120 }).notNull().unique(),

  description: text("description"),

  createdAt: timestamp("created_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),
});

// ==========================================
// PROJECTS
// ==========================================

export const projects = pgTable(
  "projects",
  {
    id: uuid("id").defaultRandom().primaryKey(),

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

    authorUserId: text("author_user_id").references(
      () => users.id,
      { onDelete: "set null" }
    ),

    visibility: reviewerVisibilityEnum("visibility").notNull(),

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

    uniqueIndex("reviews_project_guest_nickname_unique")
      .on(table.projectId, table.guestNickname)
      .where(sql`${table.guestNickname} IS NOT NULL`),

    check(
      "reviews_rating_check",
      sql`${table.rating} >= 1 AND ${table.rating} <= 5`
    ),
  ]
);

// ==========================================
// PROJECT TAGS
// ==========================================

export const projectTags = pgTable(
  "project_tags",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),

    name: varchar("name", { length: 50 }).notNull(),

    slug: varchar("slug", { length: 60 }).notNull(),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("project_tags_project_slug_unique").on(
      table.projectId,
      table.slug
    ),
  ]
);

// ==========================================
// PROJECT TEAM MEMBERS
// ==========================================

export const projectMembers = pgTable(
  "project_members",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),

    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    role: projectMemberRoleEnum("role")
      .default("viewer")
      .notNull(),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("project_members_project_user_unique").on(
      table.projectId,
      table.userId
    ),

    index("project_members_user_id_idx").on(table.userId),
  ]
);

// ==========================================
// PROJECT DOMAINS
// ==========================================

export const projectDomains = pgTable(
  "project_domains",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),

    hostname: varchar("hostname", { length: 253 })
      .notNull()
      .unique(),

    type: projectDomainTypeEnum("type").notNull(),

    verificationStatus: verificationStatusEnum("verification_status")
      .default("pending")
      .notNull(),

    verificationTokenHash: text("verification_token_hash"),

    verifiedAt: timestamp("verified_at", {
      withTimezone: true,
    }),

    tlsActive: boolean("tls_active")
      .default(false)
      .notNull(),

    isPrimary: boolean("is_primary")
      .default(false)
      .notNull(),

    isActive: boolean("is_active")
      .default(false)
      .notNull(),

    lastCheckedAt: timestamp("last_checked_at", {
      withTimezone: true,
    }),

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
    index("project_domains_project_id_idx").on(table.projectId),

    uniqueIndex("project_domains_one_primary_per_project")
      .on(table.projectId)
      .where(sql`${table.isPrimary} = true`),
  ]
);

// ==========================================
// PROJECT IDENTIFIERS
// ==========================================

export const projectIdentifiers = pgTable(
  "project_identifiers",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),

    type: varchar("type", { length: 50 }).notNull(),

    value: varchar("value", { length: 255 }).notNull(),

    verificationStatus: verificationStatusEnum("verification_status")
      .default("unverified")
      .notNull(),

    verifiedAt: timestamp("verified_at", {
      withTimezone: true,
    }),

    lastCheckedAt: timestamp("last_checked_at", {
      withTimezone: true,
    }),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("project_identifiers_unique").on(
      table.projectId,
      table.type,
      table.value
    ),

    index("project_identifiers_project_id_idx").on(table.projectId),
  ]
);

// ==========================================
// REVIEW COMMENTS
// ==========================================

export const reviewComments = pgTable(
  "review_comments",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    reviewId: uuid("review_id")
      .notNull()
      .references(() => reviews.id, { onDelete: "cascade" }),

    authorUserId: text("author_user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    content: text("content").notNull(),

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
    index("review_comments_review_id_idx").on(table.reviewId),

    index("review_comments_author_id_idx").on(table.authorUserId),
  ]
);

// ==========================================
// REVIEW HELPFUL VOTES
// ==========================================

export const reviewVotes = pgTable(
  "review_votes",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    reviewId: uuid("review_id")
      .notNull()
      .references(() => reviews.id, { onDelete: "cascade" }),

    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("review_votes_review_user_unique").on(
      table.reviewId,
      table.userId
    ),

    index("review_votes_review_id_idx").on(table.reviewId),
  ]
);

// ==========================================
// REVIEW REPORTS
// ==========================================

export const reviewReports = pgTable(
  "review_reports",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    reviewId: uuid("review_id")
      .notNull()
      .references(() => reviews.id, { onDelete: "cascade" }),

    reporterUserId: text("reporter_user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    reason: varchar("reason", { length: 100 }).notNull(),

    details: text("details"),

    status: reportStatusEnum("status")
      .default("pending")
      .notNull(),

    moderatorNotes: text("moderator_notes"),

    resolvedAt: timestamp("resolved_at", {
      withTimezone: true,
    }),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("review_reports_review_reporter_unique").on(
      table.reviewId,
      table.reporterUserId
    ),

    index("review_reports_status_idx").on(table.status),

    index("review_reports_review_id_idx").on(table.reviewId),
  ]
);

// ==========================================
// RATEIT PLATFORM REVIEWS
// ==========================================

export const platformReviews = pgTable(
  "platform_reviews",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    authorUserId: text("author_user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    rating: integer("rating").notNull(),

    title: varchar("title", { length: 150 }).notNull(),

    content: text("content").notNull(),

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
    uniqueIndex("platform_reviews_author_unique").on(table.authorUserId),

    check(
      "platform_reviews_rating_check",
      sql`${table.rating} >= 1 AND ${table.rating} <= 5`
    ),

    index("platform_reviews_created_at_idx").on(table.createdAt),
  ]
);

// ==========================================
// USER NOTIFICATIONS
// ==========================================

export const notifications = pgTable(
  "notifications",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),

    type: varchar("type", { length: 60 }).notNull(),

    title: varchar("title", { length: 150 }).notNull(),

    message: text("message").notNull(),

    link: text("link"),

    isRead: boolean("is_read")
      .default(false)
      .notNull(),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("notifications_user_id_idx").on(table.userId),

    index("notifications_user_read_idx").on(
      table.userId,
      table.isRead
    ),

    index("notifications_created_at_idx").on(table.createdAt),
  ]
);

// ==========================================
// GUEST REVIEW PRIVATE ACCESS
// ==========================================

export const guestReviewAccess = pgTable(
  "guest_review_access",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    reviewId: uuid("review_id")
      .notNull()
      .unique()
      .references(() => reviews.id, { onDelete: "cascade" }),

    // Store encrypted email, never expose it publicly.
    emailEncrypted: text("email_encrypted"),

    emailVerifiedAt: timestamp("email_verified_at", {
      withTimezone: true,
    }),

    // Store only a secure hash of the management token.
    managementTokenHash: text("management_token_hash").notNull(),

    tokenExpiresAt: timestamp("token_expires_at", {
      withTimezone: true,
    }),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("guest_review_access_token_hash_unique").on(
      table.managementTokenHash
    ),
  ]
);

// ==========================================
// AUDIT LOGS
// ==========================================

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),

    actorUserId: text("actor_user_id").references(
      () => users.id,
      { onDelete: "set null" }
    ),

    action: varchar("action", { length: 100 }).notNull(),

    entityType: varchar("entity_type", { length: 60 }).notNull(),

    entityId: text("entity_id"),

    metadata: jsonb("metadata"),

    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("audit_logs_actor_id_idx").on(table.actorUserId),

    index("audit_logs_entity_idx").on(
      table.entityType,
      table.entityId
    ),

    index("audit_logs_created_at_idx").on(table.createdAt),
  ]
);
