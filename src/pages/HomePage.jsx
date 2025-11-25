import React from 'react';
import HeroCarousel from '../components/home/HeroCarousel';
import CategoryGrid from '../components/home/CategoryGrid';
import DealsGrid from '../components/home/DealsGrid';

const HomePage = () => {
  return (
    <>
      <HeroCarousel />
      <CategoryGrid />
      <DealsGrid />
    </>
  );
};

export default HomePage;