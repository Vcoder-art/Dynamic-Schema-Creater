import mongoose from "mongoose";
import { hashSchema } from "../utils/normalizeModels.js";

export const getOrCreateSchema = async (
  schemaFormat,
  modelName = "dvf-schema",
) => {
  const schemaHash = hashSchema(schemaFormat);

  const existing = await AnyModel.findOne({ schemaHash });
  console.log(mongoose.models);
  if (existing) {
    if (mongoose.models[existing.modelName]) {
      return mongoose.models[existing.modelName];
    }
  }

  const versionedModelName = `${modelName}_${schemaHash.slice(0, 8)}`;

  // 🔹 Otherwise create a new schema + model
  const schema = new mongoose.Schema(schemaFormat, {
    strict: false,
    timestamps: true,
  });

  const model = mongoose.model(versionedModelName, schema);

  await AnyModel.create({
    schemaHash,
    schemaFormat,
    modelName: versionedModelName,
  });

  return model;
};

export const getDynamicSchema = async (modelName) => {
  if (mongoose.models[modelName]) {
    return mongoose.models[modelName];
  }
  try {
    const existingSchema = await AnyModel.findOne({ modelName });
    const schema = new mongoose.Schema(existingSchema.schemaFormat, {
      strict: false,
      timestamps: true,
    });

    return mongoose.model(existingSchema.modelName, schema);
  } catch (err) {
    console.log(err);
    return null;
  }
};

const anySchema = new mongoose.Schema(
  {
    schemaHash: { type: String, unique: true, index: true },
    schemaFormat: mongoose.Schema.Types.Mixed,
    modelName: String,
  },
  {
    strict: false, // 👈 allow ANY field
    timestamps: true, // optional
  },
);

export const AnyModel = mongoose.model("Any", anySchema);
