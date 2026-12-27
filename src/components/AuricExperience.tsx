"use client";

import React, { useCallback, useState } from "react";
import { Preloader } from "./ui/Preloader";
import { CustomCursor } from "./ui/CustomCursor";
import { ScrollProgress } from "./ui/ScrollProgress";
import { OrderModal } from "./ui/OrderModal";
import { Navbar } from "./layout/Navbar";
import { Footer } from "./layout/Footer";
import { HeroSection } from "./sections/HeroSection";
import { StorySection } from "./sections/StorySection";
import { ExperiencesSection } from "./sections/ExperiencesSection";
import { MenuSection } from "./sections/MenuSection";
import { MemoriesSection } from "./sections/MemoriesSection";
import { GallerySection } from "./sections/GallerySection";
import { ContactSection } from "./sections/ContactSection";

export function AuricExperience() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  const openOrder = useCallback(() => setOrderOpen(true), []);
  const closeOrder = useCallback(() => setOrderOpen(false), []);

  return (
    <>
      <Preloader onComplete={handleLoaderComplete} />
      <CustomCursor />
      <ScrollProgress />
      <Navbar onOpenOrderModal={openOrder} />

      <main>
        <HeroSection ready={loaderDone} onOpenOrderModal={openOrder} />
        <StorySection />
        <ExperiencesSection />
        <MenuSection onOpenOrderModal={openOrder} />
        <MemoriesSection />
        <GallerySection />
        <ContactSection />
      </main>

      <Footer onOpenOrderModal={openOrder} />
      <OrderModal open={orderOpen} onClose={closeOrder} />
    </>
  );
}
