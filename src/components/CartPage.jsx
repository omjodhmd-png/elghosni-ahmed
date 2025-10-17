import Information from './information';
import React from 'react';
import "./CartPage.css";


const CartPage = ({ cartItems, onRemove, goToHome }) => {
    
    
    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
    };
    
  
    if (cartItems.length === 0) {
        return (
            <div className="cart-page-empty">
                <h2>Cart-page-empty</h2>
                <button onClick={goToHome}>go to store</button>
            </div>
        );
    }
    
 
    return (
        <div className="cart-page">
            <h2>Shopping Cart </h2>
            <button onClick={goToHome} className="back-btn">go to home page</button>
            
            <table>
                <thead>
                    <tr>
                        <th>product</th>
                        <th>price</th>
                        <th>Quntity</th>
                        <th> some</th>
                        <th>remove</th>
                    </tr>
                </thead>
                <tbody>
              
                    {cartItems.map((item) => (
                        <tr key={item.id}> 
                            <td>{item.title}</td>
                            <td>{item.price} dh</td>
                            <td>{item.quantity}</td>
                           
                            <td>{(item.price * item.quantity).toFixed(2)} dh</td>
                            
                            <td>
                                <button 
                                    className="remove-btn" 
                                
                                    onClick={() => onRemove(item.id)} 
                                >
                                    remove
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

          
            <h3>  Total price :{calculateTotal()} dh</h3>
           <div><Information/></div>
           
            <button className="checkout-btn"> Confirm Order </button>
        </div>
    );
};

export default CartPage;