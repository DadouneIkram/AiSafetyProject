const WhyCard = ({
  icon,
  alt,
  title,
  description,
}: {
  icon: string;
  alt: string;
  title: string;
  description: string;
}) => {
  return (
    <div className="w-full h-full flex flex-col gap-y-3 bg-lightGray rounded-4xl p-6">
      <img src={icon} alt={alt} className="w-12" />
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-lg text-darkBlue">{description}</p>
    </div>
  );
};

export default WhyCard;
