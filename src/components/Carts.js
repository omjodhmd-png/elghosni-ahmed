import products from "./products.json"

function Carts() {
    return(
      <section>
       {products.map((car)=>{
        <img>{car.img}</img>;
        <p>{car.title}</p>;
        <p>{car.price}</p>
       })}
      </section>
      
    )
    }
  
  export default Carts;
  