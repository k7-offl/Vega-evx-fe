// src/pages/Dashboard/Dashboard.jsx

import Header from '../Components/Header';
import './CSS/Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Header title="Dashboard" />
      <main className="dashboard-content">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Inventory</h3>
            <div className="stat-value">
              <i className="fas fa-car"></i>
              <span>24 Vehicles</span>
            </div>
          </div>
          
          <div className="stat-card">
            <h3>Pending Orders</h3>
            <div className="stat-value">
              <i className="fas fa-shopping-cart"></i>
              <span>8 Orders</span>
            </div>
          </div>
          
          <div className="stat-card">
            <h3>Monthly Sales</h3>
            <div className="stat-value">
              <i className="fas fa-chart-pie"></i>
              <span>$234,500</span>
            </div>
          </div>
        </div>

        <div className="recent-activities">
          <h2>Recent Activities</h2>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-info">
                <h4>New Order Received</h4>
                <p>Model X - Black - Customer: Sarah Johnson</p>
              </div>
              <span className="activity-time">2 hours ago</span>
            </div>
            <div className="activity-item">
              <div className="activity-info">
                <h4>Inventory Updated</h4>
                <p>Added 3 new vehicles to inventory</p>
              </div>
              <span className="activity-time">5 hours ago</span>
            </div>
            <div className="activity-item">
              <div className="activity-info">
                <h4>Order Delivered</h4>
                <p>Model Y - Red - Customer: Mike Smith</p>
              </div>
              <span className="activity-time">1 day ago</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;