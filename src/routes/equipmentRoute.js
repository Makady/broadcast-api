import express from "express";
import {
  getAllEquipmentController,
  createEquipmentController,
  updateEquipmentController,
  deleteEquipmentController,
  getEquipmentByIdController,
} from "../controllers/equipmentController.js";
export const router = express.Router();
router.get("/", getAllEquipmentController);
router.post("/", createEquipmentController);
router.get("/:id", getEquipmentByIdController);
router.patch("/:id", updateEquipmentController);
router.delete("/:id", deleteEquipmentController);
