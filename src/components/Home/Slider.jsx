// import React, { useState, useEffect } from 'react';
// import styled from 'styled-components';
// import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
// import Slider1 from './../../assets/Slider1.avif';
// import Slider2 from './../../assets/slider2.avif';
// import Slider3 from './../../assets/slider3.avif';
// import Slider4 from './../../assets/slider4.avif';

// // Array of images
// const images = [Slider1, Slider2, Slider3, Slider4];

// const ImageSlider = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
//     }, 5000); // Change image every 3 seconds

//     return () => clearInterval(interval); // Cleanup on unmount
//   }, []);

//   const nextSlide = () => {
//     setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
//   };

//   const prevSlide = () => {
//     setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
//   };

//   const handleDotClick = (index) => {
//     setCurrentIndex(index);
//   };

//   return (
//     <SliderContainer>
//       {images.map((image, index) => (
//         <ImageSlide key={index} image={image} active={index === currentIndex} />
//       ))}
//       <NavigationButton direction="left" onClick={prevSlide}>
//         <FaChevronLeft />
//       </NavigationButton>
//       <NavigationButton direction="right" onClick={nextSlide}>
//         <FaChevronRight />
//       </NavigationButton>
//       <DotsContainer>
//         {images.map((_, index) => (
//           <Dot key={index} active={index === currentIndex} onClick={() => handleDotClick(index)} />
//         ))}
//       </DotsContainer>
//     </SliderContainer>
//   );
// };


// const SliderContainer = styled.div`
//   position: relative;
//   height: 100vh; /* Default height for larger screens */
//   overflow: hidden;

//   @media (max-width: 768px) {
//     height: 60vh; /* Change height for mobile view */
//   }

//   @media (max-width: 480px) {
//     height: 50vh; /* Change height for smaller mobile view */
//   }
// `;

// const ImageSlide = styled.div`
//   position: absolute;
//   width: 100%;
//   height: 100%;
//   background-image: url(${(props) => props.image});
//   background-size: cover;
//   background-position: center;
//   transition: opacity 1s ease-in-out;
//   opacity: ${(props) => (props.active ? 1 : 0)};
// `;

// const NavigationButton = styled.div`
//   position: absolute;
//   top: 50%;
//   transform: translateY(-50%);
//   font-size: 2rem;
//   padding: 2px;
//   border-radius: 3px;
//   color: var(--secondary-color);
//   background-color: var(--primary-color);
//   cursor: pointer;
//   z-index: 10;

//   &:hover {
//     color: #ddd;
//   }

//   ${(props) => (props.direction === 'left' ? 'left: 20px;' : 'right: 20px;')}
// `;

// const DotsContainer = styled.div`
//   position: absolute;
//   bottom: 20px;
//   left: 50%;
//   transform: translateX(-50%);
//   display: flex;
// `;

// const Dot = styled.div`
//   height: 10px;
//   width: 10px;
//   margin: 0 5px;
//   border-radius: 50%;
//   background-color: ${(props) => (props.active ? 'var(--primary-color)' : 'var(--secondary-color)')};
//   cursor: pointer;

//   &:hover {
//     background-color: #ddd;
//   }
// `;

// export default ImageSlider;

import React, { useState, useEffect } from 'react';
import styled, { keyframes } from 'styled-components';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

import Slider1 from './../../assets/Slider1.avif';
import Slider2 from './../../assets/slider2.avif';
import Slider3 from './../../assets/slider3.avif';
import Slider4 from './../../assets/slider4.avif';

// Slide content: image + text
const slides = [
  { image: Slider1, text: "Welcome to Our Delicious World!" },
  { image: Slider2, text: "Fresh Ingredients, Bold Flavors" },
  { image: Slider3, text: "Enjoy Fast Online Delivery" },
  { image: Slider4, text: "Your Favorite Food, Just a Click Away" },
];

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <SliderContainer>
      {slides.map((slide, index) => (
        <ImageSlide key={index} image={slide.image} active={index === currentIndex}>
          {index === currentIndex && (
            <SlideText>
              <h1>{slide.text}</h1>
            </SlideText>
          )}
        </ImageSlide>
      ))}
      <NavigationButton direction="left" onClick={prevSlide}>
        <FaChevronLeft />
      </NavigationButton>
      <NavigationButton direction="right" onClick={nextSlide}>
        <FaChevronRight />
      </NavigationButton>
      <DotsContainer>
        {slides.map((_, index) => (
          <Dot key={index} active={index === currentIndex} onClick={() => handleDotClick(index)} />
        ))}
      </DotsContainer>
    </SliderContainer>
  );
};

export default ImageSlider;

const fadeInText = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const SliderContainer = styled.div`
  position: relative;
  height: 100vh;
  overflow: hidden;

  @media (max-width: 768px) {
    height: 60vh;
  }

  @media (max-width: 480px) {
    height: 50vh;
  }
`;

const ImageSlide = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  background-image: url(${(props) => props.image});
  background-size: cover;
  background-position: center;
  opacity: ${(props) => (props.active ? 1 : 0)};
  transition: opacity 1s ease-in-out;
`;

const SlideText = styled.div`
  position: absolute;
  bottom: 15%;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 10px;
  padding: 20px 30px;
  color: white;
  text-align: center;
  animation: ${fadeInText} 1.5s ease-in-out;
  max-width: 90%;
  font-size: 2rem;
  font-weight: 600;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);

  @media (max-width: 768px) {
    font-size: 1.5rem;
    padding: 15px 20px;
  }

  @media (max-width: 480px) {
    font-size: 1.2rem;
    padding: 10px 15px;
  }

  h1 {
    margin: 0;
  }
`;

const NavigationButton = styled.div`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 2rem;
  padding: 2px;
  border-radius: 3px;
  color: #00bfff;
  background-color: #0000ff;
  cursor: pointer;
  z-index: 10;

  &:hover {
    color: #fff;
  }

  ${(props) => (props.direction === 'left' ? 'left: 20px;' : 'right: 20px;')}
`;

const DotsContainer = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
`;

const Dot = styled.div`
  height: 10px;
  width: 10px;
  margin: 0 5px;
  border-radius: 50%;
  background-color: ${(props) => (props.active ? '#0000ff' : '#00bfff')};
  cursor: pointer;

  &:hover {
    background-color: white;
  }
`;
