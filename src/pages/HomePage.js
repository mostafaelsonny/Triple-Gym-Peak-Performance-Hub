import React from 'react';
import { Helmet } from 'react-helmet-async';
import HeroSection from '../components/sections/HeroSection';
import AboutPreview from '../components/sections/AboutPreview';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import ProgramsOverview from '../components/sections/ProgramsOverview';
import PersonalTraining from '../components/sections/PersonalTraining';
import Testimonials from '../components/sections/Testimonials';
import CTABanner from '../components/sections/CTABanner';

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Triple Gym | Premium Fitness in Egypt</title>
        <meta name="description" content="Egypt's #1 premium gym. Elite coaching, world-class equipment, and a community built on results. 8 branches across Cairo." />
      </Helmet>
      <HeroSection />
      <AboutPreview />
      <WhyChooseUs />
      <ProgramsOverview />
      <PersonalTraining />
      <Testimonials />
      <CTABanner />
    </>
  );
}
