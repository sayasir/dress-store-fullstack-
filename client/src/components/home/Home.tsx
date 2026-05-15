import React from 'react';
import { useNavigate } from 'react-router-dom';
import './home.css';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">DRESS SHOP</div>
        <div className="nav-btns">
          <button onClick={() => navigate('/login')} className="btn-nav">Login</button>
          <button onClick={() => navigate('/dashboard')} className="btn-nav primary">Dashboard</button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <h1>Elevate Your Style with Dress Shop</h1>
        <p>Premium quality fabrics, modern designs, and a perfect fit for every occasion.</p>
        <div className="hero-btns">

<button onClick={() => navigate('/dashboard')} className="cta-btn">
    Start Billing
</button>
        </div>
      </header>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <h3>Latest Trends</h3>
          <p>Always stay ahead in the fashion world with our weekly new arrivals.</p>
        </div>
        <div className="feature-card">
          <h3>Premium Quality</h3>
          <p>We use high-grade materials to ensure comfort and durability.</p>
        </div>
        <div className="feature-card">
          <h3>Fast Delivery</h3>
          <p>Get your favorite outfits delivered to your doorstep within 48 hours.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;