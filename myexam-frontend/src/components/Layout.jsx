import { Layout as AntLayout } from "antd";
import Navbar from "./Navbar";

const { Header, Content } = AntLayout;

export default function Layout({ children }) {
  return (
    <AntLayout style={{ minHeight: "100vh", background: "#111" }}>
      <Header style={{ background: "#1a1a1a", padding: 0 }}>
        <Navbar />
      </Header>

      <Content style={{ padding: "30px", color: "white" }}>
        {children}
      </Content>
    </AntLayout>
  );
}