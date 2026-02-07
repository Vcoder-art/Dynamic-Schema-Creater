import crypto from "crypto";

export const normalizeSchema = (obj) =>
  JSON.stringify(obj);

export const hashSchema = (schemaFormat) => {
  const normalizeData = normalizeSchema(schemaFormat);
  return crypto.createHash("sha256").update(normalizeData).digest("hex");
};
