import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import videoRoutes from "./routes/videoRoutes.js";
// import fs from "fs";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// const dummyData = JSON.parse(
//   fs.readFileSync(new URL("./dummyData.json", import.meta.url))
// );

// MongoDB Connection
const connect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to mongoDB.");
  } catch (error) {
    console.error(error);
  }
};

app.use('/api/videos', videoRoutes);

// app.get('/api/dummy-videos', (req, res) => {
//   res.json(dummyData.videos);
// });

const PORT = process.env.PORT;
app.listen(PORT, () => {
  connect();
  console.log(`Server running on port ${PORT}`);
});

