import React, { useRef, useState, useEffect, useCallback } from "react";
import Webcam from "react-webcam";
import { Button, Row, Col } from "antd";
import "./style.css"

const VideoCapture = ({
  photos,
  recordedChunks,
  setRecordedChunks,
  setPhotos,
  setVideo,
}) => {
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const webcamRef = useRef(null);
  const mediaRecorderRef = useRef(null);

  const handleOpenCamera = () => {
    setIsCameraOpen(true);
  };

  const handleCloseCamera = () => {
    setIsCameraOpen(false);
  };

  const handleStartRecording = useCallback(() => {
    setIsRecording(true);
    const stream = webcamRef.current.stream;
    const options = { mimeType: "video/webm; codecs=vp9" };
    mediaRecorderRef.current = new MediaRecorder(stream, options);

    mediaRecorderRef.current.ondataavailable = handleDataAvailable;
    mediaRecorderRef.current.start();
  }, [webcamRef, mediaRecorderRef]);

  const handleDataAvailable = useCallback(
    ({ data }) => {
      if (data.size > 0) {
        setRecordedChunks((prev) => prev.concat(data));
      }
    },
    [setRecordedChunks]
  );

  const handleStopRecording = useCallback(() => {
    mediaRecorderRef.current.stop();
    setIsRecording(false);
  }, [mediaRecorderRef]);

  const handleSaveRecording = useCallback(() => {
    if (recordedChunks.length) {
      const blob = new Blob(recordedChunks, {
        type: "video/webm",
      });
      const file = new File([blob], "recorded-video.webm", {
        type: "video/webm",
      });
      setVideo(file);
      // You can process the file here (e.g., upload it to a server)
    }
  }, [recordedChunks]);
  const handleCapturePhoto = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    fetch(imageSrc)
      .then((res) => res.blob())
      .then((blob) => {
        const file = new File([blob], Date.now() + ".png", {
          type: "image/png",
        });
        setPhotos((prev) => [...prev, file]);
      });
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
      <div>
        {!isCameraOpen ? (
          <Button onClick={handleOpenCamera}>Open Camera</Button>
        ) : (
          <Row style={{ marginTop: "20px" }}>
            <Col span={12}>
              <Webcam audio={false} ref={webcamRef} />
              <div>
                {!isRecording ? (
                  <Button className="camera-btn" onClick={handleStartRecording}>
                    Start Recording
                  </Button>
                ) : (
                  <Button className="camera-btn" onClick={handleStopRecording}>Stop Recording</Button>
                )}
                <Button className="camera-btn" onClick={handleSaveRecording} disabled={isRecording}>
                  Save Recording
                </Button>
                <Button className="camera-btn" onClick={handleCloseCamera}>Close Camera</Button>
                <Button className="camera-btn" onClick={handleCapturePhoto} type="primary">
                  Capture Photo
                </Button>
              </div>
            </Col>
            <Col span={12}>
              {photos.map((photo, index) => (
                <img
                  src={URL.createObjectURL(photo)}
                  alt={`Photo ${index + 1}`}
                  width="20%"
                  style={{marginRight: "12px",marginTop: "12px"}}
                />
              ))}
            </Col>
          </Row>
        )}
      </div>
    </div>
  );
};

export default React.memo(VideoCapture);
