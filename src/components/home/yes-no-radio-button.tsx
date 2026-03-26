import { ChangeEvent } from "react";

const YesNoRadioButton = ({
  name,
  id,
  onChange,
  label,
  defaultChecked = false,
}: {
  name: string;
  id: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  label: string;
  defaultChecked?: boolean;
}) => {
  return (
    <label
      htmlFor={id}
      className="w-full flex items-center justify-between gap-x-6 px-6 py-3 border border-[#667085] rounded-2xl">
      <p className="flex items-center text-black! text-base gap-x-2 capitalize">
        {label}
      </p>
      <div className="relative">
        <input
          type="radio"
          name={name}
          id={id}
          className="appearance-none w-6 absolute peer"
          onChange={onChange}
          defaultChecked={defaultChecked}
        />
        <div
          className={`w-6 aspect-square border-2 rounded-sm border-black`}></div>
        <div
          className={`w-6 aspect-square border-2 rounded-sm absolute border-primary top-0 opacity-0 peer-checked:opacity-100 flex items-center justify-center`}>
          <img
            src="/src/assets/images/home/checked-icon.svg"
            alt="checked icon"
          />
        </div>
      </div>
    </label>
  );
};

export default YesNoRadioButton;
