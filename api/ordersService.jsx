import axios from 'axios';

// Base URL of the backend API
const API_BASE_URL = "http://localhost:8080/api/orders"; // Update the URL based on your Spring Boot server

export const updateOrderStatus = async (id, status) => {
  try {
    const response = await axios.patch(`${API_BASE_URL}/${id}/status`, null, {
      params: { status },
    });
    return response.data;
  } catch (error) {
    console.error("Failed to update order status:", error);
    throw error;
  }
};

// Fetch all orders
export const getAllOrders = async () => {
  try {
    const response = await axios.get(API_BASE_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching orders:", error);
    throw error;
  }
};

// Create a new order
export const createOrder = async (order) => {
  try {
    const response = await axios.post(API_BASE_URL, order);
    return response.data;
  } catch (error) {
    console.error("Error creating order:", error);
    throw error;
  }
};

// Delete an order by ID
export const deleteOrder = async (id) => {
  try {
    await axios.delete(`${API_BASE_URL}/${id}`);
  } catch (error) {
    console.error("Error deleting order:", error);
    throw error;
  }
};



