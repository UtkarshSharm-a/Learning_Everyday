
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/products';

// Get all products
export const getAllProducts = () => {
    return axios.get(API_BASE_URL);
};

// Create product
export const createProduct = (product) => {
    return axios.post(API_BASE_URL, product);
};

// Update product
export const updateProduct = (id, product) => {
    return axios.put(`${API_BASE_URL}/${id}`, product);
};

// Delete product
export const deleteProduct = (id) => {
    return axios.delete(`${API_BASE_URL}/${id}`);
};