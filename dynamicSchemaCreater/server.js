import express from "express";
import { getOrCreateSchema ,getDynamicSchema,AnyModel} from "./models/model-create.js";
import mongoose from "mongoose";


const app = express();
app.use(express.json());

app.get("/", async (req, res) => {
  let model = await getDynamicSchema("dvf-schema_b42ee90f");
  let data = await model.find()
  res.json({ data });
}); 

app.get("/get-schemas", async (req, res) => {
   const values = await AnyModel.find().select("modelName");
   return res.json({values})
})


app.post("/upload-json", async (req, res) => {
  const data = req.body.data;
  const schema = {};

  Object.keys(data[0]).map((key) => {
    if (!schema[key]) {
      schema[key] = {
        type: typeof data[0][key],
        required: false,
      };
    }
  });

//   schema["schemaId"] = {
//     type: mongoose.Types.ObjectId,
//     ref: "Any",
//     required: false,
//   };

//   data.forEach((object) => {
//     object.schemaId = doc._id;
//   });
  const model = await getOrCreateSchema(schema);

  await model.insertMany(data);
  res.json({ data: "saved successfully" });
});

mongoose.connect("mongodb://127.0.0.1:27017/dnamic").then((res) => {
  console.log("database connected successfully");
  app.listen(3000, () => {
    console.log("This is server sarted at 3000");
  });
});
