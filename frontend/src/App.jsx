import { useState } from "react";
import "./App.css";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [showUpload, setShowUpload ] = 
  useState(false);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart]=
  useState(false); 

  const products = [
    {
      name: "Fresh Tomatoes",
      farmer: "Ramesh Patil",
      price: 25,
      quantity: "100 kg",
      location: "Satara",
      grade: "Grade A",
      image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600"
    },
    {
      name: "Fresh Potatoes",
      farmer: "Suresh More",
      price: 20,
      quantity: "200 kg",
      location: "Pune",
      grade: "Grade A",
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600"
    },
    {
      name: "Fresh Onions",
      farmer: "Vijay Shinde",
      price: 30,
      quantity: "150 kg",
      location: "Nashik",
      grade: "Grade B",
      image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=600"
    }
  ];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()) ||
    product.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      <nav className="navbar">
        <h2 className="logo">🌱 Agro</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#marketplace">Marketplace</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <button className="login-btn">Login</button>
          <button onClick={() =>
            setShowCart(true)}>
  🛒 Cart ({cart.length})
</button>
          <button className="farmer-btn">Join as Farmer</button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="tagline">FARM FRESH. DIRECT FROM FARMERS.</span>

          <h1>
            From Farmers' Fields
            <br />
            <span>Directly to Your Home.</span>
          </h1>

          <p>
            Buy fresh agricultural products directly from farmers.
            Compare prices, explore AI-powered quality reports
            and support local agriculture.
          </p>

          <div className="hero-buttons">
            <a href="#marketplace" className="explore-btn">
              Explore Products →
            </a>
            <button 
            className="sell-btn"
            onClick={()=> setShowUpload(true)}
            >
              Sell Your Products
            </button>
          </div>
        </div>
      </section>
      {showUpload && (
  <section className="upload-section">
    <h2>Sell Your Products</h2>
    <p>Enter your agricultural product details.</p>

    <form onSubmit={(e) => {
      e.preventDefault();
      alert("Product submitted successfully!");
      setShowUpload(false);
    }}>

      <label>Farmer Name</label>
      <input type="text" placeholder="Enter your name" required />

      <label>Product Name</label>
      <input type="text" placeholder="e.g. Tomatoes" required />

      <label>Upload Product Photo</label>
      <input type="file" accept="image/*" required />

      <label>Quantity (kg)</label>
      <input type="number" placeholder="Enter quantity" required />

      <label>Expected Price (₹/kg)</label>
      <input type="number" placeholder="Enter price" required />

      <label>Location</label>
      <input type="text" placeholder="Your village or city" required />

      <button type="submit">Submit Product</button>

      <button
        type="button"
        onClick={() => setShowUpload(false)}
      >
        Cancel
      </button>

    </form>
  </section>
)}

      <section className="features">
        <div>
          <h3>🌾 Direct from Farmers</h3>
          <p>Buy without unnecessary middlemen.</p>
        </div>

        <div>
          <h3>🤖 AI Quality Reports</h3>
          <p>Check AI-based visual quality assessments.</p>
        </div>

        <div>
          <h3>💰 Fair Prices</h3>
          <p>Compare prices before purchasing.</p>
        </div>
      </section>

      <section className="marketplace" id="marketplace">
        <div className="section-heading">
          <span>OUR MARKETPLACE</span>
          <h2>Fresh Products From Farmers</h2>
          <p>Discover agricultural products available near you.</p>
        </div>

        <input
          className="search-box"
          type="text"
          placeholder="Search vegetables or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="product-grid">
          {filteredProducts.map((product, index) => (
            <div
  className="product-card"
  key={index}
  onClick={() =>
    setSelectedProduct(product)
  }
  style={{ cursor: "pointer" }}
>
              <img src={product.image} alt={product.name} />

              <div className="product-info">
                <span className="grade">{product.grade}</span>

                <h3>{product.name}</h3>

                <p>👨‍🌾 {product.farmer}</p>
                <p>📍 {product.location}</p>
                <p>Available: {product.quantity}</p>

                <div className="product-bottom">
                  <h3>₹{product.price}/kg</h3>
                  <button onClick={()=>{
                    console.log("Button Clicked:",
                      product .name);
                    
                  setSelectedProduct(product)}}>View Product</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="no-results">No products found.</p>
        )}
      </section>

      <section className="about" id="about">
        <h2>Growing Together With Farmers</h2>
        <p>
          Agro connects farmers and buyers through technology,
          transparency and AI-powered visual quality assessment.
        </p>
      </section>

      <footer>
        <h2>🌱 Agro</h2>
        <p>Connecting Farmers. Empowering Buyers.</p>
        <p>© 2026 Agro. All rights reserved.</p>
      </footer>
      {selectedProduct && (
  <div className="modal-overlay">
    <div className="product-modal">

      <button onClick={() => setSelectedProduct(null)}>
        ✕
      </button>

      <img
        src={selectedProduct.image}
        alt={selectedProduct.name}
      />

      <h2>{selectedProduct.name}</h2>

      <p>Farmer: {selectedProduct.farmer}</p>
      <p>Price: ₹{selectedProduct.price}/kg</p>
      <p>Available: {selectedProduct.quantity}</p>
      <p>Location: {selectedProduct.location}</p>
      <p>Grade: {selectedProduct.grade}</p>

      <button onClick={() => {
        setCart([...cart,
          selectedProduct]);
          alert("Product added to cart!");
        }}>

        Add to Cart
      </button>

    </div>
  </div>
)}
{showCart && (
  <div className="modal-overlay">
    <div className="product-modal">
      <button onClick={() => setShowCart(false)}>
        ✕
      </button>

      <h2>My Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cart.map((item, index) => (
          <div key={index}>
            <h3>{item.name}</h3>
            <p>Price: ₹{item.price}/kg</p>
          </div>
        ))
      )}
    </div>
  </div>
)}

    </div>

);

}
export default App;