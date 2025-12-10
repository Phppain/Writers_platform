import { useEffect, useState } from 'react';
import { getPosts, searchPosts } from '../api/posts';
import PostCard from '../components/PostCard';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import { Row, Col } from 'antd';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  useEffect(() => {
    loadPosts();
  }, [currentPage]);

  const loadPosts = async () => {
    const res = await getPosts();
    setPosts(res.data);
  };

  const handleSearch = async (query) => {
    const res = await searchPosts(query);
    setPosts(res.data);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const paginatedPosts = posts.slice((currentPage-1)*pageSize, currentPage*pageSize);

  return (
    <>
      <SearchBar onSearch={handleSearch} />
      <Row gutter={[16, 16]}>
        {paginatedPosts.map(post => (
          <Col span={8} key={post.id}><PostCard post={post} /></Col>
        ))}
      </Row>
      <Pagination 
        current={currentPage} 
        total={posts.length} 
        pageSize={pageSize} 
        onChange={handlePageChange} 
      />
    </>
  );
};

export default Home;