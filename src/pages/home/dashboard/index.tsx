import { ChangeEvent, useEffect, useState } from "react";
import Camera from "../../../components/home/camera";
import { TCameraStream } from "../../../types/home";
import Loading from "../../../components/common/loading";
import { useNavigate } from "react-router";
import axios from "axios";
import { useAppSelector } from "../../../hooks/store";
import { selectAccessToken } from "../../../features/auth/authSlice";

const initialCameras: TCameraStream[] = [
  {
    name: "Camera 01",
    ip: "camera-01",
    timestamp: new Date(),
    video: "/src/assets/images/home/camera01.png",
    alerts: [
      {
        type: "noHelmet",
        coordinates: { xmin: 412, ymin: 231, xmax: 500, ymax: 800 },
      },
    ],
  },
  {
    name: "Camera 02",
    ip: "camera-02",
    timestamp: new Date(),
    video: "/src/assets/images/home/camera02.png",
    alerts: [
      {
        type: "noHelmet",
        coordinates: { xmin: 412, ymin: 231, xmax: 500, ymax: 800 },
      },
    ],
  },
  {
    name: "Camera 03",
    ip: "camera-03",
    timestamp: new Date(),
    video: "/src/assets/images/home/camera03.png",
    alerts: [
      {
        type: "noHelmet",
        coordinates: { xmin: 412, ymin: 231, xmax: 500, ymax: 800 },
      },
    ],
  },
  {
    name: "Camera 03",
    ip: "camera-04",
    timestamp: new Date(),
    video: "/src/assets/images/home/camera04.png",
    alerts: [
      {
        type: "noHelmet",
        coordinates: { xmin: 412, ymin: 231, xmax: 500, ymax: 800 },
      },
    ],
  },
  {
    name: "Camera 04",
    ip: "camera-05",
    timestamp: new Date(),
    video: "/src/assets/images/home/camera05.png",
    alerts: [
      {
        type: "noHelmet",
        coordinates: { xmin: 412, ymin: 231, xmax: 500, ymax: 800 },
      },
    ],
  },
  {
    name: "Camera 05",
    ip: "camera-06",
    timestamp: new Date(),
    video: "/src/assets/images/home/camera06.png",
    alerts: [
      {
        type: "noHelmet",
        coordinates: { xmin: 412, ymin: 231, xmax: 500, ymax: 800 },
      },
      {
        type: "noVest",
        coordinates: { xmin: 412, ymin: 231, xmax: 500, ymax: 800 },
      },
      {
        type: "noHelmet",
        coordinates: { xmin: 412, ymin: 231, xmax: 500, ymax: 800 },
      },
    ],
  },
  {
    name: "Camera 06",
    ip: "camera-07",
    timestamp: new Date(),
    video: "/src/assets/images/home/camera07.png",
    alerts: [
      {
        type: "noHelmet",
        coordinates: { xmin: 412, ymin: 231, xmax: 500, ymax: 800 },
      },
      {
        type: "person",
        coordinates: { xmin: 412, ymin: 231, xmax: 500, ymax: 800 },
      },
    ],
  },
  {
    name: "Camera 07",
    ip: "camera-08",
    timestamp: new Date(),
    video: "/src/assets/images/home/camera08.png",
    alerts: [
      {
        type: "noHelmet",
        coordinates: { xmin: 412, ymin: 231, xmax: 500, ymax: 800 },
      },
    ],
  },
  {
    name: "Camera 08",
    ip: "camera-09",
    timestamp: new Date(),
    video: "/src/assets/images/home/camera09.png",
    alerts: [
      {
        type: "noHelmet",
        coordinates: { xmin: 412, ymin: 231, xmax: 500, ymax: 800 },
      },
    ],
  },
];

const Dashboard = () => {
  const [cameras, setCameras] = useState<TCameraStream[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();
  const accessToken = useAppSelector(selectAccessToken)
  const [fullScreen, setFullScreen] = useState(false);

  useEffect(() => {
    const fetchCameras = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get("http://127.0.0.1:8000/api/cameras/cameras", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          }
        });
        if (response.status === 200) {
          console.log(response.data);
          setCameras(response.data);
        }
      } catch {
        console.log("Error fetching cameras data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCameras();
  }, []);

  const updateSearchText = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
  };

  return (
    <section className="w-full flex flex-col gap-y-8 px-20 py-3">
      <div className="w-full flex items-center justify-end">
        <div className="w-2/3 flex items-center gap-x-7 px-4.5 py-3.5 bg-[#E6EAF5] rounded-[10px]">
          <img
            src="/src/assets/images/home/search-icon.svg"
            alt="search icon"
          />
          <input
            type="search"
            value={searchText}
            onChange={updateSearchText}
            name="search-camera"
            className="w-full outline-none text-sm"
            id="search-camera"
            placeholder="Search Camera"
          />
        </div>
      </div>
      {isLoading ? (
        <Loading />
      ) : (
        <div className={`${fullScreen ? "fixed left-0 w-screen" : "w-full"} h-fit grid grid-cols-2 grid-rows-2 gap-4`}>
          {cameras
            .filter((camera) =>
              camera.name
                .toLowerCase()
                .replace(" ", "")
                .includes(searchText.toLowerCase().replace(" ", ""))
            )
            .map((camera) => (
              <div
                key={camera.ip}
                className="cursor-pointer object-cover relative"
              >
                <Camera
                  name={camera.name}
                  id={camera.id}
                  ip={camera.ip}
                  fullScreenBtn={() => {setFullScreen(!fullScreen)}}
                />
              </div>
            ))}
            {Array(4 - cameras.length).fill(0).map(_ => (
              <div className="cursor-pointer object-cover relative bg-gray-200 w-full p-4 flex items-center justify-center rounded-xl text-gray-500 text-sm">no camera was detected</div>
            ))}
        </div>
      )}
    </section>
  );
};

export default Dashboard;
