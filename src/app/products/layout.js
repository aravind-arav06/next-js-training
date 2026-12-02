import React from "react";
import Divider from "../components/Divider";

const ProductLayout = ({ children, recommendations }) => {
  return (
    <div>
      {children}
      <Divider />
      {recommendations}
    </div>
  );
};

export default ProductLayout;
