import { ChangeEvent, useEffect, useState } from "react";
import ActionButton from "../../../components/home/action-button";
import { TCamera } from "../../../types/home";
import Loading from "../../../components/common/loading";
import axios from "axios";
import { useAppSelector } from "../../../hooks/store";
import { selectAccessToken } from "../../../features/auth/authSlice";

const AddCamera = () => {
  const [searchText, setSearchText] = useState("");
  const [addCamera, setAddCamera] = useState(false);
  const [cameras, setCameras] = useState<(TCamera & { checked: boolean })[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  const [cameraToAdd, setCameraToAdd] = useState<Omit<TCamera, "id">>({
    name: "",
    type: "",
    username: "",
    password: "",
    url: "",
    resolution: 720,
    rtspUrl: "",
  });
  const accessToken = useAppSelector(selectAccessToken);

  const fetchCameras = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get("http://127.0.0.1:8000/api/cameras/cameras/", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });
      if (response.status === 200) {
        setCameras(response.data);
      }
      setIsLoading(false);
    } catch {
      console.log("something went wrong getting cameras");
    }
  };

  useEffect(() => {
    fetchCameras();
  }, []);

  const handleAddCameraFormChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setCameraToAdd({ ...cameraToAdd, [event.target.name]: event.target.value });
  };

  const saveCamera = async () => {
    // TODO: make a request to save the camera

    const response = await axios.post(
      "http://127.0.0.1:8000/api/cameras/",
      {
        name: cameraToAdd.name,
        ip: cameraToAdd.url,
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      }
    );
    if (response.status === 201) {
      fetchCameras();
      setCameraToAdd({
        name: "",
        type: "",
        username: "",
        password: "",
        url: "",
        resolution: 720,
        rtspUrl: "",
      });
    }
    toggleAddCamera();
  };

  const cancelSaveCamera = () => {
    setCameraToAdd({
      name: "",
      type: "",
      username: "",
      password: "",
      url: "",
      resolution: 720,
      rtspUrl: "",
    });
    toggleAddCamera();
  };

  const toggleCameraCheck = (id: string) => {
    setCameras(
      cameras.map((camera) => {
        return {
          ...camera,
          checked: camera.id == id ? !camera.checked : camera.checked,
        };
      })
    );
  };

  const checkAll = (event: ChangeEvent<HTMLInputElement>) => {
    const checked = event.target.checked;
    setCameras((prevCameras) => {
      return prevCameras.map((camera) => ({ ...camera, checked }));
    });
  };

  const updateSearchText = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
  };

  const toggleAddCamera = () => {
    setAddCamera(!addCamera);
  };

  return (
    <section className="w-full min-h-svh py-12 px-4 flex flex-col gap-y-14 relative">
      <div className="w-full flex items-center justify-end ">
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
      <div className="w-full border border-[#EAECF0] rounded-lg">
        <div className="w-full flex items-center justify-between p-6">
          <p className="text-lg text-black! font-medium ">All Cameras</p>
          <div className="flex items-center gap-x-4">
            <button
              type="button"
              onClick={() => {
                alert("TODO");
              }}
              className="flex gap-x-2 items-center rounded-lg px-4 py-2 border border-transparent"
            >
              <img
                src="/src/assets/images/home/garbage-icon.svg"
                alt="garbage icon"
              />
              <p className="text-[#344054] text-sm font-medium">Delete</p>
            </button>
            <button
              type="button"
              onClick={() => {
                alert("TODO");
              }}
              className="flex gap-x-2 items-center rounded-lg px-4 py-2 border border-primary"
            >
              <img
                src="/src/assets/images/home/csv-icon.svg"
                alt="csv file icon"
              />
              <p className="text-primary text-sm font-medium">Upload</p>
            </button>
            <button
              type="button"
              onClick={toggleAddCamera}
              className="flex gap-x-2 items-center rounded-lg px-4 py-2 bg-primary border border-primary"
            >
              <img
                src="/src/assets/images/home/plus-icon.svg"
                alt="garbage icon"
              />
              <p className="text-white! text-sm font-medium">Add New Camera</p>
            </button>
          </div>
        </div>
        <table className="w-full">
          <tr className="w-full border-y border-[#EAECF0] bg-[#FCFCFD]">
            <td className="py-3.5">
              <div className="relative px-6">
                <input
                  type="checkbox"
                  name="checkAll"
                  id="checkAll"
                  className="z-10 w-fit opacity-0 absolute peer"
                  onChange={checkAll}
                />
                <div
                  className={`w-4 aspect-square border-2 rounded-sm border-black`}
                ></div>
                <div
                  className={`w-4 aspect-square border-2 rounded-sm absolute border-primary top-0 opacity-0 peer-checked:opacity-100 flex items-center justify-center`}
                >
                  <img
                    src="/src/assets/images/home/minus-icon.svg"
                    alt="checked icon"
                  />
                </div>
              </div>
            </td>
            <th className="text-xs text-[#667085] py-3.5">Camera name</th>
            {/* <th className="text-xs text-[#667085] py-3.5">Camera Type</th>
            <th className="text-xs text-[#667085] py-3.5">Username</th>
            <th className="text-xs text-[#667085] py-3.5">Password</th> */}
            <th className="text-xs text-[#667085] py-3.5">Camera URL/IP @</th>
            <th className="text-xs text-[#667085] py-3.5">Workers</th>
            {/* <th className="text-xs text-[#667085] py-3.5">Resolution</th>
            <th className="text-xs text-[#667085] py-3.5">RTSP Stream URL</th> */}
          </tr>
          {isLoading ? (
            <tr>
              <td colSpan={8}>
                <Loading />
              </td>
            </tr>
          ) : cameras.length ? (
            cameras
              .filter((camera) =>
                camera.name
                  .toLowerCase()
                  .replace(" ", "")
                  .includes(searchText.toLowerCase().replace(" ", ""))
              )
              .map((camera) => (
                <tr className="w-full border-b border-[#EAECF0]">
                  <td className="py-3.5">
                    <div className="relative px-6">
                      <input
                        type="checkbox"
                        name={`checkCamera${camera.name}`}
                        id={`checkCamera${camera.name}`}
                        className="z-10 opacity-0 w-full absolute peer"
                        onChange={() => {
                          toggleCameraCheck(camera.id);
                        }}
                        defaultChecked={camera.checked}
                        checked={camera.checked}
                      />
                      <div
                        className={`w-4 aspect-square border-2 rounded-sm border-black`}
                      ></div>
                    </div>
                  </td>
                  <td className="text-sm text-center text-black py-3.5">
                    {camera.name}
                  </td>
                  {/* <td className="text-sm text-center text-[#667085] py-3.5">
                    {camera.type}
                  </td>
                  <td className="text-sm text-center text-[#667085] py-3.5">
                    {camera.username}
                  </td>
                  <td className="text-sm text-center text-[#667085] py-3.5">
                    {camera.password}
                  </td> */}
                  <td className="text-sm text-center text-[#667085] py-3.5">
                    {camera.ip}
                  </td>
                  <td className="text-sm text-center text-[#667085] py-3.5 flex justify-center -space-x-4 rtl:space-x-reverse">
                    <img
                      className="w-10 h-10 border-2 border-white rounded-full dark:border-gray-800"
                      src="/src/assets/images/home/camera01.png"
                      alt=""
                    />
                    <img
                      className="w-10 h-10 border-2 border-white rounded-full dark:border-gray-800"
                      src="/src/assets/images/home/camera01.png"
                      alt=""
                    />
                    <img
                      className="w-10 h-10 border-2 border-white rounded-full dark:border-gray-800"
                      src={`http://127.0.0.1:8000/api/workers/image/${camera.worker_ids[0]}`}
                      alt=""
                    />
                    {cameras.map((cam) => (
                      <a
                        key={cam.id}
                        className="flex items-center justify-center w-10 h-10 text-xs font-medium text-white bg-gray-700 border-2 border-white rounded-full hover:bg-gray-600 dark:border-gray-800"
                        href="#"
                      >
                        + {cam.worker_ids.length}
                      </a>
                    ))}
                  </td>
                  <td
                    className={`text-sm text-center ${
                      camera.resolution >= 1080
                        ? "text-[#037847]"
                        : "text-[#364254]"
                    } py-3.5`}
                  >
                    {/* <div
                      className={`px-1.5 py-0.5 rounded-full w-fit ${
                        camera.resolution >= 1080
                          ? "bg-[#ECFDF3]"
                          : "bg-[#F2F4F7]"
                      }`}
                    >
                      {camera.resolution}p
                    </div> */}
                  </td>
                  {/* <td className="text-sm text-center text-[#667085] py-3.5">
                    {camera.rtspUrl}
                  </td> */}
                </tr>
              ))
          ) : (
            <tr>
              <td colSpan={8} className="text-darkBlue text-center py-10">
                no cameras were added yet
              </td>
            </tr>
          )}
        </table>
      </div>
      {addCamera && (
        <div className="w-full min-h-svh absolute top-0 left-0 flex items-center justify-center p-10">
          <div
            className="absolute top-0 left-0 w-full h-full bg-white opacity-50 z-0"
            onClick={cancelSaveCamera}
          ></div>
          <div className="w-full max-w-[586px] flex flex-col gap-y-8 py-4 px-6.5 rounded-[18px] bg-white shadow-[3px_4px_4px_0px_rgba(0,0,0,0.25)] z-10">
            <h3 className="text-[28px] font-medium">Add new Camera</h3>
            <form className="w-full flex flex-col gap-y-4">
              <div className="w-full flex items-center gap-x-4">
                <div className="w-full flex flex-col gap-y-2">
                  <label
                    htmlFor="name"
                    className="text-sm leading-1 text-[#353535]"
                  >
                    Camera Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={cameraToAdd.name}
                    onChange={handleAddCameraFormChange}
                    placeholder="Camera 01"
                    className="w-full text-sm leading-1 text-[#8897AD] px-4 py-3 rounded-xl border border-[#8897AD] outline-none"
                  />
                </div>
                <div className="w-full flex flex-col gap-y-2">
                  <label
                    htmlFor="type"
                    className="text-sm leading-1 text-[#353535]"
                  >
                    Camera Type
                  </label>
                  <input
                    type="text"
                    name="type"
                    id="type"
                    value={cameraToAdd.type}
                    onChange={handleAddCameraFormChange}
                    placeholder="IP Camera, USB Camera..."
                    className="w-full text-sm leading-1 text-[#8897AD] px-4 py-3 rounded-xl border border-[#8897AD] outline-none"
                  />
                </div>
              </div>
              <div className="w-full flex items-center gap-x-4">
                <div className="w-full flex flex-col gap-y-2">
                  <label
                    htmlFor="username"
                    className="text-sm leading-1 text-[#353535]"
                  >
                    Username
                  </label>
                  <input
                    type="text"
                    name="username"
                    id="username"
                    value={cameraToAdd.username}
                    onChange={handleAddCameraFormChange}
                    placeholder="admin"
                    className="w-full text-sm leading-1 text-[#8897AD] px-4 py-3 rounded-xl border border-[#8897AD] outline-none"
                  />
                </div>
                <div className="w-full flex flex-col gap-y-2">
                  <label
                    htmlFor="password"
                    className="text-sm leading-1 text-[#353535]"
                  >
                    Password
                  </label>
                  <input
                    type="text"
                    name="password"
                    id="password"
                    value={cameraToAdd.password}
                    onChange={handleAddCameraFormChange}
                    placeholder="*********"
                    className="w-full text-sm leading-1 text-[#8897AD] px-4 py-3 rounded-xl border border-[#8897AD] outline-none"
                  />
                </div>
              </div>
              <div className="w-full flex items-center gap-x-4">
                <div className="w-full flex flex-col gap-y-2">
                  <label
                    htmlFor="url"
                    className="text-sm leading-1 text-[#353535]"
                  >
                    Camera URL/IP Address
                  </label>
                  <input
                    type="text"
                    name="url"
                    id="url"
                    value={cameraToAdd.url}
                    onChange={handleAddCameraFormChange}
                    placeholder="HTTP://192.168.1.101"
                    className="w-full text-sm leading-1 text-[#8897AD] px-4 py-3 rounded-xl border border-[#8897AD] outline-none"
                  />
                </div>
                <div className="w-full flex flex-col gap-y-2">
                  <label
                    htmlFor="resolution"
                    className="text-sm leading-1 text-[#353535]"
                  >
                    Resolution
                  </label>
                  <input
                    type="text"
                    name="resolution"
                    id="resolution"
                    value={cameraToAdd.resolution}
                    onChange={handleAddCameraFormChange}
                    placeholder="1080p"
                    className="w-full text-sm leading-1 text-[#8897AD] px-4 py-3 rounded-xl border border-[#8897AD] outline-none"
                  />
                </div>
              </div>
              <div className="w-full flex flex-col gap-y-2">
                <label
                  htmlFor="rtspUrl"
                  className="text-sm leading-1 text-[#353535]"
                >
                  RTSP Stream URL
                </label>
                <textarea
                  name="rtspUrl"
                  id="rtspUrl"
                  value={cameraToAdd.rtspUrl}
                  onChange={handleAddCameraFormChange}
                  placeholder="rtsp://<username>:<password>@<ip_address>:<port>/stream"
                  className="w-full text-sm leading-1 text-[#8897AD] px-4 py-3 rounded-xl border border-[#8897AD] outline-none"
                />
              </div>
            </form>
            <div className="w-full flex items-center gap-x-4">
              <button
                type="button"
                onClick={cancelSaveCamera}
                className="w-full text-base font-medium border border-black p-3 bg-white rounded-lg hover:opacity-90 duration-75"
              >
                Cancel
              </button>
              <ActionButton label="save" onClick={saveCamera} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AddCamera;
