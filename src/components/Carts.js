import products from "./products.json";

function Carts() {
  return (
    <section className="products-grid">
      {products.map((product, index) => (
        <div key={index} className="product-card">
          <img src={product.img} alt={product.title} />
          <h3>{product.title}</h3>
          <p className="price">{product.price}</p>
        </div>
      ))}
    </section>
  );
}

export default Carts;
  