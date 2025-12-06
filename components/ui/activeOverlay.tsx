const ActiveOverlay = ({
  isActive,
  onClick,
}: {
  isActive: boolean;
  onClick: () => void;
}) => {
  return (
    <>
      {isActive && (
        <div
          onClick={onClick}
          className="w-full h-screen fixed top-0 right-0 z-1"
        ></div>
      )}
    </>
  );
};

export default ActiveOverlay;
