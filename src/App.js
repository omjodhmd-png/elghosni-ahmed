import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import "./App.css";
import Carts from "./components/Carts";
import Navbar from "./components/Navbar";
import CartPage from "./components/CartPage";
import Test from "./components/Test";

function App() {
    const ary=[{
        name:"ahmed",
        tell:"07374758"
     }];
   
    const [cartItems, setCartItems] = useState([]);
    const [currentPage, setCurrentPage] = useState('home'); 
    
   
    const handleAddToCart = (product) => {
        const existingItem = cartItems.find(item => item.title === product.title);

        if (existingItem) {
            setCartItems(
                cartItems.map(item =>
                    item.title === product.title
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        } else {
           
            setCartItems([...cartItems, { ...product, quantity: 1 }]);
        }
    };

   
    const handleRemoveFromCart = (productTitle) => {
        
        const updatedCart = cartItems.filter(item => 
            item.title !== productTitle
        );
        setCartItems(updatedCart);
    };

   
    const goToCartPage = () => setCurrentPage('cart');
    const goToHomePage = () => setCurrentPage('home');

    const renderPage = () => {
        if (currentPage === 'home') {
            return (
                 <Carts 
                     onAdd={handleAddToCart} 
                     goToCard={goToCartPage} 
                 />
            );
        } else if (currentPage === 'cart') {
            return (
                 <CartPage 
                     cartItems={cartItems} 
                     onRemove={handleRemoveFromCart} 
                     goToHome={goToHomePage} 
                 />
            );
        }
    };
  return (
       <section>
           
             <div ><Navbar/></div>
             <div className="sidcart">
        
                  <div><Sidebar /></div>
                  <div><Test/></div>
                  <div>
                     {renderPage()}
                  </div>
              </div>
             
        </section>
  );
}

export default App;
