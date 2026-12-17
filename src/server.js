// Broadcast Equipment Management API

import express from "express";
import { router } from "./routes/equipmentRoute.js";
const app = express();

const PORT = 3000;

app.use(express.json());
app.use("/api/equipment", router);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
