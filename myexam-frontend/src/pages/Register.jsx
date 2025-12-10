import { useState } from "react";
import { Form, Input, Button, message, Card } from "antd";
import api from "../api/axios";

export default function Register() {
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    try {
      setLoading(true);
      await api.post("/users/register", values);
      message.success("Registration complete!");
    } catch (err) {
      message.error("Error while registering");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card style={{ maxWidth: 500, margin: "50px auto", background: "#1f1f1f", color: "white" }}>
      <h2 style={{ color: "white" }}>Register</h2>
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item name="email" label="Email" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="password" label="Password" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>

        <Form.Item
          name="username"
          label="Username"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>

        <Button type="primary" htmlType="submit" loading={loading} block>
          Register
        </Button>
      </Form>
    </Card>
  );
}