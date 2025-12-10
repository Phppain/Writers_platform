import { useState } from 'react';
import { Input, Button, Select } from 'antd';
import { publishPost } from '../api/posts';

const { Option } = Select;

const Publish = () => {
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [content, setContent] = useState('');

  const handlePublish = () => {
    publishPost({ title, genre, content }).then(() => {
      alert('Произведение опубликовано!');
      setTitle(''); setGenre(''); setContent('');
    });
  };

  return (
    <div style={{ maxWidth: '600px', margin: 'auto' }}>
      <Input placeholder="Название" value={title} onChange={e => setTitle(e.target.value)} style={{ marginBottom: '8px' }} />
      <Select placeholder="Жанр" value={genre} onChange={setGenre} style={{ width: '100%', marginBottom: '8px' }}>
        <Option value="Фантастика">Фантастика</Option>
        <Option value="Детектив">Детектив</Option>
        <Option value="Триллер">Триллер</Option>
        <Option value="История">История</Option>
      </Select>
      <Input.TextArea rows={10} placeholder="Содержание" value={content} onChange={e => setContent(e.target.value)} />
      <Button type="primary" onClick={handlePublish} style={{ marginTop: '8px' }}>Опубликовать</Button>
    </div>
  );
};

export default Publish;