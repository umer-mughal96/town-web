import React from "react";
import { Table, Button, Pagination } from "antd";
import { EyeFilled } from "@ant-design/icons";

const Tables = ({
  columns,
  data,
  total,
  onViewDetails,
  current = 1,
  pageSize = 12,
  handleTableChange,
  loading,
}) => {
  // Add a detail view icon to each row
  const enhancedColumns = [
    ...columns,
    {
      title: "Details",
      key: "details",
      render: (text, record) => (
        <Button icon={<EyeFilled />} onClick={() => onViewDetails(record)} />
      ),
    },
  ];

  return (
    <>
      <Table
        columns={enhancedColumns}
        dataSource={data}
        rowKey="id" // Assuming each data object has a unique 'id' field
        pagination={{ current, pageSize, total }}
        loading={loading}
        onChange={handleTableChange}
      />
    </>
  );
};

export default Tables;
