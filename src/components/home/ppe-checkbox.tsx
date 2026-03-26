import { ChangeEvent } from "react";

const PPECheckbox = ({
  name,
  onChange,
  checked,
}: {
  name: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  checked: boolean;
}) => {
  return (
    <label
      htmlFor={name}
      className="w-full flex items-center justify-between gap-x-6 px-6 py-3 border border-[#667085] rounded-2xl">
      <div className="flex items-center gap-x-2 capitalize">
        <img
          src={`/src/assets/images/home/${name}-icon.svg`}
          alt={`${name} icon`}
        />
        {name}
      </div>
      <div className="relative">
        <input
          type="checkbox"
          name={name}
          id={name}
          className="appearance-none w-6 absolute peer"
          onChange={onChange}
          checked={checked}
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

export default PPECheckbox;
