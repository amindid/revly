import fs from "fs";
import path from "path";
import { parse } from "csv-parse";
import { db } from "../db";
import { user, vendor, chain, users_vendors } from "../db/schema";

async function parseCSV(filePath: string): Promise<any[]> {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(filePath)) {
      console.warn(`⚠️  Skipping missing file: ${filePath}`);
      return resolve([]);
    }

    const records: any[] = [];
    fs.createReadStream(filePath)
      .pipe(parse({ columns: true, trim: true }))
      .on("data", (row) => records.push(row))
      .on("end", () => resolve(records))
      .on("error", (err) => reject(err));
  });
}

async function seed() {
  try {
    const dataDir = path.resolve(__dirname, "../data");
    const chainsPath = path.join(dataDir, "chains.csv");
    const vendorsPath = path.join(dataDir, "vendors.csv");
    const usersPath = path.join(dataDir, "users.csv");
    const usersVendorsPath = path.join(dataDir, "users_vendors.csv");

    console.log("Seeding database...");

    const chains = await parseCSV(chainsPath);
    const vendors = await parseCSV(vendorsPath);
    const users = await parseCSV(usersPath);
    const usersVendors = await parseCSV(usersVendorsPath);

    // Insert chains
    for (const r of chains) {
      await db.insert(chain).values({
        chain_id: parseInt(r.chain_id),
        name: r.chain_name, // <-- FIXED
        created_at: r.created_at || new Date().toISOString(),
      }).onConflictDoNothing();
    }

    // Insert vendors
    for (const r of vendors) {
      await db.insert(vendor).values({
        vendor_id: parseInt(r.vendor_id),
        chain_id: parseInt(r.chain_id),
        name: r.vendor_name, // <-- FIXED
        longitude: r.longitude ? parseFloat(r.longitude) : null,
        latitude: r.latitude ? parseFloat(r.latitude) : null,
        created_at: r.created_at || new Date().toISOString(),
      }).onConflictDoNothing();
    }

    // Insert users
    for (const r of users) {
      await db.insert(user).values({
        user_id: parseInt(r.user_id),
        email: r.email,
        display_name: r.display_name,
        is_active: r.is_active === "True" || r.is_active === "1" || r.is_active === true, // <-- FIXED
        created_at: r.created_at || new Date().toISOString(),
      }).onConflictDoNothing();
    }

    // Insert users_vendors
    for (const r of usersVendors) {
      await db.insert(users_vendors).values({
        user_id: parseInt(r.user_id),
        vendor_id: parseInt(r.vendor_id),
        display_name: r.display_name,
        is_enabled: r.is_enabled === "True" || r.is_enabled === "1" || r.is_enabled === true, // <-- FIXED
        created_at: r.created_at || new Date().toISOString(),
      }).onConflictDoNothing();
    }

    console.log("✅ Database seeded successfully.");
  } catch (err) {
    console.error("❌ Error seeding database:", err);
    process.exit(1);
  }
}

seed();
