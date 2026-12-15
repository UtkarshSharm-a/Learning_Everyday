
import './ProductForm.css';

const ProductForm = ({
    formData,
    setFormData,
    handleSubmit,
    isEditing
}) => {

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="product-form-container">

            <form className="product-form" onSubmit={handleSubmit}>

                <h2>
                    {isEditing ? 'Update Product' : 'Add New Product'}
                </h2>

                <p className="form-subtitle">
                    {isEditing
                        ? 'Update your product details below.'
                        : 'Fill in the details to add a new product.'}
                </p>

                <div className="form-group">
                    <label>Product Name</label>

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter product name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Description</label>

                    <input
                        type="text"
                        name="description"
                        placeholder="Enter product description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Price (₹)</label>

                    <input
                        type="number"
                        name="price"
                        placeholder="Enter product price"
                        value={formData.price}
                        onChange={handleChange}
                        min="0"
                        step="0.01"
                        required
                    />
                </div>

                <button type="submit" className="submit-btn">
                    {isEditing ? 'Update Product' : 'Add Product'}
                </button>

            </form>

        </div>
    );
};

export default ProductForm;
