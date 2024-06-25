import React from "react";
import { Table, Typography, Pagination, Button } from "antd";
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
  action,
}) => {
  // Add a detail view icon to each row
  const enhancedColumns = [...columns];

  return (
    <div className="table">
      <div className="table-header">
        {title && <Title level={4}>{title}</Title>}
        {action && <Button onClick={action}>Create New</Button>}{" "}
      </div>
      <Table
        columns={enhancedColumns}
        dataSource={data}
        rowKey="id"
        pagination={false}
        loading={loading}
        className="custom-table"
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
