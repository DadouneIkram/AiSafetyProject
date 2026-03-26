import { ChangeEvent, useEffect, useState } from "react";
import ActionButton from "../../../components/home/action-button";
import PPECheckbox from "../../../components/home/ppe-checkbox";
import YesNoRadioButton from "../../../components/home/yes-no-radio-button";
import Loading from "../../../components/common/loading";

const ppeItems = ["helmet", "gloves", "vest", "shoes"];

const Features = () => {
  const [features, setFeatures] = useState({
    PPEItems: ["nothing"],
    detectionPeriodFrom: "",
    detectionPeriodTo: "",
    detectionDelayFrom: "",
    detectionDelayTo: "",
    enableAlerts: false,
  });
  const [isLoading, setIsLoading] = useState(true);

  const handleCheckPPEItem = (event: ChangeEvent<HTMLInputElement>) => {
    setFeatures((prevFeatures) => {
      const PPEItem = event.target.name;
      if (features.PPEItems.includes(PPEItem)) {
        return {
          ...prevFeatures,
          PPEItems: prevFeatures.PPEItems.filter((item) => item !== PPEItem),
        };
      }
      return { ...prevFeatures, PPEItems: [...prevFeatures.PPEItems, PPEItem] };
    });
  };

  const handleFromToChange = (event: ChangeEvent<HTMLInputElement>) => {
    setFeatures({ ...features, [event.target.name]: event.target.value });
  };

  const handleEnableAlerts = (event: ChangeEvent<HTMLInputElement>) => {
    setFeatures({ ...features, enableAlerts: event.target.id === "yes" });
  };

  const saveFeatures = async () => {
    // TODO: SAVE THE NEW FEATURES
    const success = true;
    if (success) {
      fetchUserFeatures();
    }
  };

  const fetchUserFeatures = async () => {
    // TODO: FETCH THE USER PREFERENCES
    setIsLoading(true);
    setTimeout(() => {
      const success = true;
      if (success) {
        setFeatures({
          PPEItems: ["helmet", "vest"],
          detectionPeriodFrom: "08:00",
          detectionPeriodTo: "18:00",
          detectionDelayFrom: "08:00",
          detectionDelayTo: "10:00",
          enableAlerts: false,
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  useEffect(() => {
    fetchUserFeatures();
  }, []);

  return (
    <section className="w-full min-h-svh py-8 px-18.5 flex flex-col gap-y-4.5">
      {isLoading ? (
        <Loading />
      ) : (
        <>
          <h3 className="text-2xl font-medium">
            Choose which PPE items you want the system to detect
          </h3>
          <form className="w-full flex flex-col gap-y-8 max-w-3xl">
            <div className="grid grid-cols-2 gap-5.25">
              {ppeItems.map((ppeItem) => (
                <PPECheckbox
                  name={ppeItem}
                  onChange={handleCheckPPEItem}
                  checked={features.PPEItems.includes(ppeItem)}
                />
              ))}
            </div>
            <div className="w-full flex flex-col gap-y-11">
              <div className="flex flex-col gap-y-4">
                <h3 className="text-2xl font-medium">
                  Detective Active Period :
                </h3>
                <div className="w-fit flex items-center gap-x-5.25">
                  <div className="flex flex-col gap-y-2.25">
                    <label
                      htmlFor="detectionPeriodFrom"
                      className="text-sm font-medium">
                      From
                    </label>
                    <input
                      type="text"
                      name="detectionPeriodFrom"
                      id="detectionPeriodFrom"
                      value={features.detectionPeriodFrom}
                      onChange={handleFromToChange}
                      className="w-24 border border-[#CACACA] rounded-lg px-4 py-2.5 outline-none text-sm font-medium"
                      placeholder="12:12"
                    />
                  </div>
                  <div className="flex flex-col gap-y-2.25">
                    <label
                      htmlFor="detectionPeriodTo"
                      className="text-sm font-medium">
                      To
                    </label>
                    <input
                      type="text"
                      name="detectionPeriodTo"
                      id="detectionPeriodTo"
                      value={features.detectionPeriodTo}
                      onChange={handleFromToChange}
                      className="w-24 border border-[#CACACA] rounded-lg px-4 py-2.5 outline-none text-sm font-medium"
                      placeholder="12:12"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-y-4">
                <h3 className="text-2xl font-medium">
                  Time Before a Person Is Flagged as 'Missing'
                </h3>
                <div className="w-fit flex items-center gap-x-5.25">
                  <div className="flex flex-col gap-y-2.25">
                    <label
                      htmlFor="detectionDelayFrom"
                      className="text-sm font-medium">
                      From
                    </label>
                    <input
                      type="text"
                      name="detectionDelayFrom"
                      id="detectionDelayFrom"
                      value={features.detectionDelayFrom}
                      onChange={handleFromToChange}
                      className="w-24 border border-[#CACACA] rounded-lg px-4 py-2.5 outline-none text-sm font-medium"
                      placeholder="12:12"
                    />
                  </div>
                  <div className="flex flex-col gap-y-2.25">
                    <label
                      htmlFor="detectionDelayTo"
                      className="text-sm font-medium">
                      To
                    </label>
                    <input
                      type="text"
                      name="detectionDelayTo"
                      id="detectionDelayTo"
                      value={features.detectionDelayTo}
                      onChange={handleFromToChange}
                      className="w-24 border border-[#CACACA] rounded-lg px-4 py-2.5 outline-none text-sm font-medium"
                      placeholder="12:12"
                    />
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-y-4">
                <h3 className="text-2xl font-medium">
                  Enable alerts when a person enters a restricted zone
                </h3>
                <div className="w-fit flex items-center gap-x-5.25">
                  <YesNoRadioButton
                    name="enableAlert"
                    id="yes"
                    label="yes"
                    onChange={handleEnableAlerts}
                    defaultChecked
                  />
                  <YesNoRadioButton
                    name="enableAlert"
                    id="no"
                    label="no"
                    onChange={handleEnableAlerts}
                  />
                </div>
              </div>
            </div>
            <ActionButton label="Save" onClick={saveFeatures} />
          </form>
        </>
      )}
    </section>
  );
};

export default Features;
