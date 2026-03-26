import { useEffect, useRef, useState } from "react";
import { TAlert } from "../../types/home";
import { formatTimestamp, getAlertsSummary } from "../../utils/home";
import { useNavigate } from "react-router";

const colors = ["#E72121", "#2B9F35", "#FCA21B"];

const Camera = ({
  id,
  name,
  ip,
  fullScreenBtn,
}: {
  id: string;
  name: string;
  ip: string;
  fullScreenBtn: () => void;
}) => {
  const [error, setError] = useState("");
  // const [isLoading, setIsLoading] = useState(true)
  const [detectionResults, setDetectionResults] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState("disconnected");
  const wsRef = useRef(null);
  const [fullScreen, setFullScreen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Component mounted");

    // Initialize WebSocket connection
    const ws = new WebSocket(
      `ws://localhost:8000/api/cameras/cameras/${id}/ws`
    );

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        // Handle heartbeat messages
        if (data.type === "heartbeat") {
          console.log("Heartbeat received:", data.timestamp);
          return;
        }

        setDetectionResults(data);
      } catch (err) {
        console.error("Error parsing WebSocket message:", err);
      }
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
      setError("WebSocket connection error");
      setConnectionStatus("error");
    };

    ws.onclose = () => {
      console.log("WebSocket connection closed");
      setConnectionStatus("disconnected");
    };

    const setupStream = async () => {
      try {
        // First, try to fetch the stream to check if it's accessible
        const response = await fetch(
          `http://localhost:8000/api/cameras/cameras/${id}/video_feed`
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        console.log("Stream is accessible, setting up image element");
      } catch (err) {
        console.error("Error setting up stream:", err);
        setError(`Failed to load stream: ${err}`);
        // setIsLoading(false)
      }
    };

    setupStream(); // Refresh every 100ms

    return () => {
      console.log("Cleaning up connections");
      ws.close();
    };
  }, []);

  const handleFullScreen = () => {
    setFullScreen(!fullScreen);
    fullScreenBtn();
  };

  return (
    <div
      className={`${
        fullScreen ? "w-screen" : "w-full"
      } rounded-2xl overflow-hidden`}
    >
      <div
        className="w-full h-full z-10 p-3 flex flex-col absolute top-0 left-0"
        onClick={() => {
          navigate(`/home/camera/${id}`, { state: { camera: { id, name } } });
        }}
      >
        <div className="w-full flex items-center justify-between">
          <p className="text-white! text-xs leading-1">{name}</p>
          <p className="text-white! text-xs leading-1">
            {formatTimestamp(new Date())}
          </p>
        </div>
        <div className="grow flex flex-col items-end gap-y-2 pt-5">
          {[
            ["noHelmet", detectionResults?.violations?.["Non-Helmet"] || 0],
            ["noVest", detectionResults?.violations?.["no-vest"] || 0],
            ["bareArms", detectionResults?.violations?.["bare-arms"] || 0],
          ].map((alert, index) => (
            <div className="flex items-center gap-x-1 px-3 py-1 bg-white rounded-full">
              <p
                className="text-sm"
                style={{
                  color: colors[index],
                }}
              >
                {alert[1]}
              </p>
              <img
                id={ip}
                src={`/src/assets/images/home/${alert[0]}-icon.svg`}
                alt={`${alert[0]} icon`}
                className="w-4.5 aspect-square"
              />
            </div>
          ))}
        </div>
        <div className="w-fit">
          {detectionResults?.faces &&
            detectionResults?.faces.filter((face) => !face.recognized).length >
              0 && (
              <div className="flex items-center justify-center px-6 py-1 bg-white rounded-full animate-pulse">
                <img
                  src="\src\assets\images\home\alert-icon.png"
                  alt="unautherized person icon"
                  className="w-10 aspect-square"
                />
                <p className="text-xl font-bold px-2 text-red-500!">
                  {
                    detectionResults?.faces.filter((face) => !face.recognized)
                      .length
                  }{" "}
                  <span className="font-light">unautherized persons</span>
                </p>
              </div>
            )}
        </div>
      </div>
      <img
        className="w-full object-contain"
        src={`http://localhost:8000/api/cameras/cameras/${id}/video_feed`}
        alt={name}
      />
      {/* <button className="z-100 fixed bottom-0" onClick={handleFullScreen}>
        full screen
      </button> */}
    </div>
  );
};

export default Camera;
