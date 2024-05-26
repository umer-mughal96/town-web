import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Input, Checkbox, Button, Row, Col } from "antd";
import "./style.css"; // Create this file for custom styles
import { NdcApi } from "../../apis";

const validationSchema = Yup.object().shape({
  applicantName: Yup.string().required("Applicant Name is required"),
  phbNo: Yup.string().required("PHB No is required"),
  membershipNo: Yup.string().required("Membership No is required"),
  sonOf: Yup.string().required("Son Of is required"),
  block: Yup.string().required("Block is required"),
  phase: Yup.string().required("Phase is required"),
  area: Yup.string().required("Area is required"),
  appliedBy: Yup.string().required("Applied By is required"),
  phoneNo: Yup.string().required("Phone No is required"),
  remarks: Yup.string().required("Remarks is required"),
  fileCheckList: Yup.object().shape({
    originalFile: Yup.boolean(),
    plot: Yup.boolean(),
    house: Yup.boolean(),
    sellerCnic: Yup.boolean(),
    buyerCnic: Yup.boolean(),
    legalPapers: Yup.boolean(),
    witnessCnic: Yup.boolean(),
    comFee: Yup.boolean(),
    societyFundVoucher: Yup.boolean(),
  }),
});

const initialValues = {
  applicantName: "",
  phbNo: "",
  membershipNo: "",
  sonOf: "",
  block: "",
  phase: "",
  area: "",
  appliedBy: "",
  phoneNo: "",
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
  },
  remarks: "",
};

const NdcForm = ({ land, setLand ,setSearchValue}) => {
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
              setSearchValue("")
            })
            .catch((err) => {
              console.log("🚀 ~ handleSearch ~ err:", err);
              setLoading(false);
            });
        }
      }}
    >
      {({ values, handleChange, handleSubmit }) => (
        <Form onSubmit={handleSubmit} className="form-container">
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
                <label>PHB No</label>
                <Field name="phbNo" as={Input} />
                <ErrorMessage name="phbNo" component="div" className="error" />
              </div>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <div className="form-field">
                <label>Membership No</label>
                <Field name="membershipNo" as={Input} />
                <ErrorMessage
                  name="membershipNo"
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
                <label>Block</label>
                <Field name="block" as={Input} />
                <ErrorMessage name="block" component="div" className="error" />
              </div>
            </Col>
            <Col span={12}>
              <div className="form-field">
                <label>Phase</label>
                <Field name="phase" as={Input} />
                <ErrorMessage name="phase" component="div" className="error" />
              </div>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <div className="form-field">
                <label>Area</label>
                <Field name="area" as={Input} />
                <ErrorMessage name="area" component="div" className="error" />
              </div>
            </Col>
            <Col span={12}>
              <div className="form-field">
                <label>Applied By</label>
                <Field name="appliedBy" as={Input} />
                <ErrorMessage
                  name="appliedBy"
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
                    {key}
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
