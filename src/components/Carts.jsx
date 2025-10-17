import useProductStore from '../Store/store'; 

function Carts({onAdd, goToCard, goToManageProducts}) {
  const { products, setEditingProduct } = useProductStore();

  const handleEdit = (product) => {
    setEditingProduct(product); 
    goToManageProducts(); 
  };

  return (
    <div className="products-grid">
      {products.map((product) => (
        <div key={product.id} className="product-card"> 


          <img src={product.img} alt={product.title} />


          <h3>{product.title}</h3>


          <p className="price">{product.price}DH</p>


          <button className="bott" onClick={()=>onAdd(product)} >add to card</button>
          
        
          <button className="edit-btn" onClick={() => handleEdit(product)}> Edit </button>

          <button onClick={goToCard} className="gotocard">Go To Card</button>
        
          
        </div>
      ))}
    </div>
  );
}

export default Carts;