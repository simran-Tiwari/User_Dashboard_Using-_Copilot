import mongoose from "mongoose";

const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/role_dashboard";

declare global {
  // eslint-disable-next-line no-var
  var _mongoosePromise: Promise<typeof mongoose> | undefined;
}

let mongoosePromise: Promise<typeof mongoose>;

if (process.env.NODE_ENV === "development") {
  if (!global._mongoosePromise) {
    global._mongoosePromise = mongoose.connect(mongoUri);
  }
  mongoosePromise = global._mongoosePromise;
} else {
  mongoosePromise = mongoose.connect(mongoUri);
}

export async function connectDB(): Promise<typeof mongoose> {
  return await mongoosePromise;
}

export async function getDatabase(): Promise<typeof mongoose> {
  return await connectDB();
}

