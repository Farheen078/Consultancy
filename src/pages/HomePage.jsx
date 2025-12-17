// pages/HomePage.jsx
import React from "react";
import Hero from "../components/Hero/Hero";
import FeatureSection from "../components/FeatureSection/FeatureSection";
import OfferSection from "../components/OfferSection/OfferSection";
import TrackRecord from "../components/TrackRecord/TrackRecord";
import ServicesSection from "../components/ServicesSection/ServicesSection";
import Testimonials from "../components/Testimonials/Testimonials";
import ExplorePrograms from "../components/ExplorePrograms/ExplorePrograms";
import CallbackSection from "../components/CallbackSection/CallbackSection";
import LatestNews from "../components/LatestNews/LatestNews";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <FeatureSection />
      <OfferSection />
      <TrackRecord />
      <ServicesSection />
      <Testimonials />
      <ExplorePrograms />
      <CallbackSection />
      <LatestNews />
    </div>
  );
}