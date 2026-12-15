
import { useState, useEffect } from 'react';
import {
    getAllProducts,
    createProduct,
    updateProduct,
    deleteProduct
} from '../service/productService';

import ProductForm from './ProductForm';
import './ProductList.css';

const ProductList = () => {

    const [products, setProducts] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: ''
    });

    const [editingId, setEditingId] = useState(null);

    const fetchProducts = async () => {
        try {
            const response = await getAllProducts();
            setProducts(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const product = {
            ...formData,
            price: Number(formData.price)
        };

        try {
            if (editingId !== null) {
                await updateProduct(editingId, product);
            } else {
                await createProduct(product);
            }

            setFormData({
                name: '',
                description: '',
                price: ''
            });

            setEditingId(null);
            fetchProducts();

        } catch (error) {
            console.error('Error saving product:', error);
        }
    };

    const handleEdit = (product) => {
        setFormData({
            name: product.name,
            description: product.description,
            price: product.price
        });

        setEditingId(product.id);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) {
            return;
        }

        try {
            await deleteProduct(id);
            fetchProducts();
        } catch (error) {
            console.error('Error deleting product:', error);
        }
    };

    return (
        <div className="product-section">

            <div className="page-header">
                <div>
                    <h1>Product Management</h1>
                    <p>Manage, create and organize your products.</p>
                </div>

                <div className="total-products">
                    <span>Total Products</span>
                    <h2>{products.length}</h2>
                </div>
            </div>

            <div className="form-wrapper">

                <ProductForm
                    formData={formData}
                    setFormData={setFormData}
                    handleSubmit={handleSubmit}
                    isEditing={editingId !== null}
                />

                {editingId !== null && (
                    <button
                        className="cancel-btn"
                        onClick={() => {
                            setEditingId(null);
                            setFormData({
                                name: '',
                                description: '',
                                price: ''
                            });
                        }}
                    >
                        Cancel Edit
                    </button>
                )}

            </div>

            <div className="products-header">
                <div>
                    <h2>All Products</h2>
                    <p>View and manage your product inventory.</p>
                </div>
            </div>

            <div className="product-grid">

                {products.length > 0 ? (
                    products.map((product) => (
                        <div className="product-card" key={product.id}>

                            <div className="product-card-top">
                                <span className="product-id">
                                    ID: #{product.id}
                                </span>

                                <span className="product-status">
                                    Active
                                </span>
                            </div>

                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <p>{product.description}</p>
                            </div>

                            <div className="product-footer">
                                <h3>₹{product.price}</h3>

                                <div className="action-buttons">
                                    <button
                                        className="edit-btn"
                                        onClick={() => handleEdit(product)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(product.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>

                        </div>
                    ))
                ) : (
                    <div className="empty-state">
                        <h3>No Products Found</h3>
                        <p>Add your first product using the form above.</p>
                    </div>
                )}

            </div>

        </div>
    );
};

export default ProductList;
