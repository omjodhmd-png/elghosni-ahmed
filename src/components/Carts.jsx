import products from "./products.json"

function Carts({onAdd,goToCard}) {
  return (
    <div className="products-grid">
      {products.map((product) => (
        <div key={product.title} className="product-card">


          <img src={product.img}  />


          <h3>{product.title}</h3>


          <p className="price">{product.price}DH</p>


          <button className="bott" onClick={()=>onAdd(product)} >add to card</button>

          <button onClick={goToCard} className="gotocard">Go To Card</button>
        
          
        </div>
      ))}
    </div>
  );
}

export default Carts;



// const addcomende = (e)=>{
//   e.preventDefault;
//   if(!nom || !prenom){
//     alert("3afak 3mr hadchi")
//     return;
//   }
// }
// const {addcomende}=useAhmed()









