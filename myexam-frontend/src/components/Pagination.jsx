import { Pagination as AntPagination } from 'antd';

const Pagination = ({ current, total, pageSize, onChange }) => {
  return (
    <div style={{ textAlign: 'center', marginTop: '24px' }}>
      <AntPagination
        current={current}
        total={total}
        pageSize={pageSize}
        onChange={onChange}
        showSizeChanger={false}
        style={{ color: '#fff' }}
      />
    </div>
  );
};

export default Pagination;