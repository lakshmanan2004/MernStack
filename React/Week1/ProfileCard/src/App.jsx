import { useState } from 'react';
import { ProfileCard } from './App1.jsx';
import './index1.css';

export function Header({title}){
  return(
    <header className="header">
      <h2 className="header-title">{title}</h2>
    </header>
  );
}

export function ProductCard({image, name, price}){
  return(
    <div className="product-card">
      <img src={image} alt={name} className="product-img" />
      <h3 className="product-name">{name}</h3>
      <p className="product-price">{price}</p>
      <button className="buy-btn">Buy Now</button>
    </div>
  );
}

export function ProductList(){
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: "$99.99",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "$149.99",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80",
    },
    {
      id: 3,
      name: "Running Shoes",
      price: "$79.99",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=80",
    },
  ];

  return(
    <div className="product-list">
      {
        products.map((product) =>(
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))
      }
    </div>
  );
}

export default function App(){
  const [showProfile, setShowProfile] = useState(true);
  return(
    <div className="app-container">
      <Header title={showProfile ? "MyProfile" : "Our Products"}/>
      <Header title={showProfile ? "My Profile" : "Our Products"}/>
      
      <div className="toggle-container">
        <button 
          className="toggle-btn" 
          onClick={() => setShowProfile(!showProfile)}
        >
          {showProfile ? 'Switch to Products' : 'Switch to Profile'}
        </button>
      </div>

      <main className="main-content">
        <button className='contact-btn' onClick={() => setShowProfile(!showProfile)}>{showProfile ? 'Products' : 'Profile'}</button>
        {showProfile ? <ProfileCard /> : <ProductList />}
      </main>
    </div>
  );
}