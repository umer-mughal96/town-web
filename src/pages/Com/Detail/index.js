import { Row, Col, Card, Button, Typography } from "antd";
import { Input, Descriptions, Tabs } from "antd";
import FormComponent from "../../../components/ndc/Form";
import { useEffect, useState } from "react";
import { LandApi, NdcApi } from "../../../apis";
import "./styles.css";
import Tables from "../../../components/table";
import { PAGE_LIMIT } from "../../../constants/config";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import { ROUTES } from "../../../constants/route";

const { Title } = Typography;
const TabPane = Tabs.TabPane;

function ComDetail() {
  const [searchValue, setSearchValue] = useState("");
  const [land, setLand] = useState("");
  const [ndcs, setNdcs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageNumber, setPageNumber] = useState(1);
  const [total, setTotalPage] = useState(0);
  const history = useHistory();

  const [params, setParams] = useState({
    query: {},
    options: {
      limit: PAGE_LIMIT,
      skip: 0,
      // sort: {
      //   [orderBy]: order,
      // },
    },
  });

  const handleSearch = () => {
    if (searchValue) {
      setLoading(true);
      LandApi.getLandByRegisNo(searchValue)
        .then((res) => {
          setLand(res.land);
          setLoading(false);
        })
        .catch((err) => {
          console.log("🚀 ~ handleSearch ~ err:", err);
          setLoading(false);
          setLand("");
        });
    }
  };

  const handleTableChange = (pagination) => {
    setPageNumber(pagination.current);
    setParams({
      ...params,
      options: {
        ...params.options,
        skip: (pagination.current - 1) * PAGE_LIMIT,
      },
    });
  };

  const handleViewDetails = (record) => {
    history.push(ROUTES.COM.DETAIL.replace(":id", record.land.id));
  };

  const fetchNdcs = () => {
    const optionsString = encodeURIComponent(JSON.stringify(params.options));
    const queryString = encodeURIComponent(JSON.stringify(params.query));
    const finalQueryString = `options=${optionsString}&query=${queryString}`;
    NdcApi.getAllNdcs(finalQueryString)
      .then((res) => {
        setNdcs(res.ndcs);
        setTotalPage(res.pagination.total);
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
      title: "Status",
      dataIndex: "status",
      key: "status",
    },
    {
      title: "Applicant Name",
      dataIndex: "applicantName",
      key: "applicantName",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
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
            {land && (
              <Card className="api-data-card">
                <Descriptions title="Details" bordered>
                  <Descriptions.Item label="Registration No">
                    {land.registrationNo}
                  </Descriptions.Item>
                  <Descriptions.Item label="Dimension">
                    {land.dimension}
                  </Descriptions.Item>
                  <Descriptions.Item label="Block Name">
                    {land.blockName}
                  </Descriptions.Item>
                </Descriptions>
              </Card>
            )}
            {land && (
              <FormComponent
                land={land}
                setLand={setLand}
                setSearchValue={setSearchValue}
              />
            )}
          </TabPane>
          <TabPane tab="COM" key="2">
            <Title level={2}>NDCS</Title>
            <Tables
              columns={columns}
              data={ndcs}
              onViewDetails={handleViewDetails}
              handleTableChange={handleTableChange}
              total={total}
              loading={loading}
              current={pageNumber}
            />
          </TabPane>
        </Tabs>
      </div>
    </>
  );
}

export default ComDetail;
