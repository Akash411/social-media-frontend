import React, { useState } from "react";
import { Card, Form, Input, Button, Row, Col, Typography, message } from "antd";
import { Link, useNavigate } from "react-router-dom";

const { Text } = Typography;

const SignUpCard: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (
      formData.email == "" ||
      formData.fullName == "" ||
      formData.password == ""
    )
      return;

    setLoading(true);
    try {
      const response = await fetch(
        `${process.env.API_URL}/api/users/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        const data = await response.json();
        message.success(data?.message ?? "Registration successful");
        navigate("/signin");
      } else {
        const data = await response.json();
        message.error(data?.message ?? "Registration failed");
      }
    } catch (error) {
      console.error("Error during registration:", error);
    } finally {
      setLoading(false);
    }
    setFormData({ fullName: "", email: "", password: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <>
      <Row
        justify="center"
        align="middle"
        style={{ display: "flex", minHeight: "100vh" }}
      >
        <Col>
          <Card title="Sign Up" style={{ width: 400 }}>
            <Form onFinish={handleSignUp}>
              <Form.Item label="Full Name">
                <Input
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </Form.Item>
              <Form.Item label="Email">
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </Form.Item>
              <Form.Item label="Password">
                <Input.Password
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </Form.Item>
              <Form.Item>
                <Button type="primary" htmlType="submit" loading={loading}>
                  Sign Up
                </Button>
              </Form.Item>
            </Form>
            <Row justify="space-between" style={{ marginTop: "20px" }}>
              <Col>
                <Text type="secondary">Already have an account?</Text>
              </Col>
              <Col>
                <Link to="/signin">
                  <Button type="primary">Sign In</Button>
                </Link>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default SignUpCard;
