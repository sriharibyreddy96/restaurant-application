import React from 'react';
import './Cards.css';
import card1 from './../../assets/Slider1.avif';
import card2 from './../../assets/slider2.avif';
import card3 from './../../assets/slider3.avif';
import card4 from './../../assets/slider4.avif';

const cards = [
  { title: "Card 1", desc: "Description 1", image: card4 },
  { title: "Card 2", desc: "Description 2", image: card2 },
  { title: "Card 4", desc: "Description 4", image: card1 },
  { title: "Card 3", desc: "Description 3", image: card3 },
];

const Cards = () => {
  return (
    <div className="card-grid-container">
      {cards.map((card, index) => (
        <div
          className="card-grid-item fade-in"
          style={{ backgroundImage: `url(${card.image})` }}
          key={index}
        >
          <div className="card-content">
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
            <button>Learn More</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;
