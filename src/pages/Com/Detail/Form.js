import React, { useEffect, useState } from "react";
import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Input, Button, Upload, Row, Col, Card } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import "./styles.css"; // Create this file for custom styles
import VideoCapture from "../../../components/ndc/recording";
import { MembersApi } from "../../../apis";
import { ROUTES } from "../../../constants/route";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

const validationSchema = Yup.object().shape({
  members: Yup.array().of(
    Yup.object().shape({
      name: Yup.string().required("Name is required"),
      cnic: Yup.string().required("CNIC is required"),
    })
  ),
  buyerWitness: Yup.object().shape({
    name: Yup.string().required("Name is required"),
    cnic: Yup.string().required("CNIC is required"),
    sonOf: Yup.string().required("Son Of is required"),
  }),
  sellerWitness: Yup.object().shape({
    name: Yup.string().required("Name is required"),
    cnic: Yup.string().required("CNIC is required"),
    sonOf: Yup.string().required("Son Of is required"),
  }),
});

// const initialValues = {
//   members: [],
//   buyerWitness: {
//     name: "",
//     cnic: "",
//     address: "",
//     sonOf: "",
//     phoneNo: "",
//     cnicUpload: null,
//     photoUpload: null,
//   },
//   sellerWitness: {
//     name: "",
//     cnic: "",
//     address: "",
//     sonOf: "",
//     phoneNo: "",
//     cnicUpload: null,
//     photoUpload: null,
//   },
// };

