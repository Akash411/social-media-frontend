import React, { useState } from "react";
import {
  Card,
  Form,
  Input,
  Button,
  Row,
  Col,
  Typography,
  Divider,
  message,
} from "antd";
import { Link, useNavigate } from "react-router-dom";
const { Text } = Typography;

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setLoading(true);
    if (formData?.email?.length <= 0 || formData?.password?.length <= 0) {
      setError("Both fields are required");
      return;
    }

    try {
      const response = await fetch(`${process.env.API_URL}/api/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("User login:", data);
        if (data.token && data.userId) {
          localStorage.setItem("token", data.token);
          localStorage.setItem("userId", data?.userId);
          message.success("login successfullly");
          setError("");
          navigate("/");
          setFormData({ email: "", password: "" });
        }
      } else {
        message.error("login failed");
      }
    } catch (error) {
      console.error("Error during login:", error);
      message.error("please try again later");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <>
      <Row justify="center" align="middle" style={{ minHeight: "100vh" }}>
        <Card
          title="Social Media"
          style={{ width: 300 }}
          data-testid="cypres-form-title"
        >
          {error && <Text type="danger">{error}</Text>}{" "}
          {/* Display error if present */}
          <Form onFinish={handleLogin}>
            <Form.Item
              label="Email"
              htmlFor="email"
              data-testid="cypres-form-email-label"
              required
            >
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                data-testid="email-input"
              />
            </Form.Item>
            <Form.Item
              label="Password"
              htmlFor="password"
              data-testid="cypres-form-pass-label"
              required
            >
              <Input.Password
                name="password"
                value={formData.password}
                onChange={handleChange}
                data-testid="password-input"
              />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" block loading={loading}>
                Sign In
              </Button>
            </Form.Item>
          </Form>
          <Divider />
          <Row
            justify="center"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Col className="gutter-row">
              <Text type="secondary">You don't have an account?</Text>
            </Col>
            <Col>
              <Link to="/signup">Sign Up</Link>
            </Col>
          </Row>
        </Card>
      </Row>
    </>
  );
};

export default SignIn;
