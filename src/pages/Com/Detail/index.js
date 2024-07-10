import { Button, Card, Descriptions, Typography } from "antd";
import { useEffect, useState } from "react";
import { LandApi, NdcApi } from "../../../apis";
import "./styles.css";
import {
  useHistory,
  useParams,
} from "react-router-dom/cjs/react-router-dom.min";
import { ROUTES } from "../../../constants/route";
import Tables from "../../../components/table";
import MemberForm from "./Form";
import { getAccount } from "../../../store/selectors/auth.selector";
import { useSelector } from "react-redux";

function ComDetail() {
  const [land, setLand] = useState("");
  const [ndc, setNdc] = useState("");
  const [loading, setLoading] = useState(false);
  const [memberInfo, setMemberInfo] = useState("");
  const user = useSelector((state) => state.authReducer.user);
  const history = useHistory();
  const { id: ndcId } = useParams();

  const handleAction = (status) => {
    NdcApi.updateNdc(ndc.id, { status })
      .then((res) => {
        history.push(ROUTES.COM.LIST);
      })
      .catch((err) => {
        console.log("🚀 ~ handleVerify ~ err:", err);
      });
  };

  const fetchNdcDetail = () => {
    setLoading(true);
    NdcApi.getNdcById(ndcId)
      .then((res) => {
        setLand(res.ndc.land);
        setNdc(res.ndc);
        const currentOwner = res.ndc.land.histories.find(
          (history) => history.currentOwner == true
        );
        setMemberInfo(currentOwner);
        setLoading(false);
      })
      .catch((err) => {
        console.log("🚀 ~ .then ~ err:", err);
        setLoading(false);
        setLand("");
      });
  };

  useEffect(() => {
    if (ndcId) {
      fetchNdcDetail();
    }
  }, [ndcId]);

  const bookingColumns = [
    {
      title: "Due Date",
      dataIndex: "dueDate",
      key: "dueDate",
      // render: (item) => item?.registrationNo || "",
    },
    {
      title: "Due Amount",
      dataIndex: "dueAmount",
      key: "dueAmount",
    },
    {
      title: "Rebat Amount",
      dataIndex: "rebatAmount",
      key: "rebatAmount",
    },
    {
      title: "Receive Amount",
      dataIndex: "receiveAmount",
      key: "receiveAmount",
    },
    {
      title: "Os Amount",
      dataIndex: "osAmount",
      key: "osAmount",
    },
    {
      title: "Receipt No",
      dataIndex: "receiptNo",
      key: "receiptNo",
    },
    {
      title: "Receipt Amount",
      dataIndex: "receiptAmount",
      key: "receiptAmount",
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Adjustment Amount",
      dataIndex: "adjustmentAmount",
      key: "adjustmentAmount",
    },
  ];
  const installmentColumns = [
    {
      title: "Inst#",
      dataIndex: "installmentNo",
      key: "installmentNo",
      // render: (item) => item?.registrationNo || "",
    },
    {
      title: "Due Date",
      dataIndex: "dueDate",
      key: "dueDate",
      // render: (item) => item?.registrationNo || "",
    },
    {
      title: "Due Amount",
      dataIndex: "dueAmount",
      key: "dueAmount",
    },
    {
      title: "Rebat Amount",
      dataIndex: "rebatAmount",
      key: "rebatAmount",
    },
    {
      title: "Receive Amount",
      dataIndex: "receiveAmount",
      key: "receiveAmount",
    },
    {
      title: "Os Amount",
      dataIndex: "osAmount",
      key: "osAmount",
    },
    {
      title: "Receipt No",
      dataIndex: "receiptNo",
      key: "receiptNo",
    },
    {
      title: "Receipt Amount",
      dataIndex: "receiptAmount",
      key: "receiptAmount",
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Adjustment Amount",
      dataIndex: "adjustmentAmount",
      key: "adjustmentAmount",
    },
  ];

  const historyColumns = [
    {
      title: "Cnic",
      dataIndex: "cnic",
      key: "cnic",
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Father/Husband Name",
      dataIndex: "fatherHusbandName",
      key: "fatherHusbandName",
    },
    {
      title: "Transfer Date",
      dataIndex: "transferDate",
      key: "transferDate",
    },
  ];

  const alertColumns = [
    {
      title: "Narration",
      dataIndex: "narration",
      key: "narration",
    },
    {
      title: "Post By",
      dataIndex: "postBy",
      key: "postBy",
    },
    {
      title: "Posting Date",
      dataIndex: "postingDate",
      key: "postingDate",
    },
  ];

  return (
    <>
      <div className="tabled">
        {ndc && memberInfo && (
          <Card className="api-data-card">
            <Descriptions title="Ndc Information" bordered>
              <Descriptions.Item label="Applicant Type">
                {ndc.applicantType}
              </Descriptions.Item>
              <Descriptions.Item label="Name">
                {ndc.applicantName}
              </Descriptions.Item>
              <Descriptions.Item label="Cnic">{ndc.cnic}</Descriptions.Item>
              <Descriptions.Item label="SonOf">{ndc.sonOf}</Descriptions.Item>
              <Descriptions.Item label="Address">
                {ndc.address}
              </Descriptions.Item>
              <Descriptions.Item label="Mobile">
                {ndc.phoneNo}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        )}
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
          <Card className="api-data-card">
            <Descriptions title="Payment Details" bordered>
              <Descriptions.Item label="Net Price">
                {land.netPrice}
              </Descriptions.Item>
              <Descriptions.Item label="Total Received">
                {land.totalReceived} {"%"}
              </Descriptions.Item>
              <Descriptions.Item label="Receive Amount">
                {land.receiveAmount}
              </Descriptions.Item>
              <Descriptions.Item label="Hold Amount">
                {land.holdAmount}
              </Descriptions.Item>
              <Descriptions.Item label="Outstanding Amount">
                {land.outstandingAmount}
              </Descriptions.Item>
              <Descriptions.Item label="Over Due Amount">
                {land.overDueAmount}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        )}
        {land.bookings?.length > 0 && (
          <Tables
            columns={bookingColumns}
            data={land.bookings}
            loading={loading}
            title={"Bookings"}
            pagination={false}
          />
        )}
        {land.installments?.length > 0 && (
          <Tables
            columns={installmentColumns}
            data={land.installments}
            loading={loading}
            title={"Installments"}
            pagination={false}
          />
        )}
        {land?.subTotal && (
          <Card className="api-data-card">
            <Descriptions title="Sub Total" bordered>
              <Descriptions.Item label="Due Amount">
                {land.subTotal.dueAmount}
              </Descriptions.Item>
              <Descriptions.Item label="Receieve Amount">
                {land.subTotal.receieveAmount}
              </Descriptions.Item>
              <Descriptions.Item label="Adjustment Amount">
                {land.subTotal.adjustmentAmount}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        )}
        {land?.grandTotal && (
          <Card className="api-data-card">
            <Descriptions title="Grand Total" bordered>
              <Descriptions.Item label="Due Amount">
                {land.grandTotal.dueAmount}
              </Descriptions.Item>
              <Descriptions.Item label="Receieve Amount">
                {land.grandTotal.receieveAmount}
              </Descriptions.Item>
              <Descriptions.Item label="Adjustment Amount">
                {land.grandTotal.adjustmentAmount}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        )}
        {land.histories?.length > 0 && (
          <Tables
            columns={historyColumns}
            data={land.histories.filter(
              (history) => history.currentOwner != true
            )}
            loading={loading}
            title={"History"}
            pagination={false}
          />
        )}

        {land.alerts?.length > 0 && (
          <Tables
            columns={alertColumns}
            data={land.alerts}
            loading={loading}
            title={"Alerts"}
            pagination={false}
          />
        )}
        {ndc?.member?.members?.map((member, index) => {
          return (
            <Card className="api-data-card">
              <Descriptions title={`Member ${index + 1}`} bordered>
                <Descriptions.Item label="Name">
                  {member.netPrice}
                </Descriptions.Item>
                <Descriptions.Item label="Son Of">
                  {member.sonOf}
                </Descriptions.Item>
                <Descriptions.Item label="Cnic">
                  {member.cnic}
                </Descriptions.Item>
                <Descriptions.Item label="Address">
                  {member.address}
                </Descriptions.Item>
                <Descriptions.Item label="Phone No">
                  {member.phoneNo}
                </Descriptions.Item>
              </Descriptions>
              <img
                src={`http://localhost:5000/uploads${member.cnicUpload.path}`}
                alt="avatar"
                style={{ width: "10%", marginRight: "10px" }}
              />
              <img
                src={`http://localhost:5000/uploads${member.photoUpload.path}`}
                alt="avatar"
                style={{ width: "10%" }}
              />
            </Card>
          );
        })}

        {ndc?.member?.buyerWitness && (
          <Card className="api-data-card">
            <Descriptions title="Buyer Witness" bordered>
              <Descriptions.Item label="Name">
                {ndc?.member?.buyerWitness.name}
              </Descriptions.Item>
              <Descriptions.Item label="Son Of">
                {ndc?.member?.buyerWitness.sonOf}
              </Descriptions.Item>
              <Descriptions.Item label="Cnic">
                {ndc?.member?.buyerWitness.cnic}
              </Descriptions.Item>
              <Descriptions.Item label="Address">
                {ndc?.member?.buyerWitness.address}
              </Descriptions.Item>
              <Descriptions.Item label="Phone No">
                {ndc?.member?.buyerWitness.phoneNo}
              </Descriptions.Item>
            </Descriptions>
            <img
              src={`http://localhost:5000${ndc?.member?.buyerWitness.cnicUpload.path}`}
              alt="avatar"
              style={{ width: "10%", marginRight: "10px" }}
            />
            <img
              src={`http://localhost:5000${ndc?.member?.buyerWitness.photoUpload.path}`}
              alt="avatar"
              style={{ width: "10%" }}
            />
          </Card>
        )}

        {ndc?.member?.sellerWitness && (
          <Card className="api-data-card">
            <Descriptions title="Seller Witness" bordered>
              <Descriptions.Item label="Name">
                {ndc?.member?.sellerWitness.name}
              </Descriptions.Item>
              <Descriptions.Item label="Son Of">
                {ndc?.member?.sellerWitness.sonOf}
              </Descriptions.Item>
              <Descriptions.Item label="Cnic">
                {ndc?.member?.sellerWitness.cnic}
              </Descriptions.Item>
              <Descriptions.Item label="Address">
                {ndc?.member?.sellerWitness.address}
              </Descriptions.Item>
              <Descriptions.Item label="Phone No">
                {ndc?.member?.sellerWitness.phoneNo}
              </Descriptions.Item>
            </Descriptions>
            <img
              src={`http://localhost:5000${ndc?.member?.sellerWitness.cnicUpload.path}`}
              alt="avatar"
              style={{ width: "10%", marginRight: "10px" }}
            />
            <img
              src={`http://localhost:5000${ndc?.member?.sellerWitness.photoUpload.path}`}
              alt="avatar"
              style={{ width: "10%" }}
            />
          </Card>
        )}
        <div style={{ display: "flex" }}>
          {ndc?.member && (
            <video
              src={`http://localhost:5000${ndc?.member?.video.path}`}
              width="750"
              height="500"
              controls
            />
          )}
          {ndc?.member?.photos.map((photo, index) => (
            <img
              src={`http://localhost:5000${photo.path}`}
              alt={`Photo ${index + 1}`}
              width="10%"
              height="10%"
              style={{ marginRight: "12px", marginTop: "12px" }}
            />
          ))}
        </div>
        <div className="btns-actions">
          {ndc.status == "processing" && user.role == "gm" && (
            <Button
              onClick={() => handleAction("verified")}
              style={{ marginRight: "10px" }}
              type="primary"
            >
              Verify
            </Button>
          )}
          {ndc.status == "verified" && user.role == "admin" && (
            <Button onClick={() => handleAction("approved")} type="primary">
              Approve
            </Button>
          )}
        </div>
      </div>
    </>
  );
}

export default ComDetail;