const MemberForm = ({ id, ndc }) => {
  const [loading, setLoading] = useState(false);
  const [recordedChunks, setRecordedChunks] = React.useState([]);
  const [photos, setPhotos] = useState([]);
  const history = useHistory();
  const [video, setVideo] = useState();
  const [initialValues, setInitialValues] = useState({
    members: [],
    buyerWitness: {
      name: "",
      cnic: "",
      address: "",
      sonOf: "",
      phoneNo: "",
      cnicUpload: null,
      photoUpload: null,
    },
    sellerWitness: {
      name: "",
      cnic: "",
      address: "",
      sonOf: "",
      phoneNo: "",
      cnicUpload: null,
      photoUpload: null,
    },
  });

  const handleUpload = (file, setFieldValue, fieldName) => {
    setFieldValue(fieldName, file);
    return false; // Prevent automatic upload
  };

  console.log("🚀 ~ MemberForm ~ initialValues:", initialValues);
  useEffect(() => {
    if (ndc.member) {
      setInitialValues(ndc.member);
    }
  }, [ndc]);

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values) => {
        setLoading(true);
        if (ndc.member) {
          MembersApi.updateMembers(values)
            .then((res) => {
              console.log("🚀 ~ .then ~ res:", res);
              setLoading(false);
              history.push(ROUTES.COM.LIST);
            })
            .catch((err) => {
              setLoading(false);
            });
        } else {
          const formData = new FormData();
          Object.keys(values).forEach((key) => {
            if (key === "members") {
              values.members.forEach((member, index) => {
                Object.keys(member).forEach((memberKey) => {
                  formData.append(
                    `members[${index}][${memberKey}]`,
                    member[memberKey]
                  );
                });
              });
            } else if (key === "buyerWitness") {
              Object.keys(values.buyerWitness).forEach((key, index) => {
                formData.append(
                  `buyerWitness[${key}]`,
                  values.buyerWitness[key]
                );
              });
            } else if (key === "sellerWitness") {
              Object.keys(values.sellerWitness).forEach((key, index) => {
                formData.append(
                  `sellerWitness[${key}]`,
                  values.sellerWitness[key]
                );
              });
            }
          });
          photos.forEach((photo, index) => {
            formData.append(`photos[${index}]`, photo);
          });

          formData.append(`videos[0]`, video);
          formData.append("ndc", id);
          MembersApi.createMembers(formData)
            .then((res) => {
              setLoading(false);
              history.push(ROUTES.COM.LIST);
            })
            .catch((err) => {
              setLoading(false);
            });
        }
      }}
    >
      {({ values, setFieldValue }) => (
        <Form className="form-container">
          <FieldArray name="members">
            {({ insert, remove, push }) => (
              <div>
                <Button
                  className="add-new-member"
                  type="dashed"
                  onClick={() =>
                    push({
                      name: "",
                      cnic: "",
                      address: "",
                      sonOf: "",
                      phoneNo: "",
                      cnicUpload: null,
                      photoUpload: null,
                    })
                  }
                >
                  Add New Member
                </Button>
                {values.members.length > 0 &&
                  values.members.map((member, index) => (
                    <Card style={{ marginBottom: "20px" }}>
                      <div key={index} className="member">
                        <Row gutter={16}>
                          <Col span={8}>
                            <div className="form-field">
                              <label>Name</label>
                              <Field
                                name={`members.${index}.name`}
                                as={Input}
                              />
                              <ErrorMessage
                                name={`members.${index}.name`}
                                component="div"
                                className="error"
                              />
                            </div>
                          </Col>
                          <Col span={8}>
                            <div className="form-field">
                              <label>CNIC</label>
                              <Field
                                name={`members.${index}.cnic`}
                                as={Input}
                              />
                              <ErrorMessage
                                name={`members.${index}.cnic`}
                                component="div"
                                className="error"
                              />
                            </div>
                          </Col>
                          <Col span={8}>
                            <div className="form-field">
                              <label>Address</label>
                              <Field
                                name={`members.${index}.address`}
                                as={Input}
                              />
                              <ErrorMessage
                                name={`members.${index}.address`}
                                component="div"
                                className="error"
                              />
                            </div>
                          </Col>
                        </Row>
                        <Row gutter={16}>
                          <Col span={8}>
                            <div className="form-field">
                              <label>Son Of</label>
                              <Field
                                name={`members.${index}.sonOf`}
                                as={Input}
                              />
                              <ErrorMessage
                                name={`members.${index}.sonOf`}
                                component="div"
                                className="error"
                              />
                            </div>
                          </Col>
                          <Col span={8}>
                            <div className="form-field">
                              <label>Phone No</label>
                              <Field
                                name={`members.${index}.phoneNo`}
                                as={Input}
                              />
                              <ErrorMessage
                                name={`members.${index}.phoneNo`}
                                component="div"
                                className="error"
                              />
                            </div>
                          </Col>
                        </Row>
                        <Row gutter={16}>
                          <Col span={8}>
                            <div className="form-field">
                              {ndc.member ? (
                                <img
                                  src={`http://localhost:5000/uploads${member.photoUpload.path}`}
                                  alt="avatar"
                                  style={{ width: "30%" }}
                                />
                              ) : (
                                <>
                                  <label>Photo Upload</label>
                                  <Upload
                                    name={`members.${index}.photoUpload`}
                                    beforeUpload={(file) =>
                                      handleUpload(
                                        file,
                                        setFieldValue,
                                        `members.${index}.photoUpload`
                                      )
                                    }
                                    showUploadList={false}
                                  >
                                    <Button icon={<UploadOutlined />}>
                                      Upload Photo
                                    </Button>
                                  </Upload>
                                  <ErrorMessage
                                    name={`members.${index}.photoUpload`}
                                    component="div"
                                    className="error"
                                  />
                                </>
                              )}
                            </div>
                          </Col>
                          <Col span={8}>
                            <div className="form-field">
                              {ndc.member ? (
                                <img
                                  src={`http://localhost:5000/uploads${member.cnicUpload.path}`}
                                  alt="avatar"
                                  style={{ width: "30%" }}
                                />
                              ) : (
                                <>
                                  <label>CNIC Upload</label>
                                  <Upload
                                    name={`members.${index}.cnicUpload`}
                                    beforeUpload={(file) =>
                                      handleUpload(
                                        file,
                                        setFieldValue,
                                        `members.${index}.cnicUpload`
                                      )
                                    }
                                    showUploadList={false}
                                  >
                                    <Button icon={<UploadOutlined />}>
                                      Upload CNIC
                                    </Button>
                                  </Upload>
                                  <ErrorMessage
                                    name={`members.${index}.cnicUpload`}
                                    component="div"
                                    className="error"
                                  />
                                </>
                              )}
                            </div>
                          </Col>
                          <Col span={8}>
                            <div className="form-field remove-btn">
                              <Button
                                type="danger"
                                onClick={() => remove(index)}
                              >
                                Remove
                              </Button>
                            </div>
                          </Col>
                        </Row>
                      </div>
                    </Card>
                  ))}
              </div>
            )}
          </FieldArray>
          <h2>Buyer Witness</h2>
          <div className="buyer-witness">
            <Row gutter={16}>
              <Col span={8}>
                <div className="form-field">
                  <label>Name</label>
                  <Field name="buyerWitness.name" as={Input} />
                  <ErrorMessage
                    name="buyerWitness.name"
                    component="div"
                    className="error"
                  />
                </div>
              </Col>
              <Col span={8}>
                <div className="form-field">
                  <label>CNIC</label>
                  <Field name="buyerWitness.cnic" as={Input} />
                  <ErrorMessage
                    name="buyerWitness.cnic"
                    component="div"
                    className="error"
                  />
                </div>
              </Col>
              <Col span={8}>
                <div className="form-field">
                  <label>Address</label>
                  <Field name="buyerWitness.address" as={Input} />
                  <ErrorMessage
                    name="buyerWitness.address"
                    component="div"
                    className="error"
                  />
                </div>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={8}>
                <div className="form-field">
                  <label>Son Of</label>
                  <Field name="buyerWitness.sonOf" as={Input} />
                  <ErrorMessage
                    name="buyerWitness.sonOf"
                    component="div"
                    className="error"
                  />
                </div>
              </Col>
              <Col span={8}>
                <div className="form-field">
                  <label>Phone No</label>
                  <Field name="buyerWitness.phoneNo" as={Input} />
                  <ErrorMessage
                    name="buyerWitness.phoneNo"
                    component="div"
                    className="error"
                  />
                </div>
              </Col>
        
            </Row>
            <Row gutter={16}>
            <Col span={8}>
                <div className="form-field">
                  {ndc.member ? (
                    <img
                      src={`http://localhost:5000${ndc.member.buyerWitness.cnicUpload.path}`}
                      alt="avatar"
                      style={{ width: "30%" }}
                    />
                  ) : (
                    <>
                      <label>CNIC Upload</label>
                      <Upload
                        name="buyerWitness.cnicUpload"
                        beforeUpload={(file) =>
                          handleUpload(
                            file,
                            setFieldValue,
                            "buyerWitness.cnicUpload"
                          )
                        }
                        showUploadList={false}
                      >
                        <Button icon={<UploadOutlined />}>Upload CNIC</Button>
                      </Upload>
                      <ErrorMessage
                        name="buyerWitness.cnicUpload"
                        component="div"
                        className="error"
                      />
                    </>
                  )}
                </div>
              </Col>
              <Col span={8}>
                <div className="form-field">
                  {ndc.member ? (
                    <img
                      src={`http://localhost:5000${ndc.member.buyerWitness.photoUpload.path}`}
                      alt="avatar"
                      style={{ width: "30%" }}
                    />
                  ) : (
                    <>
                      <label>Photo Upload</label>
                      <Upload
                        name="buyerWitness.photoUpload"
                        beforeUpload={(file) =>
                          handleUpload(
                            file,
                            setFieldValue,
                            "buyerWitness.photoUpload"
                          )
                        }
                        showUploadList={false}
                      >
                        <Button icon={<UploadOutlined />}>Upload Photo</Button>
                      </Upload>
                      <ErrorMessage
                        name="buyerWitness.photoUpload"
                        component="div"
                        className="error"
                      />
                    </>
                  )}
                </div>
              </Col>
            </Row>
          </div>

          <h2>Seller Witness</h2>
          <div className="seller-witness">
            <Row gutter={16}>
              <Col span={8}>
                <div className="form-field">
                  <label>Name</label>
                  <Field name="sellerWitness.name" as={Input} />
                  <ErrorMessage
                    name="sellerWitness.name"
                    component="div"
                    className="error"
                  />
                </div>
              </Col>
              <Col span={8}>
                <div className="form-field">
                  <label>CNIC</label>
                  <Field name="sellerWitness.cnic" as={Input} />
                  <ErrorMessage
                    name="sellerWitness.cnic"
                    component="div"
                    className="error"
                  />
                </div>
              </Col>
              <Col span={8}>
                <div className="form-field">
                  <label>Address</label>
                  <Field name="sellerWitness.address" as={Input} />
                  <ErrorMessage
                    name="sellerWitness.address"
                    component="div"
                    className="error"
                  />
                </div>
              </Col>
            </Row>
            <Row gutter={16}>
              <Col span={8}>
                <div className="form-field">
                  <label>Son Of</label>
                  <Field name="sellerWitness.sonOf" as={Input} />
                  <ErrorMessage
                    name="sellerWitness.sonOf"
                    component="div"
                    className="error"
                  />
                </div>
              </Col>
              <Col span={8}>
                <div className="form-field">
                  <label>Phone No</label>
                  <Field name="sellerWitness.phoneNo" as={Input} />
                  <ErrorMessage
                    name="sellerWitness.phoneNo"
                    component="div"
                    className="error"
                  />
                </div>
              </Col>
           
            </Row>
            <Row gutter={16}>
            <Col span={8}>
                <div className="form-field">
                  {ndc.member ? (
                    <img
                      src={`http://localhost:5000${ndc.member.sellerWitness.cnicUpload.path}`}
                      alt="avatar"
                      style={{ width: "30%" }}
                    />
                  ) : (
                    <>
                      <label>CNIC Upload</label>
                      <Upload
                        name="sellerWitness.cnicUpload"
                        beforeUpload={(file) =>
                          handleUpload(
                            file,
                            setFieldValue,
                            "sellerWitness.cnicUpload"
                          )
                        }
                        showUploadList={false}
                      >
                        <Button icon={<UploadOutlined />}>Upload CNIC</Button>
                      </Upload>
                      <ErrorMessage
                        name="sellerWitness.cnicUpload"
                        component="div"
                        className="error"
                      />
                    </>
                  )}
                </div>
              </Col>
              <Col span={8}>
                <div className="form-field">
                  {ndc.member ? (
                    <img
                      src={`http://localhost:5000${ndc.member.sellerWitness.photoUpload.path}`}
                      alt="avatar"
                      style={{ width: "30%" }}
                    />
                  ) : (
                    <>
                      <label>Photo Upload</label>
                      <Upload
                        name="sellerWitness.photoUpload"
                        beforeUpload={(file) =>
                          handleUpload(
                            file,
                            setFieldValue,
                            "sellerWitness.photoUpload"
                          )
                        }
                        showUploadList={false}
                      >
                        <Button icon={<UploadOutlined />}>Upload Photo</Button>
                      </Upload>
                      <ErrorMessage
                        name="sellerWitness.photoUpload"
                        component="div"
                        className="error"
                      />
                    </>
                  )}
                </div>
              </Col>
            </Row>
          </div>
          {ndc.member ? (
            <Row>
              <Col span={12}>
                <video
                  src={`http://localhost:5000${ndc.member.video.path}`}
                  width="750"
                  height="500"
                  controls
                />
              </Col>
              <Col span={12}>
                {ndc.member.photos.map((photo, index) => (
                  <img
                    src={`http://localhost:5000${photo.path}`}
                    alt={`Photo ${index + 1}`}
                    width="20%"
                    style={{ marginRight: "12px", marginTop: "12px" }}
                  />
                ))}
              </Col>
            </Row>
          ) : (
            <VideoCapture
              photos={photos}
              setPhotos={setPhotos}
              setRecordedChunks={setRecordedChunks}
              recordedChunks={recordedChunks}
              setVideo={setVideo}
            />
          )}

          <div className="submit-btn">
            <Button
              type="primary"
              htmlType="submit"
              disabled={loading}
              loading={loading}
            >
              {ndc.member ? "Update" : "Submit"}
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default MemberForm;
