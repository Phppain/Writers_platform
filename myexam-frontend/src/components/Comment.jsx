const Comment = ({ comment }) => {
  return (
    <div style={{ marginBottom: '12px', padding: '8px', background: '#2a2a2a', borderRadius: '4px' }}>
      <b>{comment.user}</b>
      <p>{comment.text}</p>
    </div>
  );
};

export default Comment;