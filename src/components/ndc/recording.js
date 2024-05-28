import React, { useRef, useState, useEffect } from "react";
import Webcam from "react-webcam";
import { Button, Row, Col } from "antd";

const VideoCapture = () => {
  const webcamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const [capturing, setCapturing] = useState(false);
  const [recordedChunks, setRecordedChunks] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [cameraOn, setCameraOn] = useState(false);
  

  const handleStartCaptureClick = () => {
    setCapturing(true);
    mediaRecorderRef.current = new MediaRecorder(webcamRef.current.stream, {
      mimeType: "video/webm",
    });
    mediaRecorderRef.current.addEventListener(
      "dataavailable",
      handleDataAvailable
    );
    mediaRecorderRef.current.start();
  };

  const handleStopCaptureClick = () => {
    mediaRecorderRef.current.stop();
    setCapturing(false);
  };

  const handleDataAvailable = ({ data }) => {
    if (data.size > 0) {
      setRecordedChunks((prev) => prev.concat(data));
    }
  };

  const handleSaveVideo = () => {
    if (recordedChunks.length) {
      const blob = new Blob(recordedChunks, {
        type: "video/webm",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      document.body.appendChild(a);
      a.style = "display: none";
      a.href = url;
      a.download = "recorded_video.webm";
      a.click();
      window.URL.revokeObjectURL(url);
      setRecordedChunks([]);
    }
  };

  const handleCapturePhoto = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setPhotos((prev) => [...prev, imageSrc]);
  };

  const handleSavePhotos = () => {
    photos.forEach((photo, index) => {
      const a = document.createElement("a");
      a.href = photo;
      a.download = `photo_${index + 1}.png`;
      a.click();
    });
  };

  return (
    <div>
      <Row gutter={16}>
        <Col span={24}>
          <Webcam
            audio={true}
            ref={webcamRef}
            screenshotFormat="image/png"
            width="100%"
          />
        </Col>
      </Row>
      <Row gutter={16} style={{ marginTop: "20px" }}>
        <Col span={8}>
          {capturing ? (
            <Button onClick={handleStopCaptureClick} danger>
              Stop Capture
            </Button>
          ) : (
            <Button onClick={handleStartCaptureClick} type="primary">
              Start Capture
            </Button>
          )}
        </Col>
        <Col span={8}>
          <Button onClick={handleSaveVideo} disabled={!recordedChunks.length}>
            Save Video
          </Button>
        </Col>
        <Col span={8}>
          <Button onClick={handleCapturePhoto} type="primary">
            Capture Photo
          </Button>
        </Col>
      </Row>
      <Row gutter={16} style={{ marginTop: "20px" }}>
        <Col span={24}>
          <Button onClick={handleSavePhotos} disabled={!photos.length}>
            Save Photos
          </Button>
        </Col>
      </Row>
      <Row gutter={16} style={{ marginTop: "20px" }}>
        {photos.map((photo, index) => (
          <Col span={6} key={index}>
            <img src={photo} alt={`Photo ${index + 1}`} width="100%" />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default VideoCapture;
