import { useState, useEffect } from "react";
import Header from "../Components/Header";
import { getAllInventory, addInventory, updateInventory, deleteInventory } from "../../api/inventoryService";
import { getAllCars } from "../../api/carsService";
import "./CSS/Inventory.css";

const Inventory = () => {
  const [vehicles, setVehicles] = useState([]);
  const [cars, setCars] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newVehicle, setNewVehicle] = useState({
    model: "",
    price: "",
    stock: "",
    status: "Available",
  });

  useEffect(() => {
    fetchInventory();
    fetchCars();
  }, []);

  const fetchInventory = async () => {
    const inventoryData = await getAllInventory();
    setVehicles(inventoryData);
  };

  const fetchCars = async () => {
    const carData = await getAllCars();
    setCars(carData);
  };

  const handleAddVehicle = async () => {
    if (!newVehicle.model) {
      alert("Please select a car model.");
      return;
    }

    newVehicle.status = getStockStatus(newVehicle.stock);
    await addInventory(newVehicle);
    setShowModal(false);
    setNewVehicle({ model: "", price: "", stock: "", status: "Available" });
    fetchInventory();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this vehicle?")) {
      await deleteInventory(id);
      fetchInventory();
    }
  };

  const handleEditStock = async (id, stock) => {
    const newStock = parseInt(prompt("Enter new stock value:", stock));
    if (isNaN(newStock) || newStock < 0) return;

    const updatedVehicle = vehicles.find((v) => v.id === id);
    updatedVehicle.stock = newStock;
    updatedVehicle.status = getStockStatus(newStock);

    await updateInventory(id, updatedVehicle);
    fetchInventory();
  };

  const getStockStatus = (stock) => {
    if (stock === 0) return "Out of Stock";
    if (stock <= 5) return "Low Stock";
    return "Available";
  };

  return (
    <div className="inventory-container">
      <Header title="Inventory Management" />
      <main className="inventory-content">
        <div className="inventory-actions">
          <button className="add-vehicle-btn" onClick={() => setShowModal(true)}>
            <i className="fas fa-plus"></i> Add New Vehicle
          </button>
        </div>

        <div className="inventory-table">
          <table>
            <thead>
              <tr>
                <th>Model</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((vehicle) => (
                <tr key={vehicle.id}>
                  <td>{vehicle.model}</td>
                  <td>${vehicle.price.toLocaleString()}</td>
                  <td>{vehicle.stock}</td>
                  <td>
                    <span className={`status ${vehicle.status.toLowerCase().replace(" ", "-")}`}>
                      {vehicle.status}
                    </span>
                  </td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEditStock(vehicle.id, vehicle.stock)}>
                      <i className="fas fa-edit">Edit Stock</i>
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(vehicle.id)}>
                      <i className="fas fa-trash">Delete</i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div className="modal-overlay">
            <div className="modal">
              <h2>Add New Vehicle</h2>
              <select
                value={newVehicle.model}
                onChange={(e) => {
                  const selectedCar = cars.find(car => car.name === e.target.value);
                  setNewVehicle({
                    ...newVehicle,
                    model: selectedCar.name,
                    price: selectedCar.price,
                  });
                }}
              >
                <option value="">Select a Car Model</option>
                {cars.map((car) => (
                  <option key={car.id} value={car.name}>
                    {car.name} - ${car.price}
                  </option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Stock"
                value={newVehicle.stock}
                onChange={(e) => setNewVehicle({ ...newVehicle, stock: e.target.value })}
              />

              <div className="modal-actions">
                <button onClick={handleAddVehicle}>Add Vehicle</button>
                <button onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Inventory;
