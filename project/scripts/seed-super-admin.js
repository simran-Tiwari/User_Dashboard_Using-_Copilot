const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env.local") });
const { MongoClient } = require("mongodb");
const bcrypt = require("bcryptjs");

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("Missing MONGODB_URI environment variable");
}

const email = process.env.SUPER_ADMIN_EMAIL || "super@admin.com";
const password = process.env.SUPER_ADMIN_PASSWORD || "SuperAdmin123!";
const name = process.env.SUPER_ADMIN_NAME || "Super Admin";
const phone = process.env.SUPER_ADMIN_PHONE || "0000000000";

async function seed() {
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db();

  const existing = await db.collection("users").findOne({ role: "super-admin" });
  if (existing) {
    console.log("Super Admin already exists:", existing.email);
    await client.close();
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const result = await db.collection("users").insertOne({
    name,
    email: email.toLowerCase(),
    phone,
    passwordHash,
    role: "super-admin",
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  console.log("Created Super Admin:", {
    id: result.insertedId.toString(),
    email,
    password,
  });
  await client.close();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
