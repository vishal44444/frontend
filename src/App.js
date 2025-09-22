import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", quantity: "", image: "" });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products");
    setProducts(res.data);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => setForm({ ...form, image: reader.result });
    reader.readAsDataURL(file);
  };

  const addProduct = async () => {
    if (!form.name || !form.price) return alert("Name & Price required");
    await axios.post("http://localhost:5000/api/products", form);
    setForm({ name: "", price: "", quantity: "", image: "" });
    fetchProducts();
  };

  const deleteProduct = async (id) => {
    await axios.delete(`http://localhost:5000/api/products/${id}`);
    fetchProducts();
  };

  return (
    <div>
      <header>
        <h1>🛒 My Grocery Store</h1>
        <p>Manage your products easily</p>
      </header>
      <div className="container">
        <form>
          <h2>Add Product</h2>
          <input type="text" name="name" placeholder="Product Name" value={form.name} onChange={handleChange} />
          <input type="number" name="price" placeholder="Price" value={form.price} onChange={handleChange} />
          <input type="number" name="quantity" placeholder="Quantity" value={form.quantity} onChange={handleChange} />
          <input type="file" onChange={handleImage} />
          <button type="button" onClick={addProduct}>Add Product</button>
        </form>

        <div className="products">
          {products.map(p => (
            <div key={p._id} className="product-card">
              {p.image && <img src={p.image} alt={p.name} />}
              <h3>{p.name}</h3>
              <p>Price: ₹{p.price}</p>
              <p>Quantity: {p.quantity}</p>
              <button onClick={() => deleteProduct(p._id)}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
