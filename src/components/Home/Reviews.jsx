import React from "react";
import Slider from "react-slick";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import "./Reviews.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const reviews = [
  {
    name: "John Doe",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    feedback: "Amazing and great ambiance! Highly recommend.",
    rating: 5,
  },
  {
    name: "Jane Smith",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
    feedback: "A delightful experience with friendly staff.",
    rating: 4,
  },
  {
    name: "Emily Davis",
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    feedback: "Excellent food quality and quick service.",
    rating: 5,
  },
  {
    name: "Michael Brown",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
    feedback: "I love their special dishes. Worth every rupee!",
    rating: 5,
  },
  {
    name: "Sophia Wilson",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    feedback: "Great ambiance and value for money.",
    rating: 4,
  },
  {
    name: "Chris Evans",
    image: "https://randomuser.me/api/portraits/men/6.jpg",
    feedback: "The staff was very friendly and helpful.",
    rating: 5,
  },
  {
    name: "Priya Mehta",
    image: "https://randomuser.me/api/portraits/women/7.jpg",
    feedback: "Authentic flavors and beautiful presentation.",
    rating: 5,
  },
  {
    name: "Rahul Sharma",
    image: "https://randomuser.me/api/portraits/men/8.jpg",
    feedback: "Delicious food with prompt service!",
    rating: 4,
  },
];

const ReviewsCarousel = () => {
  const settings = {
    infinite: true,
    speed: 2000,              // Slow transition duration (in ms)
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,         // Important: no pause between transitions
    cssEase: "linear",        // Linear for smooth continuous effect
    arrows: false,
    dots: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 500,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="reviews-carousel">
      <h2 className="carousel-title">Customer Reviews</h2>
      <Slider {...settings}>
        {reviews.map((review, index) => (
          <div key={index} className="review-card">
            <div className="review-left">
              <img
                src={review.image}
                alt={review.name}
                className="review-image"
              />
            </div>
            <div className="review-right">
              <h3>{review.name}</h3>
              <p className="review-feedback">
                <FaQuoteLeft /> {review.feedback}
              </p>
              <div className="review-rating">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <FaStar key={i} className="star-icon" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ReviewsCarousel;
