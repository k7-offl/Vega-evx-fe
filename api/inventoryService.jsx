import axios from "axios";

const API_URL = "http://localhost:8080/api/dealer"; // Adjust if needed

export const getAllInventory = async () => {
  const response = await axios.get(`${API_URL}/inventory`);
  return response.data;
};

export const addInventory = async (vehicle) => {
  await axios.post(`${API_URL}/inventory`, vehicle);
};

export const updateInventory = async (id, updatedVehicle) => {
  await axios.put(`${API_URL}/inventory/${id}`, updatedVehicle);
};

export const deleteInventory = async (id) => {
  await axios.delete(`${API_URL}/inventory/${id}`);
};
