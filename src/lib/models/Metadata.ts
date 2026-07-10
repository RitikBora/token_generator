import mongoose from "mongoose";

const metadataSchema = new mongoose.Schema({
  mint: String,
  name: String,
  symbol: String,
  image: String,
  additionalMetadata: [Object],
});

export const Metadata =
  mongoose.models.Metadata || mongoose.model("Metadata", metadataSchema);
