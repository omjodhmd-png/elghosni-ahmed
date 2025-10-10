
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
                <h2>Cart items is emty</h2>
                <button onClick={goToHome}>Go to shop</button>
            </div>
        );
    }
    
 
    return (
        <div className="cart-page">
            <h2>Cart items</h2>
            <button onClick={goToHome} className="back-btn">Go to home page</button>
            
            <table>
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quntity</th>
                        <th>som</th>
                        <th>remove items</th>
                    </tr>
                </thead>
                <tbody>
              
                    {cartItems.map((item, index) => (
                        <tr key={item.title}> 
                            <td>{item.title}</td>
                            <td>{item.price} dh</td>
                            <td>{item.quantity}</td>
                            
                           
                            <td>{(item.price * item.quantity).toFixed(2)} dh</td>
                            
                            <td>
                                <button 
                                    className="remove-btn" 
                                
                                    onClick={() => onRemove(item.title)} 
                                >
                                    remove❌
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

          
            <h3> Total :{calculateTotal()} dh</h3>
           <div><Information/></div>
            <button className="checkout-btn">Confirm order and payment</button>
        </div>
    );
};

export default CartPage;