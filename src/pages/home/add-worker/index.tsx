import { ChangeEvent, useEffect, useState } from "react";
import ActionButton from "../../../components/home/action-button";
import { TWorker } from "../../../types/home";
import Loading from "../../../components/common/loading";
import { useAppSelector } from "../../../hooks/store";
import { selectAccessToken } from "../../../features/auth/authSlice";
import axios from "axios";

const AddWorker = () => {
  const [searchText, setSearchText] = useState("");
  const [addWorker, setAddWorker] = useState(false);
  const [workers, setWorkers] = useState<(TWorker & { checked: boolean })[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  const [workerToAdd, setWorkerToAdd] = useState<Omit<TWorker, "id">>({
    fullName: "",
    startDate: "",
    phoneNumber: "",
    workArea: "",
    role: "",
    schedule: "",
  });
  const [profilePic, setProfilePic] = useState<File | null>(null);
  const accessToken = useAppSelector(selectAccessToken);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.files[0]);
    // if (e.target.files && e.target.files.length > 0) {
    setProfilePic(e.target.files[0]);
    // }
  };

  const phones = [
    "+213554255139",
    "+213554255138",
    "+213554255137",
    "+213661234567",
    "+213662345678",
    "+213663456789",
    "+213664567890",
    "+213665678901",
    "+213666789012",
    "+213667890123",
    "+213668901234",
    "+213669012345",
    "+213770123456",
    "+213771234567",
    "+213772345678",
    "+213773456789",
    "+213774567890",
    "+213775678901",
    "+213776789012",
    "+213777890123",
    "+213778901234",
    "+213779012345",
    "+213550111222",
  ];
  const workAreas = [
    "Construction",
    "Plumbing",
    "Electrical",
    "Painting",
    "Carpentry",
  ];
  const roles = ["Supervisor", "Technician", "Laborer", "Foreman", "Inspector"];
  const schedules = [
    "Full-time",
    "Part-time",
    "Night shift",
    "Rotational",
    "Flexible",
  ];

  const fetchWorkers = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get("http://127.0.0.1:8000/api/workers", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      });
      if (response.status === 200) {
        console.log(response.data);
        setWorkers(response.data);
      }
    } catch {
      console.log("Error fetching workers");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkers();
  }, []);

  const handleAddWorkerFormChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setWorkerToAdd({ ...workerToAdd, [event.target.name]: event.target.value });
  };

  const saveWorker = async () => {
    // TODO: make a request to save the Worker
    const formData = new FormData();

    // if (profilePic) {
    formData.append("image", profilePic, profilePic.name);
    // }
    console.log(JSON.stringify(formData));
    const response = await axios.post(
      `http://127.0.0.1:8000/api/workers?name=${encodeURIComponent(
        workerToAdd.fullName
      )}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
      }
    );

    if (response.status === 200) {
      fetchWorkers();
      setWorkerToAdd({
        fullName: "",
        startDate: "",
        phoneNumber: "",
        workArea: "",
        role: "",
        schedule: "",
      });
    }
    toggleAddWorker();
  };

  const cancelSaveWorker = () => {
    setWorkerToAdd({
      fullName: "",
      startDate: "",
      phoneNumber: "",
      workArea: "",
      role: "",
      schedule: "",
    });
    toggleAddWorker();
  };

  const toggleWorkerCheck = (id: string) => {
    setWorkers(
      workers.map((worker) => {
        return {
          ...worker,
          checked: worker.id == id ? !worker.checked : worker.checked,
        };
      })
    );
  };

  const checkAll = (event: ChangeEvent<HTMLInputElement>) => {
    const checked = event.target.checked;
    setWorkers(workers.map((worker) => ({ ...worker, checked })));
  };

  const deleteCheckedWorkers = async () => {
    // TODO: DELETE SELECTED WORKERS
    workers.map((worker) => {
      if (worker.checked) {
        // delete worker
      }
    });
    fetchWorkers();
  };

  const addWorkersFromFile = async () => {
    // TODO:upload the file and add the workers inside
  };

  const updateSearchText = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchText(event.target.value);
  };

  const toggleAddWorker = () => {
    setAddWorker(!addWorker);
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
            name="search-worker"
            className="w-full outline-none text-sm"
            id="search-worker"
            placeholder="Search Worker"
          />
        </div>
      </div>
      <div className="w-full border border-[#EAECF0] rounded-lg">
        <div className="w-full flex items-center justify-between p-6">
          <p className="text-lg text-black! font-medium ">All Workers</p>
          <div className="flex items-center gap-x-4">
            <button
              type="button"
              onClick={deleteCheckedWorkers}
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
              onClick={addWorkersFromFile}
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
              onClick={toggleAddWorker}
              className="flex gap-x-2 items-center rounded-lg px-4 py-2 bg-primary border border-primary"
            >
              <img
                src="/src/assets/images/home/plus-icon.svg"
                alt="garbage icon"
              />
              <p className="text-white! text-sm font-medium">Add New Worker</p>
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
            <th className="text-xs text-[#667085] py-3.5">Worker Picture</th>
            <th className="text-xs text-[#667085] py-3.5">Full Name</th>
            <th className="text-xs text-[#667085] py-3.5">Phone number</th>
            <th className="text-xs text-[#667085] py-3.5">Work Area</th>
            <th className="text-xs text-[#667085] py-3.5">Role</th>
            <th className="text-xs text-[#667085] py-3.5">Schedule</th>
          </tr>
          {isLoading ? (
            <tr>
              <td colSpan={7}>
                <Loading />
              </td>
            </tr>
          ) : workers.length ? (
            workers
              .filter((worker) =>
                worker.name
                  .toLowerCase()
                  .replace(" ", "")
                  .includes(searchText.toLowerCase().replace(" ", ""))
              )
              .map((worker) => (
                <tr className="w-full border-b border-[#EAECF0]">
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
                  <td className="text-sm text-center text-black py-3.5 flex justify-center items-center">
                    <img
                      className="w-12 h-12 rounded-full dark:border-gray-800"
                      src={`http://127.0.0.1:8000/api/workers/image/${worker.id}`}
                      alt=""
                    />
                  </td>
                  <td className="text-sm text-center text-black py-3.5">
                    {worker.name}
                  </td>
                  
                  <td className="text-sm text-center text-[#667085] py-3.5">
                    {phones.length > 1
                      ? phones[
                          Math.floor(Math.random() * (phones.length - 1)) + 1
                        ]
                      : phones[0]}
                  </td>

                  <td className="text-sm text-center text-[#667085] py-3.5">
                    {worker.workArea ||
                      workAreas[Math.floor(Math.random() * workAreas.length)]}
                  </td>
                  <td className="text-sm text-center text-[#667085] py-3.5">
                    {worker.role ||
                      roles[Math.floor(Math.random() * roles.length)]}
                  </td>
                  <td className="text-sm text-center text-[#667085] py-3.5">
                    {worker.schedule ||
                      schedules[Math.floor(Math.random() * schedules.length)]}
                  </td>
                </tr>
              ))
          ) : (
            <tr>
              <td colSpan={8} className="text-darkBlue text-center py-10">
                no workers were added yet
              </td>
            </tr>
          )}
        </table>
      </div>
      {addWorker && (
        <div className="w-full min-h-svh absolute top-0 left-0 flex items-center justify-center p-10">
          <div
            className="absolute top-0 left-0 w-full h-full bg-white opacity-50 z-0"
            onClick={cancelSaveWorker}
          ></div>
          <div className="w-full max-w-[586px] flex flex-col gap-y-8 py-4 px-6.5 rounded-[18px] bg-white shadow-[3px_4px_4px_0px_rgba(0,0,0,0.25)] z-10">
            <h3 className="text-[28px] font-medium">Add new Worker</h3>
            <label
              htmlFor="addWorker"
              className="w-2/3 flex flex-col items-center justify-center gap-y-3 mx-auto p-4 rounded-md border border-dashed border-[#CACACA]"
            >
              <input
                type="file"
                name="addWorker"
                id="addWorker"
                className="bg-red-500 h-0 opacity-0"
                onChange={handleFileChange}
              />
              <img
                src="/src/assets/images/home/upload-file-icon.svg"
                alt="upload file"
              />
              <div className="w-full flex flex-col items-center justify-center gap-y-1">
                <p className="text-sm">
                  <span className="text-primary font-medium">
                    Click to Upload a profile pic{" "}
                  </span>
                  or drag and drop
                </p>
                <p className="text-sm">(Max. File size: 25 MB)</p>
              </div>
            </label>
            <form className="w-full flex flex-col gap-y-4">
              <div className="w-full flex items-center gap-x-4">
                <div className="w-full flex flex-col gap-y-2">
                  <label
                    htmlFor="fullName"
                    className="text-sm leading-1 text-[#353535]"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    id="fullName"
                    value={workerToAdd.fullName}
                    onChange={handleAddWorkerFormChange}
                    placeholder="workerX"
                    className="w-full text-sm leading-1 text-[#8897AD] px-4 py-3 rounded-xl border border-[#8897AD] outline-none"
                  />
                </div>
                <div className="w-full flex flex-col gap-y-2">
                  <label
                    htmlFor="startDate"
                    className="text-sm leading-1 text-[#353535]"
                  >
                    Start Date
                  </label>
                  <input
                    type="text"
                    name="startDate"
                    id="startDate"
                    value={workerToAdd.startDate}
                    onChange={handleAddWorkerFormChange}
                    placeholder="2024-03-01"
                    className="w-full text-sm leading-1 text-[#8897AD] px-4 py-3 rounded-xl border border-[#8897AD] outline-none"
                  />
                </div>
              </div>
              <div className="w-full flex items-center gap-x-4">
                <div className="w-full flex flex-col gap-y-2">
                  <label
                    htmlFor="phoneNumber"
                    className="text-sm leading-1 text-[#353535]"
                  >
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phoneNumber"
                    id="phoneNumber"
                    value={workerToAdd.phoneNumber}
                    onChange={handleAddWorkerFormChange}
                    placeholder="+213554255139"
                    className="w-full text-sm leading-1 text-[#8897AD] px-4 py-3 rounded-xl border border-[#8897AD] outline-none"
                  />
                </div>
                <div className="w-full flex flex-col gap-y-2">
                  <label
                    htmlFor="workArea"
                    className="text-sm leading-1 text-[#353535]"
                  >
                    Work Area
                  </label>
                  <input
                    type="text"
                    name="workArea"
                    id="workArea"
                    value={workerToAdd.workArea}
                    onChange={handleAddWorkerFormChange}
                    placeholder="Zone A"
                    className="w-full text-sm leading-1 text-[#8897AD] px-4 py-3 rounded-xl border border-[#8897AD] outline-none"
                  />
                </div>
              </div>
              <div className="w-full flex items-center gap-x-4">
                <div className="w-full flex flex-col gap-y-2">
                  <label
                    htmlFor="role"
                    className="text-sm leading-1 text-[#353535]"
                  >
                    Role
                  </label>
                  <input
                    type="text"
                    name="role"
                    id="role"
                    value={workerToAdd.role}
                    onChange={handleAddWorkerFormChange}
                    placeholder="admin"
                    className="w-full text-sm leading-1 text-[#8897AD] px-4 py-3 rounded-xl border border-[#8897AD] outline-none"
                  />
                </div>
                <div className="w-full flex flex-col gap-y-2">
                  <label
                    htmlFor="schedule"
                    className="text-sm leading-1 text-[#353535]"
                  >
                    Schedule
                  </label>
                  <input
                    type="text"
                    name="schedule"
                    id="schedule"
                    value={workerToAdd.schedule}
                    onChange={handleAddWorkerFormChange}
                    placeholder="08:00-16:00"
                    className="w-full text-sm leading-1 text-[#8897AD] px-4 py-3 rounded-xl border border-[#8897AD] outline-none"
                  />
                </div>
              </div>
            </form>
            <div className="w-full flex items-center gap-x-4">
              <button
                type="button"
                onClick={cancelSaveWorker}
                className="w-full text-base font-medium border border-black p-3 bg-white rounded-lg hover:opacity-90 duration-75"
              >
                Cancel
              </button>
              <ActionButton label="save" onClick={saveWorker} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AddWorker;
