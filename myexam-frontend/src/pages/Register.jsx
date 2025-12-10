import { useState } from 'react';
import { Input, Button, message } from 'antd';
import { register } from '../api/auth';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [login, setLogin] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  const handleRegister = async () => {
    if (!login || !email || !password) {
      message.error('Заполните все поля!');
      return;
    }
    try {
      await register({ login, email, password });
      message.success('Регистрация успешна!');
      nav('/login');
    } catch (err) {
      console.error(err);
      message.error('Ошибка при регистрации.');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', paddingTop: '50px' }}>
      <Input 
        placeholder="Логин" 
        value={login} 
        onChange={e => setLogin(e.target.value)} 
        style={{ marginBottom: '8px' }} 
      />
      <Input 
        placeholder="Email" 
        value={email} 
        onChange={e => setEmail(e.target.value)} 
        style={{ marginBottom: '8px' }} 
      />
      <Input.Password 
        placeholder="Пароль" 
        value={password} 
        onChange={e => setPassword(e.target.value)} 
        style={{ marginBottom: '12px' }} 
      />
      <Button type="primary" onClick={handleRegister} block>Зарегистрироваться</Button>
    </div>
  );
};

export default Register;