// src/components/Sidebar/Sidebar.jsx
import './CSS/SideBar.css';
import VegaLogo from '../Images/VegaLogo.jpg';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        {/* Properly rendering the image source */}
        <img src={VegaLogo} alt="Vega Logo" />
      </div>

      <nav className="sidebar-nav">
        <ul>
          <li>
            <a href="/dealer/dashboard">
              <i className="fas fa-dashboard"></i> Dashboard
            </a>
          </li>
          <li>
            <a href="/dealer/inventory">
              <i className="fas fa-car"></i> Inventory
            </a>
          </li>
          <li>
            <a href="/dealer/orders">
              <i className="fas fa-shopping-cart"></i> Orders
            </a>
          </li>
          <li>
            <a href="/dealer/customers">
              <i className="fas fa-users"></i> Customers
            </a>
          </li>
          <li>
            <a href="/dealer/settings">
              <i className="fas fa-cog"></i> Settings
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
