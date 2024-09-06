import React, { useState } from 'react';
import { Card, Form, Input, Button, Row, Col, Typography, Divider } from 'antd';
import { Link,useNavigate   } from 'react-router-dom';
const { Text } = Typography;

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [error, setError] = useState('');

  const handleLogin = () => {
    const { email, password } = formData;
    // Mock credentials
    const mockEmail = 'a3328307@gmail.com';
    const mockPassword = 'akash';

    if (email === mockEmail && password === mockPassword) {
      // Redirect to '/home' route upon successful login
      navigate('/home');
    } else {
      console.log('Invalid credentials');
      setError('Invalid credentials');
      // Clear the form fields after an unsuccessful login attempt
      setFormData({ email: '', password: '' });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <>
      <div style={{ marginBottom: -100 }}>
        <h2 style={{ textAlign: 'center' }} data-testid="cypress-login-mock">mock data (only valid data for login)</h2>
        <h3 style={{ textAlign: 'center' }} data-testid="cypress-login-mock-email">email: a3328307@gmail.com</h3>
        <h3 style={{ textAlign: 'center' }} data-testid="cypress-login-mock-pass">password: akash</h3>
      </div>
      <Row justify="center" align="middle" style={{ minHeight: '100vh' }}>
        <Card title="Social Media" style={{ width: 300 }} data-testid="cypres-form-title">
        {error && <Text type="danger">{error}</Text>} {/* Display error if present */}
          <Form onFinish={handleLogin}>
            <Form.Item label="Email" htmlFor="email" data-testid="cypres-form-email-label">
              <Input type="email" name="email" value={formData.email} onChange={handleChange} data-testid="email-input"/>
            </Form.Item>
            <Form.Item label="Password" htmlFor="password" data-testid="cypres-form-pass-label">
              <Input.Password name="password" value={formData.password} onChange={handleChange} data-testid="password-input" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" block>
                Sign In
              </Button>
            </Form.Item>
          </Form>
          <Divider />
          <Row justify="center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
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
