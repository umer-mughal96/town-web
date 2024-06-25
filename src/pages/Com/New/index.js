import { Row, Col, Card, Button, Typography } from "antd";
import { Input, Descriptions, Tabs } from "antd";
import FormComponent from "../../../components/ndc/Form";
import { useEffect, useState } from "react";
import { LandApi, NdcApi } from "../../../apis";
import "./styles.css";
import Tables from "../../../components/table";
import { PAGE_LIMIT } from "../../../constants/config";
import {
  useHistory,
  useParams,
} from "react-router-dom/cjs/react-router-dom.min";
import { ROUTES } from "../../../constants/route";
import { ReactComponent as EditSvg } from "../../../assets/images/edit-button-svgrepo-com.svg";
import moment from "moment";
const { Title } = Typography;

function CreateNewNdc() {
  const [land, setLand] = useState("");
  const [ndc, setNdc] = useState("");
  const [loading, setLoading] = useState(false);
  const [memberInfo, setMemberInfo] = useState("");
  const [searchValue, setSearchValue] = useState("");

  const history = useHistory();
  const { id: ndcId } = useParams();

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
  return (
    <>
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
            <Descriptions.Item label="Type">{land.type}</Descriptions.Item>
            <Descriptions.Item label="Dimension">
              {land.dimension}
            </Descriptions.Item>
            <Descriptions.Item label="Plot No">{land.plotNo}</Descriptions.Item>
            <Descriptions.Item label="House No">
              {land.houseNo}
            </Descriptions.Item>
            <Descriptions.Item label="Street">{land.street}</Descriptions.Item>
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
    </>
  );
}

export default CreateNewNdc;
