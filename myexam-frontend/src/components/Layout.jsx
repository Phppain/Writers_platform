import { Layout as AntLayout, Menu } from 'antd';
import { Link } from 'react-router-dom';
const { Header, Content, Footer } = AntLayout;

const Layout = ({ children }) => {
  return (
    <AntLayout style={{ minHeight: '100vh', background: '#1e1e1e' }}>
      <Header style={{ background: '#1e1e1e' }}>
        <Menu theme="dark" mode="horizontal" style={{ background: '#1e1e1e' }}>
          <Menu.Item key="home"><Link to="/">Главная</Link></Menu.Item>
          <Menu.Item key="publish"><Link to="/publish">Опубликовать</Link></Menu.Item>
          <Menu.Item key="profile"><Link to="/profile">Профиль</Link></Menu.Item>
        </Menu>
      </Header>
      <Content style={{ padding: '24px', background: '#121212' }}>{children}</Content>
      <Footer style={{ textAlign: 'center', color: '#aaa', background: '#1e1e1e' }}>
        Писательская платформа ©2025
      </Footer>
    </AntLayout>
  );
};

export default Layout;