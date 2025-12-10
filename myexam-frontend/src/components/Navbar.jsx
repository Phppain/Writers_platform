import { Menu } from "antd";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <Menu
      mode="horizontal"
      style={{
        paddingInline: 30,
        borderBottom: "1px solid #1f1f1f",
        background: "#0D0D0D",
      }}
    >
      <Menu.Item key="users">
        <Link to="/users">Users</Link>
      </Menu.Item>

      <Menu.Item key="login">
        <Link to="/login">Login</Link>
      </Menu.Item>

      <Menu.Item key="register">
        <Link to="/register">Register</Link>
      </Menu.Item>
    </Menu>
  );
}