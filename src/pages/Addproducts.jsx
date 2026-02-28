import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const Addproducts = () => {
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    price: "",
    description: "",
    image: "",
  });

  const { id } = useParams();        // URL se id milegi agar update hai
  const navigate = useNavigate();    // redirect ke liye

  // Agar update mode hai to data fetch karo
  useEffect(() => {
    if (id) {
      fetch(`http://localhost:3000/product/${id}`)
        .then((res) => res.json())
        .then((data) => {
          setFormData(data);
        })
        .catch((err) => console.error(err));
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const method = id ? "PUT" : "POST";
    const url = id
      ? `http://localhost:3000/product/${id}`
      : "http://localhost:3000/product";

    fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formData,
        rating: { rate: 0 },
      }),
    })
      .then((res) => res.json())
      .then(() => {
        alert(id ? "Product Updated ✅" : "Product Added ✅");
        navigate("/products"); 
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="bg-gray-200 h-screen w-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 bg-white p-10 rounded-lg shadow-lg"
      >
        <h1 className="text-2xl font-bold text-center">
          {id ? "Update Product" : "Add Product"}
        </h1>

        {/* ID field sirf Add mode me show hoga */}
        {!id && (
          <input
            className="w-80 border p-2"
            type="number"
            name="id"
            placeholder="Product ID"
            value={formData.id}
            onChange={handleChange}
            required
          />
        )}

        <input
          className="w-80 border p-2"
          type="text"
          name="title"
          placeholder="Product Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <input
          className="w-80 border p-2"
          type="number"
          name="price"
          placeholder="Product Price"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <input
          className="w-80 border p-2"
          type="text"
          name="description"
          placeholder="Product Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          className="w-80 border p-2"
          type="url"
          name="image"
          placeholder="Product Image Url"
          value={formData.image}
          onChange={handleChange}
          required
        />

        <button className="bg-blue-500 text-white p-2 rounded font-bold hover:bg-blue-600 transition">
          {id ? "Update Product" : "Add Product"}
        </button>
      </form>
    </div>
  );
};

export default Addproducts;