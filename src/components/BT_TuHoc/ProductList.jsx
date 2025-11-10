import ProductItem from "./ProductItem";

function ProductList({ products }) {
  return (
    <div>
      <h3>Danh sách sản phẩm:</h3>
      {products.map((p, index) => (
        <ProductItem key={index} product={p} />
      ))}
    </div>
  );
}

export default ProductList;
