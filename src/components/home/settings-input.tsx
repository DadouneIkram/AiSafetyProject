import { ChangeEvent } from "react";

const SettingsInput = ({
  label,
  name,
  value,
  type = "text",
  placeholder = label,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  type?: string;
  placeholder?: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <div className="w-full flex flex-col gap-y-2">
      <label htmlFor="firstName" className="text-base leading-1 text-[#0C1421]">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        className="w-full text-base leading-1 text-[#8897AD] px-3 py-4 rounded-xl border border-[#8897AD] outline-none"
      />
    </div>
  );
};

export default SettingsInput;
