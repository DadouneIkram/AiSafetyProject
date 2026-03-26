import { Link, useLocation } from "react-router";
import { TCameraStream } from "../../../types/home";
import { ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useAppSelector } from "../../../hooks/store";
import { selectAccessToken } from "../../../features/auth/authSlice";

interface Worker {
  id: number;
  picture?: string;
  fullName: string;
  workarea: string;
  role: string;
  startDate?: string;
  phoneNumber?: string;
  schedule?: string;
  checked?: boolean;
}

const initialTable1Workers: Worker[] = [
  {
    id: 1,
    picture: "/src/assets/images/home/dump-user.png",
    fullName: "Ikram Dadoune",
    workarea: "Zone A",
    role: "Technician",
  },
  {
    id: 2,
    picture: "/src/assets/images/home/dump-user.png",
    fullName: "Ikram Dadoune",
    workarea: "Zone B",
    role: "Supervisor",
  },
  {
    id: 3,
    picture: "/src/assets/images/home/dump-user.png",
    fullName: "Ikram Dadoune",
    workarea: "Zone A",
    role: "Worker",
  },
];

const table2Workers: Worker[] = [
  {
    id: 4,
    fullName: "Alice Brown",
    startDate: "2023-01-15",
    phoneNumber: "123-456-7890",
    workarea: "Zone C",
    role: "Engineer",
    schedule: "9 AM - 5 PM",
    checked: false,
  },
  {
    id: 5,
    fullName: "Bob Wilson",
    startDate: "2023-02-20",
    phoneNumber: "234-567-8901",
    workarea: "Zone A",
    role: "Technician",
    schedule: "8 AM - 4 PM",
    checked: false,
  },
  {
    id: 6,
    fullName: "Carol Davis",
    startDate: "2023-03-10",
    phoneNumber: "345-678-9012",
    workarea: "Zone B",
    role: "Supervisor",
    schedule: "10 AM - 6 PM",
    checked: false,
  },
];

