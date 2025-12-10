import { useEffect, useState } from "react";
import { Table, message } from "antd";
import api from "../api/axios";

export default function Users() {
  const [data, setData] = useState([]);

  const loadUsers = async () => {
    try {
      const res = await api.get("/users");
      setData(res.data);
    } catch (err) {
      message.error("Failed to load users");
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div style={{ color: "white" }}>
      <h1>Users</h1>
      <Table
        dataSource={data}
        rowKey="id"
        pagination={false}
        columns={[
          { title: "ID", dataIndex: "id" },
          { title: "Email", dataIndex: "email" },
          { title: "Username", dataIndex: "username" },
        ]}
      />
    </div>
  );
}