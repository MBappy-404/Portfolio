"use client";
import React from "react";
import HeroSection from "./Hero";
import About from "./About";

const HelperAnimation = ({
  scrollReady,
  setScrollReady,
}: {
  scrollReady: boolean;
  setScrollReady: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <HeroSection />
      {/* About Section */}
      <About />
    </div>
  );
};

export default HelperAnimation;

