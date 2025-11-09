import { useState, useEffect } from "react";
import Header from "../Components/Header";
import "./CSS/Orders.css";
import { getAllOrders, updateOrderStatus, deleteOrder } from "../../api/ordersService"; // Import the API service

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDate, setFilterDate] = useState("");

  // Fetch orders from the backend
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getAllOrders();
        setOrders(data);
        setFilteredOrders(data);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      }
    };
    fetchOrders();
  }, []);

  // Handle filtering based on status and date
  useEffect(() => {
    let filtered = [...orders];
    if (filterStatus !== "all") {
      filtered = filtered.filter(
        (order) => order.orderStatus.toLowerCase() === filterStatus
      );
    }
    if (filterDate) {
      filtered = filtered.filter((order) =>
        order.orderDate.startsWith(filterDate)
      );
    }
    setFilteredOrders(filtered);
  }, [filterStatus, filterDate, orders]);

  // Update order status
  const handleStatusUpdate = async (id, status) => {
    try {
      const updatedOrder = await updateOrderStatus(id, status);
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.id === id ? { ...order, orderStatus: updatedOrder.orderStatus } : order
        )
      );
    } catch (error) {
      console.error("Failed to update order status:", error);
    }
  };

  //delete order
  // Handle order deletion
const handleDeleteOrder = async (id) => {
  try {
    await deleteOrder(id);
    // After successful deletion, remove the order from state
    setOrders((prevOrders) => prevOrders.filter((order) => order.id !== id));
  } catch (error) {
    console.error("Failed to delete order:", error);
    // You might want to add user notification here
    alert("Failed to delete order. Please try again.");
  }
};

  return (
    <div className="orders-container">
      <Header title="Order Management" />
      <main className="orders-content">
        <div className="orders-overview">
          <div className="overview-card">
            <h3>New Orders</h3>
            <span>
              {
                orders.filter(
                  (order) => order.orderStatus.toLowerCase() === "pending"
                ).length
              }
            </span>
          </div>
          <div className="overview-card">
            <h3>Processing</h3>
            <span>
              {
                orders.filter(
                  (order) => order.orderStatus.toLowerCase() === "processing"
                ).length
              }
            </span>
          </div>
          <div className="overview-card">
            <h3>Completed</h3>
            <span>
              {
                orders.filter(
                  (order) => order.orderStatus.toLowerCase() === "completed"
                ).length
              }
            </span>
          </div>
          <div className="overview-card">
            <h3>Total Value</h3>
            <span>
              $
              {orders
                .reduce((total, order) => total + order.price, 0)
                .toLocaleString()}
            </span>
          </div>
        </div>

        <div className="orders-list">
          <div className="orders-header">
            <h2>Recent Orders</h2>
            <div className="filters">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Orders</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
              </select>
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
              />
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Vehicle Model</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>NIC</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.customerName}</td>
                  <td>{order.carModel}</td>
                  <td>${order.price.toLocaleString()}</td>
                  <td>
                    <span
                      className={`status ${order.orderStatus.toLowerCase()}`}
                    >
                      {order.orderStatus}
                    </span>
                  </td>
                  <td>{order.orderDate.split("T")[0]}</td>
                  <td>{order.email}</td>
                  <td>{order.mobileNumber}</td>
                  <td>{order.national}</td>
                  <td>{order.address}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="processing-btn"
                        onClick={() => handleStatusUpdate(order.id, "Processing")}
                      >
                        Processing
                      </button>
                      <button
                        className="completed-btn"
                        onClick={() => handleStatusUpdate(order.id, "Completed")}
                      >
                        Completed
                      </button>
                      <button
                        onClick={() => handleDeleteOrder(order.id)}
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Orders;
