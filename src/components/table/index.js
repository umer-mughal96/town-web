import React from "react";
import { Table, Button, Typography, Pagination } from "antd";
import { EyeFilled } from "@ant-design/icons";
import "./styles.css";
const { Title } = Typography;
const Tables = ({
  columns,
  data,
  total,
  current = 1,
  pageSize = 12,
  handleTableChange,
  loading,
  title,
  pagination = false,
}) => {
  // Add a detail view icon to each row
  const enhancedColumns = [
    ...columns,
  ];

  return (
    <div className="table">
      {title && <Title level={4}>{title}</Title>}
      <Table
        columns={enhancedColumns}
        dataSource={data}
        rowKey="id"
        pagination={false}
        loading={loading}
      />
      {pagination && (
        <Pagination
          current={current}
          pageSize={pageSize}
          total={total}
          onChange={handleTableChange}
        />
      )}
    </div>
  );
};

export default Tables;
