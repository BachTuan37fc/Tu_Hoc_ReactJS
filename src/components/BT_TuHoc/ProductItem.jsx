function ProductItem({ product }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "5px" }}>
      <h4>{product.name}</h4>
      <p>Giá: {product.price} VND</p>
    </div>
  );
}

export default ProductItem;
