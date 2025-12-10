import { useState } from "react";
import { Form, Input, Button, message, Card } from "antd";
import api from "../api/axios";

export default function Login() {
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    try {
      setLoading(true);
      const res = await api.post("/users/login", values);
      message.success("Logged in!");
      console.log("TOKEN:", res.data);
    } catch (err) {
      message.error("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card style={{ maxWidth: 400, margin: "50px auto", background: "#1f1f1f", color: "white" }}>
      <h2 style={{ color: "white" }}>Login</h2>
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item name="email" label="Email" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="password" label="Password" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>

        <Button type="primary" htmlType="submit" loading={loading} block>
          Login
        </Button>
      </Form>
    </Card>
  );
}