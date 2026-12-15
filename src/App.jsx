
import './App.css'

function App() {
  return (
    <div className="container">

      <nav className="navbar">
        <h2>ShopEase</h2>
        <div className="menu">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#cart">Cart 🛒</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <h1>Welcome to ShopEase!</h1>
        <p>Your one-stop destination for online shopping.</p>
        <a href="#products" className="shop-btn">Shop Now</a>
      </section>

      <section className="products" id="products">
        <h2>Our Products</h2>
        <p>Explore our latest collections.</p>

        <div className="product-list">
          <div className="product-card">
            <div className="product-image">👕</div>
            <h3>Fashion T-Shirt</h3>
            <h3 className="price">₹499</h3>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <div className="product-image">🎧</div>
            <h3>Wireless Headphones</h3>
            <h3 className="price">₹999</h3>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <div className="product-image">⌚</div>
            <h3>Smart Watch</h3>
            <h3 className="price">₹1,499</h3>
            <button>Add to Cart</button>
          </div>
        </div>
      </section>

    </div>
  )
}

export default App

