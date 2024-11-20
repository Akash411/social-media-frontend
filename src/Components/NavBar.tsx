import React from "react";
import { Row, Col, Input, Button, message } from "antd";
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    message.success("Logged out successfully");
  };

  return (
    <div className="navbar">
      <Row justify="space-between" align="middle">
        {/* Left section */}
        <Col>
          <span className="logo">Social Media</span>
        </Col>

        {/* Right section */}
        <Col>
          <Input className="search-input" placeholder="Search..." />
        </Col>
        <Button
          style={{ textAlign: "center" }}
          danger
          aria-label="logout"
          onClick={handleLogout}
        >
          <Link to="/logout">LogOut</Link>
        </Button>
      </Row>
    </div>
  );
};

export default Navbar;
