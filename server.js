import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const publicDirectory = path.join(currentDirectory, "public");
const port = process.env.PORT || 3000;

app.use(express.static(publicDirectory));

app.listen(port, () => {
  console.log(`Interactive Fiction is running at http://localhost:${port}`);
});
