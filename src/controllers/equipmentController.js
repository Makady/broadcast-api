import {
  getAllEquipment,
  createEquipment,
  getEquipmentById,
  updateEquipment,
  deleteEquipment,
} from "../services/equipmentService.js";

export const getAllEquipmentController = (req, res) => {
  const { status, category } = req.query;
  try {
    const filteredEquipment = getAllEquipment(status, category);
    res.status(200).json(filteredEquipment);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const createEquipmentController = (req, res) => {
  const { name, ip, category, isOnline } = req.body;
  try {
    const newEquipment = createEquipment(name, ip, category, isOnline);
    res.status(201).json(newEquipment);
  } catch (error) {
    return res.status(error.statusCode || 400).json({ error: error.message });
  }
};

export const getEquipmentByIdController = (req, res) => {
  const { id } = req.params;
  try {
    const equipment = getEquipmentById(id);
    res.status(200).json(equipment);
  } catch (error) {
    return res.status(error.statusCode || 400).json({ error: error.message });
  }
};

export const updateEquipmentController = (req, res) => {
  const { id } = req.params;
  try {
    const { isOnline } = req.body ?? {};
    const updatedEquipment = updateEquipment(id, isOnline);
    res.status(200).json(updatedEquipment);
  } catch (error) {
    return res.status(error.statusCode || 400).json({ error: error.message });
  }
};
export const deleteEquipmentController = (req, res) => {
  const { id } = req.params;
  try {
    const deletedEquipment = deleteEquipment(id);
    res.status(200).json(deletedEquipment);
  } catch (error) {
    res.status(error.statusCode || 400).json({ error: error.message });
  }
};
