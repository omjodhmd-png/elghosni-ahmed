import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import "./App.css";
import Carts from "./components/Carts";
import Navbar from "./components/Navbar";
import CartPage from "./components/CartPage";

import ProductForm from "./components/ProductForm"; 
import useProductStore from './Store/store';

function App() {
    const [cartItems, setCartItems] = useState([]);
    const [currentPage, setCurrentPage] = useState('home'); 
    
    const [isProductFormOpen, setIsProductFormOpen] = useState(false);
    const { setEditingProduct } = useProductStore();

    const handleAddToCart = (product) => {
        const existingItem = cartItems.find(item => item.id === product.id);

        if (existingItem) {
            setCartItems(
                cartItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        } else {
            setCartItems([...cartItems, { ...product, quantity: 1 }]);
        }
    };

    const handleRemoveFromCart = (productId) => {
        const updatedCart = cartItems.filter(item => 
            item.id !== productId
        );
        setCartItems(updatedCart);
    };

    const goToCartPage = () => setCurrentPage('cart');
    const goToHomePage = () => setCurrentPage('home');
    
    const goToManageProducts = () => {
        setCurrentPage('manageProducts');
        setIsProductFormOpen(true);
    };

    const closeProductForm = () => {
        setIsProductFormOpen(false);
        setEditingProduct(null); 
        setCurrentPage('home'); 
    };

    const renderPage = () => {
        if (currentPage === 'home') {
            return (
                 <Carts 
                     onAdd={handleAddToCart} 
                     goToCard={goToCartPage} 
                     goToManageProducts={goToManageProducts} 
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
        } else if (currentPage === 'manageProducts' && isProductFormOpen) {
            return (
                <ProductForm onClose={closeProductForm} />
            );
        }
    };
    
    return (
       <section>
             <div ><Navbar/></div>
             <div className="sidcart">
                  <div><Sidebar goToManageProducts={goToManageProducts} /></div> 
                 
                  <div>
                     {renderPage()}
                  </div>
              </div>
        </section>
  );
}

export default App;