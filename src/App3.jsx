import ProductList from "./components/ProductList";

function App() {
  const products = [
    { name: "Laptop", price: 20000000 },
    { name: "Chuột", price: 300000 },
    { name: "Bàn phím", price: 700000 },
  ];

  return (
    <div>
      <h1>Danh sách Component + Props</h1>
      <ProductList products={products} />
    </div>
  );
}

export default App;
