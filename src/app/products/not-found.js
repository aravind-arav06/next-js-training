import React from "react";
import Alert from "../components/Alert";

const ProductNotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Alert
        className="p-8"
        variant="warning"
        title="Product Not Found"
        description="The product you requested is not in our store or not found"
      />
    </div>
  );
};

export default ProductNotFound;
