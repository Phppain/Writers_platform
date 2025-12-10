import { Card, Rate } from 'antd';
import { Link } from 'react-router-dom';

const PostCard = ({ post }) => {
  return (
    <Card title={post.title} extra={<Link to={`/posts/${post.id}`}>Читать</Link>}
      style={{ background: '#1e1e1e', color: '#fff' }}>
      <p>Автор: {post.author}</p>
      <p>Жанр: {post.genre}</p>
      <Rate disabled defaultValue={post.rating / 20} />
    </Card>
  );
};

export default PostCard;