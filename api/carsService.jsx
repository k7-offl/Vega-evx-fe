export const getAllCars = async () => {
  try {
    const response = await fetch("http://localhost:8080/api/admin/cars"); // Ensure this matches your backend endpoint
    if (!response.ok) {
      throw new Error("Failed to fetch cars");
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching cars:", error);
    return [];
  }
};
