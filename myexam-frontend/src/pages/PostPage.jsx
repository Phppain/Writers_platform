import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPostById } from '../api/posts';
import { getComments, addComment } from '../api/comments';
import Comment from '../components/Comment';
import { Input, Button, Rate } from 'antd';

const PostPage = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');
  const [rating, setRating] = useState(0);

  useEffect(() => {
    getPostById(id).then(res => setPost(res.data));
    getComments(id).then(res => setComments(res.data));
  }, [id]);

  const handleAddComment = () => {
    addComment(id, { text }).then(res => setComments([...comments, res.data]));
    setText('');
  };

  if (!post) return <p>Загрузка...</p>;

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
      <Rate value={rating} onChange={setRating} />
      <div style={{ marginTop: '24px' }}>
        <h3>Комментарии</h3>
        {comments.map(c => <Comment key={c.id} comment={c} />)}
        <Input.TextArea rows={3} value={text} onChange={(e) => setText(e.target.value)} />
        <Button type="primary" onClick={handleAddComment} style={{ marginTop: '8px' }}>Отправить</Button>
      </div>
    </div>
  );
};

export default PostPage;