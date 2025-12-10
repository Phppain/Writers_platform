import { useState, useEffect } from 'react';
import { Input, Button } from 'antd';
import { updateUser, deleteUser } from '../api/auth';

const Profile = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    // TODO: загрузить данные пользователя
  }, []);

  const handleUpdate = () => updateUser(1, { email, password }); // временно id=1
  const handleDelete = () => deleteUser(1);

  return (
    <div style={{ maxWidth: '400px', margin: 'auto' }}>
      <Input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ marginBottom: '8px' }} />
      <Input.Password placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} style={{ marginBottom: '8px' }} />
      <Button type="primary" onClick={handleUpdate} style={{ marginRight: '8px' }}>Сохранить</Button>
      <Button danger onClick={handleDelete}>Удалить аккаунт</Button>
    </div>
  );
};

export default Profile;