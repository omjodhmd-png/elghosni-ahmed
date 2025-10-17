import React, { useState, useEffect } from 'react';
import useProductStore from '../Store/store';

function ProductForm({ onClose }) {
  const { addProduct, updateProduct, editingProduct, setEditingProduct } = useProductStore();
  const isEditing = !!editingProduct;

  const [productData, setProductData] = useState({
    title: '',
    price: '',
    img: '',
  });

  useEffect(() => {
    if (isEditing) {
      setProductData({
        title: editingProduct.title,
        price: editingProduct.price,
        img: editingProduct.img,
      });
    } else {
      setProductData({
        title: '',
        price: '',
        img: '',
      });
    }
  }, [editingProduct, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      updateProduct({ ...editingProduct, ...productData });
    } else {
      addProduct(productData);
    }
    setEditingProduct(null); 
    onClose();
  };

  return (
    <div className="product-form">
      <h2>{isEditing ? 'Edit' : 'Add product '}</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="title" 
          placeholder="name" 
          value={productData.title} 
          onChange={handleChange} 
          required 
        />
        <input 
          type="number" 
          name="price" 
          placeholder="price" 
          value={productData.price} 
          onChange={handleChange} 
          required 
        />
        <input 
          type="text" 
          name="img" 
          placeholder="image.png" 
          value={productData.img} 
          onChange={handleChange} 
          required 
        />
        <button type="submit">{isEditing ? 'save the change' : 'Add product'}</button>
        <button type="button" onClick={() => { setEditingProduct(null); onClose(); }}>cancele</button>
      </form>
    </div>
  );
}

export default ProductForm;