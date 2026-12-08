import {
  pgTable,
  text,
  integer,
  decimal,
  boolean,
  timestamp,
  jsonb,
  index,
} from "drizzle-orm/pg-core";

// ═══════════════════════════════════════════════════════
// COLLECTIONS
// ═══════════════════════════════════════════════════════
export const collections = pgTable("collections", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  imageUrl: text("image_url"),
  season: text("season"),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// ═══════════════════════════════════════════════════════
// CATEGORIES
// ═══════════════════════════════════════════════════════
export const categories = pgTable("categories", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  imageUrl: text("image_url"),
  sortOrder: integer("sort_order").default(0),
});

// ═══════════════════════════════════════════════════════
// PRODUCTS
// ═══════════════════════════════════════════════════════
export const products = pgTable(
  "products",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description").notNull(),
    shortDescription: text("short_description"),
    price: decimal("price", { precision: 10, scale: 2 }).notNull(),
    compareAtPrice: decimal("compare_at_price", { precision: 10, scale: 2 }),
    categoryId: text("category_id").references(() => categories.id),
    collectionId: text("collection_id").references(() => collections.id),
    images: jsonb("images").$type<string[]>().default([]),
    model3dUrl: text("model_3d_url"),
    colors: jsonb("colors")
      .$type<{ name: string; hex: string; images: string[] }[]>()
      .default([]),
    sizes: jsonb("sizes").$type<string[]>().default(["S", "M", "L", "XL", "XXL"]),
    material: text("material"),
    careInstructions: text("care_instructions"),
    features: jsonb("features").$type<string[]>().default([]),
    stock: jsonb("stock")
      .$type<Record<string, number>>()
      .default({}),
    isNew: boolean("is_new").default(false),
    isFeatured: boolean("is_featured").default(false),
    isLimited: boolean("is_limited").default(false),
    isActive: boolean("is_active").default(true),
    tags: jsonb("tags").$type<string[]>().default([]),
    rating: decimal("rating", { precision: 3, scale: 2 }).default("0"),
    reviewCount: integer("review_count").default(0),
    sortOrder: integer("sort_order").default(0),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
  },
  (table) => [
    index("products_slug_idx").on(table.slug),
    index("products_category_idx").on(table.categoryId),
    index("products_collection_idx").on(table.collectionId),
  ]
);

// ═══════════════════════════════════════════════════════
// DROPS (Limited Editions)
// ═══════════════════════════════════════════════════════
export const drops = pgTable("drops", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  imageUrl: text("image_url"),
  startsAt: timestamp("starts_at").notNull(),
  endsAt: timestamp("ends_at"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const dropProducts = pgTable("drop_products", {
  id: text("id").primaryKey(),
  dropId: text("drop_id")
    .references(() => drops.id)
    .notNull(),
  productId: text("product_id")
    .references(() => products.id)
    .notNull(),
});

export const dropWaitlist = pgTable("drop_waitlist", {
  id: text("id").primaryKey(),
  dropId: text("drop_id")
    .references(() => drops.id)
    .notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ═══════════════════════════════════════════════════════
// CUSTOMERS
// ═══════════════════════════════════════════════════════
export const customers = pgTable("customers", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  phone: text("phone"),
  passwordHash: text("password_hash"),
  addresses: jsonb("addresses")
    .$type<
      {
        label: string;
        street: string;
        city: string;
        region: string;
        country: string;
        phone: string;
        isDefault: boolean;
      }[]
    >()
    .default([]),
  wishlist: jsonb("wishlist").$type<string[]>().default([]),
  loyaltyPoints: integer("loyalty_points").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// ═══════════════════════════════════════════════════════
// ORDERS
// ═══════════════════════════════════════════════════════
export const orders = pgTable(
  "orders",
  {
    id: text("id").primaryKey(),
    orderNumber: text("order_number").notNull().unique(),
    customerId: text("customer_id").references(() => customers.id),
    email: text("email").notNull(),
    phone: text("phone"),
    items: jsonb("items")
      .$type<
        {
          productId: string;
          name: string;
          size: string;
          color: string;
          price: number;
          quantity: number;
          image: string;
        }[]
      >()
      .notNull()
      .default([]),
    subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
    shippingCost: decimal("shipping_cost", {
      precision: 10,
      scale: 2,
    }).default("0"),
    total: decimal("total", { precision: 10, scale: 2 }).notNull(),
    shippingAddress: jsonb("shipping_address")
      .$type<{
        street: string;
        city: string;
        region: string;
        country: string;
        phone: string;
      }>()
      .notNull(),
    paymentMethod: text("payment_method").notNull(),
    paymentStatus: text("payment_status").default("pending"),
    paymentReference: text("payment_reference"),
    status: text("status").default("pending"),
    trackingNumber: text("tracking_number"),
    notes: text("notes"),
    promoCode: text("promo_code"),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
  },
  (table) => [
    index("orders_customer_idx").on(table.customerId),
    index("orders_status_idx").on(table.status),
  ]
);

// ═══════════════════════════════════════════════════════
// PROMO CODES
// ═══════════════════════════════════════════════════════
export const promoCodes = pgTable("promo_codes", {
  id: text("id").primaryKey(),
  code: text("code").notNull().unique(),
  discountType: text("discount_type").notNull(),
  discountValue: decimal("discount_value", {
    precision: 10,
    scale: 2,
  }).notNull(),
  minOrderAmount: decimal("min_order_amount", { precision: 10, scale: 2 }),
  maxUses: integer("max_uses"),
  currentUses: integer("current_uses").default(0),
  expiresAt: timestamp("expires_at"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// ═══════════════════════════════════════════════════════
// NEWSLETTER SUBSCRIBERS
// ═══════════════════════════════════════════════════════
export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

// ═══════════════════════════════════════════════════════
// REVIEWS
// ═══════════════════════════════════════════════════════
export const reviews = pgTable("reviews", {
  id: text("id").primaryKey(),
  productId: text("product_id")
    .references(() => products.id)
    .notNull(),
  customerId: text("customer_id").references(() => customers.id),
  authorName: text("author_name").notNull(),
  rating: integer("rating").notNull(),
  title: text("title"),
  comment: text("comment"),
  isVerified: boolean("is_verified").default(false),
  isApproved: boolean("is_approved").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// ═══════════════════════════════════════════════════════
// SETTINGS (CMS-like)
// ═══════════════════════════════════════════════════════
export const settings = pgTable("settings", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  value: jsonb("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});