import React from 'react';
import ImageSlider from '../components/Home/Slider';
import Cards from '../components/Home/Cards';
import MenuCard from '../components/Home/MenuCard';
import ReviewsCarousel from '../components/Home/Reviews';
import OnlineDelivery from '../components/Home/OnlineDelivery';
import FAQs from '../components/Home/Faqs';
import Footer from '../components/Home/Footer';

function Home() {
  return (
    <div className="page">
      <ImageSlider />
      <Cards />
      <MenuCard />
      <ReviewsCarousel />
      <OnlineDelivery />
      <FAQs />
      <Footer />
    </div>
  );
}

export default Home;
