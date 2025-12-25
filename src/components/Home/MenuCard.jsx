import React from 'react';
import './MenuCard.css';
import bgImage from './../../assets/slider4.avif';


const regularItems = [
  { name: "Veg Biryani", price: 120 },
  { name: "Paneer Butter Masala", price: 180 },
  { name: "Tandoori Roti", price: 25 },
  { name: "Dal Tadka", price: 140 },
  { name: "Jeera Rice", price: 90 },
  { name: "Mix Veg", price: 160 },
  { name: "Masala Dosa", price: 100 },
  { name: "Chole Bhature", price: 130 },
  { name: "Aloo Paratha", price: 70 },
  { name: "Veg Manchurian", price: 150 },
];

const specialItems = [
  { name: "Chicken Biryani", price: 220 },
  { name: "Mutton Rogan Josh", price: 350 },
  { name: "Prawn Curry", price: 300 },
  { name: "Butter Chicken", price: 250 },
  { name: "Fish Tikka", price: 280 },
  { name: "Tandoori Chicken", price: 230 },
  { name: "Lamb Kebab", price: 310 },
  { name: "Paneer Tikka Sizzler", price: 220 },
  { name: "Malai Kofta", price: 200 },
  { name: "Chicken 65", price: 210 },
];

function MenuCard() {
  return (
    <div className="menu-section" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="menu-overlay">
        <h1 className="menu-title">Our Restaurant Menu</h1>
        <div className="menu-content">
          <div className="menu-column">
            <h2>Regular Items</h2>
            <ul>
              {regularItems.map((item, index) => (
                <li key={index}>
                  <span>{item.name}</span>
                  <span>₹ {item.price}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="menu-column">
            <h2>Special Items</h2>
            <ul>
              {specialItems.map((item, index) => (
                <li key={index}>
                  <span>{item.name}</span>
                  <span>₹ {item.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MenuCard;
