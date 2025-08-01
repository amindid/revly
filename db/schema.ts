import { sqliteTable, integer, text, real } from "drizzle-orm/sqlite-core";


export const chain = sqliteTable("chain", {
    chain_id: integer("chain_id").primaryKey(),
    name: text("name"),
    created_at: text("created_at"),
});

export const vendor = sqliteTable("vendor", {
    vendor_id: integer("vendor_id").primaryKey(),
    chain_id: integer("chain_id").references(() => chain.chain_id),
    name: text("name"),
    longitude: real("longitude"),
    latitude: real("latitude"),
    created_at: text("created_at"),
});

export const user = sqliteTable("user", {
    user_id: integer("user_id").primaryKey(),
    display_name: text("display_name"),
    email: text("email").notNull(),
    is_active: integer("is_active", { mode: "boolean" }).default(true),
    created_at: text("created_at"),
});

export const users_vendors = sqliteTable("users_vendors", {
    user_id: integer("user_id").references(() => user.user_id),
    vendor_id: integer("vendor_id").references(() => vendor.vendor_id),
    display_name: text("display_name"),
    is_enabled: integer("is_enabled", { mode: "boolean" }).default(true),
    created_at: text("created_at"),
});