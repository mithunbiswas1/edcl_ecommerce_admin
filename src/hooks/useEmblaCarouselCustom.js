import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";

export default function useEmblaCarouselCustom(options = {}, plugins = []) {
  // Merge default options with passed options
  const defaultOptions = { loop: false, align: "start" };
  const mergedOptions = { ...defaultOptions, ...options };

  // Merge default plugins with passed plugins
  const defaultPlugins = [];
  const mergedPlugins = [...defaultPlugins, ...plugins];
  const [emblaRef, emblaApi] = useEmblaCarousel(mergedOptions, mergedPlugins);

  // State for current slide index and total slides
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [totalSlides, setTotalSlides] = useState(0);

  // Update selected index and total slides when API is ready
  useEffect(() => {
    if (!emblaApi) return;

    const updateSelectedIndex = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    const updateTotalSlides = () => {
      setTotalSlides(emblaApi.slideNodes().length);
    };

    updateSelectedIndex();
    updateTotalSlides();

    emblaApi.on("select", updateSelectedIndex);
    emblaApi.on("reInit", updateTotalSlides);

    return () => {
      emblaApi.off("select", updateSelectedIndex);
      emblaApi.off("reInit", updateTotalSlides);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  // New function to scroll to a specific index (for dots)
  const scrollTo = useCallback(
    (index) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi],
  );

  return {
    emblaRef,
    scrollPrev,
    scrollNext,
    selectedIndex,
    totalSlides,
    scrollTo,
  };
}
