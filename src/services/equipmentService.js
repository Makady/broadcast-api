import net from "node:net";
const equipmentList = [
  {
    id: 1,
    name: "Video Router",
    ip: "192.168.1.100",
    category: "Routing",
    isOnline: true,
  },
  {
    id: 2,
    name: "Audio Console",
    ip: "192.168.1.101",
    category: "Audio",
    isOnline: false,
  },
  {
    id: 3,
    name: "Video Server",
    ip: "192.168.1.102",
    category: "Server",
    isOnline: true,
  },
];

export function getAllEquipment(status, category) {
  let filteredEquipment = equipmentList;

  if (status === "online") {
    filteredEquipment = filteredEquipment.filter(
      (equipment) => equipment.isOnline,
    );
  } else if (status === "offline") {
    filteredEquipment = filteredEquipment.filter(
      (equipment) => !equipment.isOnline,
    );
  } else if (
    status !== undefined &&
    status !== "online" &&
    status !== "offline"
  ) {
    throw new Error("Invalid equipment status");
  }

  if (category !== undefined && category.trim() !== "") {
    filteredEquipment = filteredEquipment.filter(
      (equipment) =>
        equipment.category.toLowerCase() === category.toLowerCase(),
    );
  }

  return filteredEquipment;
}
export function createEquipment(name, ip, category, isOnline) {
  if (
    name === undefined ||
    ip === undefined ||
    category === undefined ||
    isOnline === undefined
  ) {
    throw new Error("Missing required fields");
  }

  if (
    typeof name !== "string" ||
    typeof ip !== "string" ||
    typeof category !== "string" ||
    typeof isOnline !== "boolean" ||
    !net.isIPv4(ip) ||
    name.trim() === "" ||
    category.trim() === ""
  ) {
    throw new Error("Invalid fields type or IP");
  }
  const existingEquipment = equipmentList.find(
    (equipment) => equipment.ip === ip,
  );

  if (existingEquipment) {
    const error = new Error("Equipment with this IP already exists");
    error.statusCode = 409;
    throw error;
  }
  let nextEquipmentId =
    Math.max(0, ...equipmentList.map((equipment) => equipment.id)) + 1;
  const newEquipment = {
    id: nextEquipmentId,
    name,
    ip,
    category,
    isOnline,
  };
  equipmentList.push(newEquipment);
  return newEquipment;
}
export function getEquipmentById(id) {
  const equipmentId = Number(id);
  if (!Number.isInteger(equipmentId)) {
    throw new Error("ID must be an integer");
  }
  const equipment = getAllEquipment().find(
    (equipment) => equipment.id === equipmentId,
  );
  if (!equipment) {
    const error = new Error("Equipment not found");
    error.statusCode = 404;
    throw error;
  }
  return equipment;
}
export function updateEquipment(id, isOnline) {
  const equipmentId = Number(id);
  if (!Number.isInteger(equipmentId)) {
    throw new Error("ID must be an integer");
  }
  if (typeof isOnline !== "boolean") {
    const error = new Error("Invalid equipment status");
    error.statusCode = 400;
    throw error;
  }
  const equipment = getAllEquipment().find(
    (equipment) => equipment.id === equipmentId,
  );
  if (!equipment) {
    const error = new Error("Equipment not found");
    error.statusCode = 404;
    throw error;
  }
  equipment.isOnline = isOnline;
  return equipment;
}
export function deleteEquipment(id) {
  const equipmentId = Number(id);
  if (!Number.isInteger(equipmentId)) {
    throw new Error("ID must be an integer");
  }
  const index = equipmentList.findIndex(
    (equipment) => equipment.id === equipmentId,
  );
  if (index === -1) {
    const error = new Error("Equipment not found");
    error.statusCode = 404;
    throw error;
  }
  const deletedEquipment = equipmentList[index];
  equipmentList.splice(index, 1);
  return deletedEquipment;
}
