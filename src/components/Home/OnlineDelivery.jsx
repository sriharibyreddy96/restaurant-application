import React from 'react';
import './OnlineDelivery.css';
import zomatoIcon from './../../assets/Zomato.jpeg';
import swiggyIcon from './../../assets/Swiggy.png';


const OnlineDelivery = () => {
  return (
    <div className="delivery-section">
      <h2 className="delivery-title">Online Delivery</h2>
      <div className="delivery-container">
        <div className="delivery-card swiggy">
          <img src={swiggyIcon} alt="Swiggy" className="delivery-icon" />
          <h3>Swiggy</h3>
          <ul>
            <li>Fast delivery in under 30 minutes</li>
            <li>Real-time order tracking</li>
            <li>Wide range of restaurant options</li>
            <li>Multiple payment methods</li>
          </ul>
        </div>
        <div className="delivery-card zomato">
          <img src={zomatoIcon} alt="Zomato" className="delivery-icon" />
          <h3>Zomato</h3>
          <ul>
            <li>Exclusive restaurant deals</li>
            <li>Live order updates & ETA</li>
            <li>Advanced search by cuisine</li>
            <li>24/7 customer support</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default OnlineDelivery;
