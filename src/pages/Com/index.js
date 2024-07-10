import { Row, Col, Card, Button, Typography } from "antd";
import { Input, Descriptions, Tabs } from "antd";
import FormComponent from "../../components/ndc/Form";
import { useEffect, useState } from "react";
import { LandApi, NdcApi } from "../../apis";
import "./styles.css";
import Tables from "../../components/table";
import { PAGE_LIMIT } from "../../constants/config";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import { ROUTES } from "../../constants/route";
import { ReactComponent as EditSvg } from "../../assets/images/edit-button-svgrepo-com.svg";
import moment from "moment";
const { Title } = Typography;
const TabPane = Tabs.TabPane;

function Com() {
  const [searchValue, setSearchValue] = useState("");
  const [land, setLand] = useState("");
  const [ndcs, setNdcs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [memberInfo, setMemberInfo] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const history = useHistory();
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: PAGE_LIMIT,
    total: 0,
  });

  const [params, setParams] = useState({
    query: {},
    options: {
      limit: pagination.pageSize,
      skip: 0,
      sort: {
        createdAt: "desc",
      },
    },
  });

  const handleSearch = () => {
    if (searchValue) {
      setLoading(true);
      LandApi.getLandByRegisNo(searchValue)
        .then((res) => {
          setLand(res.land);
          const currentOwner = res.land.histories.find(
            (history) => history.currentOwner == true
          );
          setMemberInfo(currentOwner);
          setLoading(false);
        })
        .catch((err) => {
          console.log("🚀 ~ handleSearch ~ err:", err);
          setLoading(false);
          setLand("");
        });
    }
  };

  const handleTableChange = (page, pageSize) => {
    setPageNumber(page);
    setPagination({
      ...pagination,
      current: page,
      pageSize: pageSize,
    });
    setParams({
      ...params,
      options: {
        ...params.options,
        skip: (page - 1) * pageSize,
      },
    });
  };

  const handleViewEdit = (record) => {
    history.push(ROUTES.COM.EDIT.replace(":id", record.id));
  };

  const handleViewDetails = (record) => {
    history.push(ROUTES.COM.DETAIL.replace(":id", record.id));
  };

  const handleCreateNew = () => {
    history.push(ROUTES.COM.NEW);
  };

  const fetchNdcs = () => {
    const optionsString = encodeURIComponent(JSON.stringify(params.options));
    const queryString = encodeURIComponent(JSON.stringify(params.query));
    const finalQueryString = `options=${optionsString}&query=${queryString}`;
    NdcApi.getAllNdcs(finalQueryString)
      .then((res) => {
        setNdcs(res.ndcs);
        setPagination({
          ...pagination,
          total: res.pagination.total,
        });
      })
      .catch((err) => {
        console.log("🚀 ~ .then ~ err:", err);
      });
  };

  useEffect(() => {
    fetchNdcs();
  }, [land, pageNumber]);

  const columns = [
    {
      title: "Registration No",
      dataIndex: "land",
      key: "land",
      render: (item) => item?.registrationNo || "",
    },
    {
      title: "Applicant Name",
      dataIndex: "applicantName",
      key: "applicantName",
    },
    {
      title: "Apply Date",
      dataIndex: "applyDate",
      key: "applyDate",
      render: (date) => date.substring(0, 10),
    },
    {
      title: "Due Date",
      dataIndex: "dueDate",
      key: "dueDate",
      render: (date) => date?.substring(0, 10),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
    },
    {
      title: "Edit",
      key: "edit",
      render: (text, record) => (
        <EditSvg onClick={() => handleViewEdit(record)} />
      ),
    },
    {
      title: "Detail",
      key: "detail",
      render: (text, record) => (
        <EditSvg onClick={() => handleViewDetails(record)} />
      ),
    },
  ];

  return (
    <>
      <div className="tabled">
        <Tables
          columns={columns}
          data={ndcs}
          // onViewDetails={handleViewDetails}
          handleTableChange={handleTableChange}
          total={pagination.total}
          loading={loading}
          current={pagination.current}
          pageSize={pagination.pageSize}
          title={"NDCS"}
          pagination={true}
          action={handleCreateNew}
        />
      </div>
    </>
  );
}

export default Com;
