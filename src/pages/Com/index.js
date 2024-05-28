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

  const handleViewDetails = (record) => {
    history.push(ROUTES.COM.DETAIL.replace(":id", record.id));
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
      title: "Status",
      dataIndex: "status",
      key: "status",
    },
    {
      title: "Details",
      key: "details",
      render: (text, record) => (
        <EditSvg onClick={() => handleViewDetails(record)} />
      ),
    },
  ];

  return (
    <>
      <div className="tabled">
        <Tabs defaultActiveKey="1" className="custom-tabs">
          <TabPane tab="NDC" key="1">
            <Title level={2}>Create New NDC</Title>
            <div className="search-box">
              <Row gutter={16}>
                <Col span={12}>
                  <Input
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder="Enter membership no"
                  />
                </Col>
                <Col span={12}>
                  <Button
                    type="primary"
                    onClick={handleSearch}
                    disabled={loading}
                    loading={loading}
                  >
                    Search
                  </Button>
                </Col>
              </Row>
            </div>
            <Row gutter={16}>
              <Col span={12}>
                <div className="form-field">
                  {/* <Field name="applicantName" as={Input} /> */}
                  {/* <ErrorMessage
                  name="applicantName"
                  component="div"
                  className="error"
                /> */}
                </div>
              </Col>
            </Row>
            {land && memberInfo && (
              <Card className="api-data-card">
                <Descriptions title="Member Information" bordered>
                  <Descriptions.Item label="Registration No">
                    {land.registrationNo}
                  </Descriptions.Item>
                  <Descriptions.Item label="Cnic">
                    {memberInfo.cnic}
                  </Descriptions.Item>
                  <Descriptions.Item label="Member Name">
                    {memberInfo.name}
                  </Descriptions.Item>
                  <Descriptions.Item label="SonOf">
                    {memberInfo.sonOf}
                  </Descriptions.Item>
                  <Descriptions.Item label="Address">
                    {memberInfo.address}
                  </Descriptions.Item>
                  <Descriptions.Item label="Mobile">
                    {memberInfo.mobile}
                  </Descriptions.Item>
                </Descriptions>
              </Card>
            )}
            {land && (
              <Card className="api-data-card">
                <Descriptions title="Plot Information" bordered>
                  <Descriptions.Item label="Block Name">
                    {land.blockName}
                  </Descriptions.Item>
                  <Descriptions.Item label="Type">
                    {land.type}
                  </Descriptions.Item>
                  <Descriptions.Item label="Dimension">
                    {land.dimension}
                  </Descriptions.Item>
                  <Descriptions.Item label="Plot No">
                    {land.plotNo}
                  </Descriptions.Item>
                  <Descriptions.Item label="House No">
                    {land.houseNo}
                  </Descriptions.Item>
                  <Descriptions.Item label="Street">
                    {land.street}
                  </Descriptions.Item>
                  <Descriptions.Item label="Category & Size">
                    {land.categoryAndSize}
                  </Descriptions.Item>
                  <Descriptions.Item label="Payment Code">
                    {land.paymentCode}
                  </Descriptions.Item>
                  <Descriptions.Item label="Booking Date">
                    {land.bookingDate}
                  </Descriptions.Item>
                </Descriptions>
              </Card>
            )}
            {land && (
              <FormComponent
                land={land}
                setLand={setLand}
                setSearchValue={setSearchValue}
                memberInfo={memberInfo}
              />
            )}
          </TabPane>
          <TabPane tab="COM" key="2">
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
            />
          </TabPane>
        </Tabs>
      </div>
    </>
  );
}

export default Com;
