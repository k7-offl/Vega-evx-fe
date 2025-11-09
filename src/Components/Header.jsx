// src/components/Header/Header.jsx
import "./CSS/Header.css";
import PropTypes from "prop-types";
import profileIcon from "../Images/profile.webp";

const Header = ({ title }) => {
  return (
    <header className="header">
      <h1>{title}</h1>
      <div className="header-right">
        
        <div className="user-profile">
          <div className="profile-icon">
            <img src={profileIcon} alt="Profile" />
          </div>
          <span className="username">User</span>
        </div>
      </div>
    </header>
  );
};

// Define prop types for the Header component
Header.propTypes = {
  title: PropTypes.string.isRequired,
};

export default Header;
