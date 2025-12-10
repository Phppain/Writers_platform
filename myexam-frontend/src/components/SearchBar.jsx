import { Input, Button } from 'antd';
import { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  return (
    <div style={{ display: 'flex', marginBottom: '16px' }}>
      <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Поиск..." />
      <Button type="primary" onClick={() => onSearch(query)} style={{ marginLeft: '8px' }}>
        Найти
      </Button>
    </div>
  );
};

export default SearchBar;