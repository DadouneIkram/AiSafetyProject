const FeatureCard = ({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: string;
}) => {
  return (
    <div className="w-full bg-white flex flex-col items-center justify-center gap-y-6 px-12 py-6 rounded-4xl">
      <div className="flex flex-col gap-y-3">
        <h3 className="text-2xl font-medium">{title}</h3>
        <p className="text-darkBlue">{description}</p>
      </div>
      <div className="w-full flex items-end justify-end">
        <img className="w-2/3" src={icon} alt="laptop" />
      </div>
    </div>
  );
};

export default FeatureCard;