const CameraDetails = () => {
  const location = useLocation();
  const camera = location.state?.camera as TCameraStream | undefined;
  const [activeTab, setActiveTab] = useState<"ppe" | "workers">("ppe");
  const [table1Workers, setTable1Workers] =
    useState<Worker[]>(initialTable1Workers);
  const [table2WorkersState, setTable2WorkersState] =
    useState<Worker[]>(table2Workers);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [isScenePopupOpen, setIsScenePopupOpen] = useState(false);
  const [workers, setWorkers] = useState([]);
  const accessToken = useAppSelector(selectAccessToken);
  const [allWorkers, setAllWorkers] = useState([]);
  const [workersToAdd, setWorkersToAdd] = useState([]);
    const [error, setError] = useState("");
    // const [isLoading, setIsLoading] = useState(true)
  const [detectionResults, setDetectionResults] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState("disconnected");


  useEffect(() => {
    console.log("Component mounted");

    // Initialize WebSocket connection
    const ws = new WebSocket(
      `ws://localhost:8000/api/cameras/cameras/${camera.id}/ws`
    );

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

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

  const fetchWorkers = async () => {
    const workersResponse = await axios.get(
      "http://localhost:8000/api/workers",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );
    if (workersResponse.status === 200) {
      setAllWorkers(workersResponse.data);
    }
    const response = await axios.get(
      `http://localhost:8000/api/cameras/cameras/${camera.id}/workers/`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );
    if (response.status === 200) {
      const workerIDs = response.data;
      const workerRequests = workerIDs.map((id) =>
        axios.get(`http://localhost:8000/api/workers/${id}/`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        })
      );
      const responses = await axios.all(workerRequests);
      const newWorkers = [];
      responses.forEach((workerResponse) => {
        console.log(workerResponse.data);
        if (workerResponse.status === 200) {
          newWorkers.push(workerResponse.data);
        }
      });
      setWorkers(newWorkers);
    }
  };

  useEffect(() => {
    fetchWorkers();
  }, []);

  if (!camera) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <p className="text-[#E72121]">Camera not found.</p>
      </div>
    );
  }

  const noHelmetCount = 0; // camera.alerts.filter(alert => alert.type === "noHelmet").length;
  const noVestCount = 0; // camera.alerts.filter(alert => alert.type === "noVest").length;
  const noGlovesCount = 0; // camera.alerts.filter(alert => alert.type === "bareArms").length;

  const toggleWorkerCheck = (workerId: number) => {
    setTable2WorkersState((prev) =>
      prev.map((worker) =>
        worker.id === workerId
          ? { ...worker, checked: !worker.checked }
          : worker
      )
    );
  };

  const checkAll = () => {
    const allChecked = table2WorkersState.every((worker) => worker.checked);
    setTable2WorkersState((prev) =>
      prev.map((worker) => ({ ...worker, checked: !allChecked }))
    );
  };

  const handleSave = () => {
    // const selectedWorkers = table2WorkersState
    //   .filter((worker) => worker.checked)
    //   .map((worker) => ({
    //     id: worker.id,
    //     picture: worker.picture || "/src/assets/images/home/dump-user.png",
    //     fullName: worker.fullName,
    //     workarea: worker.workarea,
    //     role: worker.role,
    //   }));
    // setTable1Workers((prev) => [...prev, ...selectedWorkers]);
    // setIsPopupOpen(false);
    // setTable2WorkersState((prev) =>
    //   prev.map((worker) => ({ ...worker, checked: false }))
    // );
    workersToAdd.forEach(async (id) => {
      const response = await axios.post(
        `http://localhost:8000/api/cameras/cameras/${camera.id}/workers/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            accept: "application/json",
          },
        }
      );
      if (response.status === 200) {
        setIsPopupOpen(false);
        fetchWorkers();
      }
    });
  };

  const handleCancel = () => {
    setIsPopupOpen(false);
    setTable2WorkersState((prev) =>
      prev.map((worker) => ({ ...worker, checked: false }))
    );
  };

  const filteredWorkers = table2WorkersState.filter((worker) =>
    worker.fullName
      .toLowerCase()
      .replace(" ", "")
      .includes(searchText.toLowerCase().replace(" ", ""))
  );

  const openScenePopup = () => {
    setIsScenePopupOpen(true);
  };

  const closeScenePopup = () => {
    setIsScenePopupOpen(false);
  };

  return (
    <section className="w-full flex flex-col gap-y-6 px-12 py-3">
      <div>
        <Link to="/home" className="flex items-center gap-x-2 mb-4 w-fit">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
          <p>All Cameras</p>
        </Link>

        <div className="px-12 flex justify-between items-center mb-4">
          <div className="w-[45%] relative">
            <img
              src={`http://localhost:8000/api/cameras/cameras/${camera.id}/video_feed`}
              alt={camera.name}
              className="w-full h-auto rounded-xl"
            />
          </div>

          <div className="w-[40%] bg-white shadow-xl rounded-xl flex flex-col gap-y-4 relative pb-24">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">{camera.name}</h2>
              <span className="text-gray-500 text-sm">2 min ago</span>
            </div>
            <div className="flex items-center gap-x-3 text-lg">
              <img
                src="/src/assets/images/home/noHelmet-icon.svg"
                alt="No Helmet"
                className="w-6 h-6"
              />
              <span className="text-[#E72121]">No Helmet</span>
              <span className="ml-auto text-lg font-medium text-[#E72121]">
                {detectionResults?.violations?.["Non-Helmet"] || 0}
              </span>
            </div>
            <div className="flex items-center gap-x-3 text-lg">
              <img
                src="/src/assets/images/home/noVest-icon.svg"
                alt="No Vest"
                className="w-6 h-6"
              />
              <span className="text-[#2B9F35]">No Vest</span>
              <span className="ml-auto text-lg font-medium text-[#2B9F35]">
                {detectionResults?.violations?.["no-vest"] || 0}
              </span>
            </div>
            <div className="flex items-center gap-x-3 text-lg">
              <img
                src="/src/assets/images/home/bareArms-icon.svg"
                alt="No Gloves"
                className="w-6 h-6"
              />
              <span className="text-[#FCA21B]">No Gloves</span>
              <span className="ml-auto text-lg font-medium text-[#FCA21B]">
                {detectionResults?.violations?.["bare-arms"] || 0}
              </span>
            </div>
            <div className="w-fit absolute bottom-0 border border-red-500 rounded-full w-full">
              {detectionResults?.faces &&
                detectionResults?.faces.filter((face) => !face.recognized)
                  .length > 0 && (
                  <div className="flex items-center justify-center px-6 py-1 bg-white rounded-full animate-pulse">
                    <img
                      src="\src\assets\images\home\alert-icon.png"
                      alt="unautherized person icon"
                      className="w-10 aspect-square"
                    />
                    <p className="text-xl font-bold px-2 text-red-500!">
                      {
                        detectionResults?.faces.filter(
                          (face) => !face.recognized
                        ).length
                      }{" "}
                      <span className="font-light text-center">
                        unautherized persons
                      </span>
                    </p>
                  </div>
                )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-8 mx-12">
        <button
          onClick={() => setActiveTab("ppe")}
          className={`text-lg font-semibold ${
            activeTab === "ppe" ? "text-[#1814F3]" : "text-[#718EBF]"
          } hover:underline`}
        >
          PPE Detection
        </button>
        <button
          onClick={() => setActiveTab("workers")}
          className={`text-lg font-semibold ${
            activeTab === "workers" ? "text-[#1814F3]" : "text-[#718EBF]"
          } hover:underline`}
        >
          Add zone worker
        </button>
      </div>

      <hr className="border-t border-gray-300 mx-12" />

      <div className="mx-12">
        {/* {activeTab === "workers" ? ( */}
        <>
          <table className="w-full text-left">
            <thead>
              <tr className="text-[#718EBF]">
                <th className="py-2 px-4 text-sm">del</th>
                <th className="py-2 px-4 text-sm">Picture</th>
                <th className="py-2 px-4 text-sm">Full Name</th>
                <th className="py-2 px-4 text-sm">Workarea</th>
                <th className="py-2 px-4 text-sm">Role</th>
              </tr>
            </thead>
            <tbody>
              {workers.map((worker, index) => (
                <tr key={index} className="border-t border-gray-300">
                  <td className="py-3.5">
                    <div className="relative px-6">
                      <input
                        type="checkbox"
                        name={`checkCamera${worker.fullName}`}
                        id={`checkCamera${worker.fullName}`}
                        className="z-10 opacity-0 w-full absolute peer"
                        onChange={() => {
                          toggleWorkerCheck(worker.id);
                        }}
                        defaultChecked={worker.checked}
                        checked={worker.checked}
                      />
                      <div
                        className={`w-4 aspect-square border-2 rounded-sm border-black`}
                      ></div>
                      <div
                        className={`w-4 aspect-square border-2 rounded-sm absolute border-primary bg-primary top-0 opacity-0 peer-checked:opacity-100 flex items-center justify-center`}
                      >
                        <img
                          src="/src/assets/images/home/white-checked-icon.svg"
                          alt="checked icon"
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-2 px-4">
                    <img
                      src={`http://127.0.0.1:8000/api/workers/image/${worker.id}`}
                      alt={worker.name}
                      className="w-10 h-10 rounded-full"
                    />
                  </td>
                  <td className="py-2 px-4 text-sm">{worker.name}</td>
                  <td className="py-2 px-4 text-sm">{camera.name}</td>
                  <td className="py-2 px-4 text-sm">unknown</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-4 w-full">
            <button
              onClick={() => {
                console.log(workers.filter(worker=> worker))
                // setIsPopupOpen(true)
              }}
              className="w-full flex justify-center items-center gap-x-2 px-4 py-2 bg-[#1E40AF] text-white rounded-full hover:bg-[#697ab0]"
            >
              {workers.filter(worker=> worker.checked).length > 0 ? (
                <>
                  <span className="text-xl">-</span>
                  <span>delete</span>
                </>
              ) : (
                <>
                  <span className="text-xl">+</span>
                  <span>Add Worker</span>
                </>
              )}
            </button>
          </div>
        </>
        {/* ) : ( */}
        {/* <table className="w-full text-left">
            <thead>
              <tr className="text-[#718EBF]">
                <th className="py-2 px-4 text-sm">Type</th>
                <th className="py-2 px-4 text-sm">Date</th>
                <th className="py-2 px-4 text-sm">Zone</th>
                <th className="py-2 px-4 text-sm">Scenes</th>
              </tr>
            </thead>
            <tbody> */}
        {/* {camera.alerts.map((alert, index) => (
                <tr key={index} className="border-t border-gray-300">
                  <td className="py-2 px-4 flex items-center gap-x-2 text-sm">
                    <img
                      src={`/src/assets/images/home/noHelmet-icon.svg`}
                      alt={alert.type}
                      className="w-5 h-5"
                    />
                    <span
                      className={
                        alert.type === "noHelmet"
                          ? "text-[#E72121]"
                          : alert.type === "noVest"
                          ? "text-[#2B9F35]"
                          : "text-[#FCA21B]"
                      }
                    >
                      {alert.type === "noHelmet"
                        ? "No Helmet"
                        : alert.type === "noVest"
                        ? "No Vest"
                        : "No Gloves"}
                    </span>
                  </td>
                  <td className="py-2 px-4 text-sm">
                    {camera.timestamp.toLocaleString("en-US", {
                      day: "numeric",
                      month: "short",
                      hour: "numeric",
                      minute: "numeric",
                      hour12: true,
                    })}
                  </td>
                  <td className="py-2 px-4 text-sm">A</td>
                  <td className="py-2 px-4">
                    <img
                      src={`http://localhost:8000/api/cameras/cameras/${camera.id}/video_feed`}
                      alt="Scene"
                      className="w-12 h-8 rounded cursor-pointer"
                      onClick={openScenePopup}
                    />
                  </td>
                </tr>
              ))} */}
        {/* </tbody>
          </table>
        )} */}
      </div>

      {/* Scene Image Popup */}
      {isScenePopupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Image */}
            <img
              src={camera.video}
              alt="Scene"
              className="w-full h-full object-contain"
            />

            {/* Timestamp Overlay */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-4 py-2 rounded-md">
              <span className="text-sm">
                Captured at:{" "}
                {camera.timestamp.toLocaleString("en-US", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  hour: "numeric",
                  minute: "numeric",
                  second: "numeric",
                  hour12: true,
                })}
              </span>
            </div>

            {/* Close Button */}
            <button
              onClick={closeScenePopup}
              className="absolute h-14 w-14 top-4 right-4 p-2 bg-red-500 text-white rounded-full hover:bg-red-600"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {isPopupOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[80vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">Select Workers</h3>

            <div className="mb-4">
              <input
                type="text"
                placeholder="Search workers..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="text-sm w-full px-4 py-2 bg-[#E6EAF5] border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1814F3]"
              />
            </div>

            <table className="w-full">
              <thead>
                <tr className="w-full border-y border-[#EAECF0] bg-[#FCFCFD]">
                  <td className="py-3.5">
                    <div className="relative px-6">
                      <input
                        type="checkbox"
                        name="checkAll"
                        id="checkAll"
                        className="z-10 w-fit opacity-0 absolute peer"
                        onChange={checkAll}
                        checked={
                          filteredWorkers.length > 0 &&
                          filteredWorkers.every((worker) => worker.checked)
                        }
                      />
                      <div className="w-4 aspect-square border-2 rounded-sm border-black"></div>
                      <div className="w-4 aspect-square border-2 rounded-sm absolute border-[#1814F3] top-0 opacity-0 peer-checked:opacity-100 flex items-center justify-center">
                        <img
                          src="/src/assets/images/home/minus-icon.svg"
                          alt="checked icon"
                        />
                      </div>
                    </div>
                  </td>
                  <th className="text-xs text-[#667085] py-3.5">Picture</th>
                  <th className="text-xs text-[#667085] py-3.5">Full Name</th>
                  <th className="text-xs text-[#667085] py-3.5">
                    Phone Number
                  </th>
                  <th className="text-xs text-[#667085] py-3.5">Work Area</th>
                  <th className="text-xs text-[#667085] py-3.5">Role</th>
                </tr>
              </thead>
              <tbody>
                {filteredWorkers.length ? (
                  allWorkers
                    .filter(
                      (worker) =>
                        !workers.map((worker) => worker.id).includes(worker.id)
                    )
                    .map((worker) => (
                      <tr
                        key={worker.id}
                        className="w-full border-b border-[#EAECF0]"
                      >
                        <td className="py-3.5">
                          <div className="relative px-6">
                            <input
                              type="checkbox"
                              name={`checkCamera${worker.id}`}
                              id={`checkCamera${worker.id}`}
                              className="z-10 opacity-0 w-full absolute peer"
                              onChange={() => {
                                if (workersToAdd.includes(worker.id)) {
                                  setWorkersToAdd(
                                    workersToAdd.filter((w) => w !== worker.id)
                                  );
                                } else {
                                  setWorkersToAdd([...workersToAdd, worker.id]);
                                }
                              }}
                              checked={workersToAdd.includes(worker.id)}
                            />
                            <div className="w-4 aspect-square border-2 rounded-sm border-black"></div>
                            <div className="w-4 aspect-square border-2 rounded-sm absolute border-[#1814F3] bg-[#1814F3] top-0 opacity-0 peer-checked:opacity-100 flex items-center justify-center">
                              <img
                                src="/src/assets/images/home/white-checked-icon.svg"
                                alt="checked icon"
                              />
                            </div>
                          </div>
                        </td>
                        <td className="py-2 px-4 flex items-center justify-center">
                          <img
                            src={`http://127.0.0.1:8000/api/workers/image/${worker.id}`}
                            alt={worker.name}
                            className="w-10 h-10 rounded-full"
                          />
                        </td>
                        <td className="text-sm text-center text-black py-3.5">
                          {worker.name}
                        </td>
                        <td className="text-sm text-center text-[#667085] py-3.5">
                          +213554255139
                        </td>
                        <td className="text-sm text-center text-[#667085] py-3.5">
                          zone X
                        </td>
                        <td className="text-sm text-center text-[#667085] py-3.5">
                          some role
                        </td>
                      </tr>
                    ))
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="text-[#1A2536] text-center py-10"
                    >
                      No workers match your search
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <div className="flex gap-x-4 mt-6">
              <button
                onClick={handleCancel}
                className="w-full text-sm px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="w-full text-sm px-4 py-2 bg-[#1E40AF] text-white rounded-md hover:bg-[#1512cc]"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CameraDetails;
