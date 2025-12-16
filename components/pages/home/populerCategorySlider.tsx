import React from "react";

const PopulerCategorySlider = ({
  categoryId,
}: {
  categoryId: string | null;
}) => {
  return (
    <>
      <div className="my-container mx-auto">category id is: {categoryId}</div>
    </>
  );
};

export default PopulerCategorySlider;
