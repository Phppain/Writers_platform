// Login.jsx
import { useState } from 'react';
import { Input, Button } from 'antd';
import { login } from '../api/auth';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  const handleLogin = () => {
    login({ email, password }).then(() => nav('/'));
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto' }}>
      <Input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ marginBottom: '8px' }} />
      <Input.Password placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} style={{ marginBottom: '8px' }} />
      <Button type="primary" onClick={handleLogin}>Войти</Button>
    </div>
  );
};

export default Login;

// Register.jsx аналогично с вызовом register()