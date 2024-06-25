import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Input, Checkbox, Button, Row, Col, Radio } from "antd";
import "./style.css"; // Create this file for custom styles
import { NdcApi } from "../../apis";

const validationSchema = Yup.object().shape({
  applicantType: Yup.string().required("Please select Applicant Type"),
  fees: Yup.string().required("Please select Fee Type"),
  cnic: Yup.string().required("Please select Applicant Type"),
  applicantName: Yup.string().required("Applicant Name is required"),
  sonOf: Yup.string().required("Son Of is required"),
  phoneNo: Yup.string().required("Phone No is required"),
  fileCheckList: Yup.object().shape({
    originalFile: Yup.boolean().required("Applicant Name is required"),
    plot: Yup.boolean(),
    house: Yup.boolean(),
    sellerCnic: Yup.boolean().required("Seller cnic is required"),
    buyerCnic: Yup.boolean().required("Buyer cnic is required"),
    legalPapers: Yup.boolean().required("Legal papers is required"),
    witnessCnic: Yup.boolean().required("Witness cnic  is required"),
    comFee: Yup.boolean().required("comFee is required"),
    societyFundVoucher: Yup.boolean().required("Voucher is required"),
    dealerCninc: Yup.boolean(),
    residentialPlot: Yup.boolean(),
    commercialBuilding: Yup.boolean(),
    commercialPlot: Yup.boolean(),
  }),
});

const initialValues = {
  applicantType: "",
  applicantName: "",
  cnic: "",
  sonOf: "",
  phoneNo: "",
  address: "",
  fileCheckList: {
    originalFile: false,
    plot: false,
    house: false,
    sellerCnic: false,
    buyerCnic: false,
    legalPapers: false,
    witnessCnic: false,
    comFee: false,
    societyFundVoucher: false,
    dealerCninc: false,
    residentialPlot: false,
    commercialBuilding: false,
    commercialPlot: false,
  },
  remarks: "",
};

const fileCheckListLabels = {
  originalFile: "Original File",
  plot: "Plot",
  house: "House",
  sellerCnic: "Seller CNIC",
  buyerCnic: "Buyer CNIC",
  legalPapers: "Legal Papers",
  witnessCnic: "Witness CNIC",
  comFee: "COM Fee",
  societyFundVoucher: "Society Fund Voucher",
  dealerCninc: "Dealer Cnin",
  residentialPlot: "Residential Plot",
  commercialBuilding: "Commercial Building",
  commercialPlot: "Commercial Plot",
};

const NdcForm = ({ land, setLand, setSearchValue, memberInfo }) => {
  const [loading, setLoading] = useState(false);
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        setLoading(true);
        if (land && values) {
          values.land = land.id;
          NdcApi.createNdc(values)
            .then((res) => {
              setLoading(false);
              setLand("");
              setSearchValue("");
            })
            .catch((err) => {
              console.log("🚀 ~ handleSearch ~ err:", err);
              setLoading(false);
            });
        }
      }}
    >
      {({ values, handleChange, handleSubmit, setFieldValue }) => (
        <Form onSubmit={handleSubmit} className="form-container">
          <Row gutter={16}>
            <Col span={12}>
              <div className="form-field">
                <label>Applicant Type</label>
                <Radio.Group
                  name="applicantType"
                  onChange={(e) => {
                    setFieldValue("applicantType", e.target.value);
                    if (e.target.value === "self") {
                      setFieldValue("applicantName", memberInfo.name);
                      setFieldValue("cnic", memberInfo.cnic);
                      setFieldValue("phoneNo", memberInfo.mobile);
                      setFieldValue("address", memberInfo.address);
                      setFieldValue("sonOf", memberInfo.sonOf);
                    } else {
                      setFieldValue("applicantName", "");
                      setFieldValue("cnic", "");
                      setFieldValue("address", "");
                      setFieldValue("phoneNo", "");
                      setFieldValue("sonOf", "");
                    }
                  }}
                  value={values.applicantType}
                >
                  <Radio value="self">Self</Radio>
                  <Radio value="dealer">Dealer</Radio>
                </Radio.Group>
                <ErrorMessage
                  name="applicantType"
                  component="div"
                  className="error"
                />
              </div>
            </Col>
            <Col span={12}>
              <div className="form-field">
                <label>Fees</label>
                <Radio.Group
                  name="fees"
                  onChange={(e) => {
                    setFieldValue("fees", e.target.value);
                  }}
                  value={values.fees}
                >
                  <Radio value="urgent">Urgent</Radio>
                  <Radio value="normal">Normal</Radio>
                </Radio.Group>
                <ErrorMessage name="fees" component="div" className="error" />
              </div>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <div className="form-field">
                <label>Applicant Name</label>
                <Field name="applicantName" as={Input} />
                <ErrorMessage
                  name="applicantName"
                  component="div"
                  className="error"
                />
              </div>
            </Col>
            <Col span={12}>
              <div className="form-field">
                <label>Son Of</label>
                <Field name="sonOf" as={Input} />
                <ErrorMessage name="sonOf" component="div" className="error" />
              </div>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <div className="form-field">
                <label>Cnic</label>
                <Field name="cnic" as={Input} />
                <ErrorMessage name="cnic" component="div" className="error" />
              </div>
            </Col>
            <Col span={12}>
              <div className="form-field">
                <label>Address</label>
                <Field name="address" as={Input} />
                <ErrorMessage
                  name="address"
                  component="div"
                  className="error"
                />
              </div>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <div className="form-field">
                <label>Phone No</label>
                <Field name="phoneNo" as={Input} />
                <ErrorMessage
                  name="phoneNo"
                  component="div"
                  className="error"
                />
              </div>
            </Col>
            <Col span={12}>
              <div className="form-field">
                <label>Remarks</label>
                <Field name="remarks" as={Input} />
                <ErrorMessage
                  name="remarks"
                  component="div"
                  className="error"
                />
              </div>
            </Col>
          </Row>
          <div className="form-field">
            {/* <label>File Check List</label> */}
            <Row gutter={16}>
              {Object.keys(values.fileCheckList).map((key) => (
                <Col span={8} key={key} className="checkbox-field">
                  <Checkbox
                    name={`fileCheckList.${key}`}
                    checked={values.fileCheckList[key]}
                    onChange={handleChange}
                  >
                    {fileCheckListLabels[key]}
                  </Checkbox>
                </Col>
              ))}
            </Row>
          </div>
          <div className="ndc-submit-btn">
            <Button
              type="primary"
              htmlType="submit"
              disabled={loading}
              loading={loading}
            >
              Submit
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default NdcForm;
