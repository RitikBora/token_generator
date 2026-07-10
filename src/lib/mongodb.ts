import mongoose from "mongoose";

declare global {
  // eslint-disable-next-line no-var
  var _mongooseConn: Promise<typeof mongoose> | undefined;
}

export const connectDb = async () => {
  const DATABASE_URL = process.env.DATABASE_URL || "";

  if (!global._mongooseConn) {
    global._mongooseConn = mongoose.connect(DATABASE_URL);
  }

  return global._mongooseConn;
};
