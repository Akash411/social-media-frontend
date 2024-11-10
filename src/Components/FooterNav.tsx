import React from "react";
import { Row, Col } from "antd";
import {
  HomeOutlined,
  BookOutlined,
  PlusOutlined,
  // UserOutlined,
  HeartOutlined,
  UserSwitchOutlined,
} from "@ant-design/icons";
import { useMediaQuery } from "react-responsive";
import { Link } from "react-router-dom";
import "./FooterNav.css";

const FooterNav: React.FC = () => {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  return (
    <>
      {isMobile && (
        <footer className="footer">
          <Row justify="space-around">
            <Col span={4} className="footer-item">
              <Link to="/home">
                <HomeOutlined />
              </Link>
            </Col>
            <Col span={4} className="footer-item">
              <Link to="/create">
                <PlusOutlined />
              </Link>
            </Col>
            <Col span={4} className="footer-item">
              <Link to="/mylikes">
                <HeartOutlined />
              </Link>
            </Col>
            <Col span={4} className="footer-item">
              <Link to="/mybookmark">
                <BookOutlined />
              </Link>
            </Col>
            {/* <Col span={4} className="footer-item">
        <Link to="/mypost"><UserOutlined /></Link>
        </Col> */}
            <Col span={4} className="footer-item">
              <Link to="/myProfile">
                <UserSwitchOutlined />
              </Link>
            </Col>
          </Row>
        </footer>
      )}
    </>
  );
};

export default FooterNav;
