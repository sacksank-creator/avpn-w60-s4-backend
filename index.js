import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
import express from "express";
import multer from "multer";
import fs from "fs/promises";  
import cors from "cors";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({} );

//inisialisasi model AI
const geminiModels = {
  text: "gemini-2.5-flash-lite",
  image: "gemini-2.5-flash",
  audio: "gemini-2.5-flash-lite",
  document: "gemini-2.5-flash-lite"
};

//inisialisasi aplikasi backend
app.use(cors()); // .use*() --> panggil bikin middleware
app.use(express.json());

//inisialisasi route-nya
app.post('/generate-text', async (req, res) =>{
  //handle bagaimana request diterima oleh user
  const { message } = req.body || {};
  
  const response = await ai.models.generateContent({
    model: geminiModels.text,
    contents: message,
  });
  
  res.status(200).json({ 
    reply: response.text
      });
});

const port = 3000;
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});