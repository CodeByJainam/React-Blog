import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const [product, setProduct] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate(); 

  function fetchData() {
    setLoading(true);
    fetch(`http://localhost:3000/product?_page=${page}&_limit=4`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchData();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  // ✅ Delete Function
  const handleDelete = (id) => {
    fetch(`http://localhost:3000/product/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
          setProduct((prev) => prev.filter((item) => item.id !== id));
        } else {
          console.error("Delete Failed");
        }
      })
      .catch((err) => console.error(err));
  };

  // ✅ Update Function (NEW)
  const handleUpdate = (id) => {
    navigate(`/addproducts/${id}`);
  };

  return (
    <div style={containerStyle}>
      <header style={{ marginBottom: "50px" }}>
        <h1 style={titleStyle}>✨ Premium Collection</h1>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.1rem" }}>
          Discover our curated selection of top-tier products
        </p>
      </header>

      {/* Product Grid */}
      <div style={gridStyle}>
        {product.map((el) => (
          <div
            key={el.id}
            style={cardStyle}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow =
                "0 20px 40px rgba(0,0,0,0.4)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 8px 32px rgba(0,0,0,0.2)";
            }}
          >
            <div style={imageContainer}>
              <img src={el.image} alt={el.title} style={imageStyle} />
            </div>

            <div style={contentStyle}>
              <h4 style={productTitle}>{el.title}</h4>

              <div style={infoRow}>
                <span style={priceTag}>₹{el.price}</span>
              </div>

              {/* Delete Button */}
              <button
                style={deletebtn}
                onClick={() => handleDelete(el.id)}
              >
                Remove This Product
              </button>

              {/* 🔥 Update Button Added */}
              <button
                style={{
                  ...deletebtn,
                  color: "blue",
                  marginTop: "10px",
                }}
                onClick={() => handleUpdate(el.id)}
              >
                Update Product
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div style={paginationContainer}>
        <button
          onClick={() => setPage((prev) => prev - 1)}
          disabled={page === 1 || loading}
          style={{ ...navBtnStyle, opacity: page === 1 ? 0.5 : 1 }}
        >
          ← Previous
        </button>

        <div style={pageIndicator}>
          <span
            style={{
              fontSize: "14px",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            Page
          </span>
          <span style={{ fontSize: "24px" }}>{page}</span>
        </div>

        <button
          onClick={() => setPage((prev) => prev + 1)}
          disabled={page >= 4 || loading}
          style={{ ...navBtnStyle, opacity: page >= 4 ? 0.5 : 1 }}
        >
          Next →
        </button>
      </div>

      {loading && <div style={loaderOverlay}>✨ Updating Collection...</div>}
    </div>
  );
};

// --- Styles ---

const containerStyle = {
  minHeight: "100vh",
  background: "radial-gradient(circle at top left, #1a1a2e, #16213e)",
  padding: "60px 20px",
  fontFamily: "'Inter', system-ui, sans-serif",
  color: "white",
};

const titleStyle = {
  fontSize: "3rem",
  fontWeight: "800",
  background: "linear-gradient(to right, #fff, #a5b4fc)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  marginBottom: "10px",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
  gap: "30px",
  maxWidth: "1200px",
  margin: "0 auto",
};

const cardStyle = {
  background: "rgba(255, 255, 255, 0.05)",
  backdropFilter: "blur(12px)",
  borderRadius: "24px",
  border: "1px solid rgba(255, 255, 255, 0.1)",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
};

const imageContainer = {
  background: "white",
  padding: "20px",
  height: "200px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const imageStyle = {
  maxWidth: "100%",
  maxHeight: "100%",
  objectFit: "contain",
};

const contentStyle = {
  padding: "20px",
  flexGrow: 1,
  display: "flex",
  flexDirection: "column",
};

const productTitle = {
  fontSize: "1rem",
  marginBottom: "15px",
  fontWeight: "600",
};

const infoRow = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "20px",
};

const priceTag = {
  fontSize: "1.25rem",
  fontWeight: "bold",
  color: "#818cf8",
};

const deletebtn = {
  width: "100%",
  padding: "12px",
  borderRadius: "12px",
  border: "none",
  background: "white",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "auto",
  color: "red",
};

const paginationContainer = {
  marginTop: "60px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "40px",
};

const navBtnStyle = {
  padding: "12px 24px",
  borderRadius: "50px",
  border: "1px solid rgba(255,255,255,0.2)",
  background: "transparent",
  color: "white",
  cursor: "pointer",
  fontWeight: "600",
};

const pageIndicator = {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const loaderOverlay = {
  position: "fixed",
  bottom: "40px",
  right: "40px",
  background: "white",
  color: "black",
  padding: "15px 30px",
  borderRadius: "50px",
  fontWeight: "bold",
  zIndex: 1000,
};

export default Products;