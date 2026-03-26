const ActionButton = ({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-white text-base font-medium p-3 bg-primary rounded-lg hover:opacity-90 duration-75 cursor-pointer">
      {label}
    </button>
  );
};

export default ActionButton;
