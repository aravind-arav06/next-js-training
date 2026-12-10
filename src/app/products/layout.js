import Divider from "../components/Divider";

const ProductLayout = ({ children, recommendations, modal }) => {
  return (
    <div>
      {modal}
      {children}
      <Divider />
      {recommendations}
    </div>
  );
};

export default ProductLayout;
