import { create } from 'zustand';
import initialProducts from '../components/products.json'; 

const useProductStore = create((set) => ({
  products: initialProducts,

  addProduct: (newProduct) => set((state) => ({
    products: [...state.products, { ...newProduct, price: Number(newProduct.price), id: Date.now() }]
  })),

  updateProduct: (updatedProduct) => set((state) => ({
    products: state.products.map(product =>
      product.id === updatedProduct.id
        ? { ...product, ...updatedProduct, price: Number(updatedProduct.price) }
        : product
    )
  })),

  // حالة لتخزين المنتج الذي يتم تعديله حالياً (لتشغيل وضع التعديل)
  editingProduct: null,
  setEditingProduct: (product) => set({ editingProduct: product }),
}));

export default useProductStore;