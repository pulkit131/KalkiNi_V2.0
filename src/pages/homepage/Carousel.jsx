import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Background from '../../components/Background';

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slides = [
    {
      title: "Smart Surveillance",
      description:
        "Leveraging advanced AI technology, our smart surveillance systems ensure seamless and intelligent monitoring. They analyze video feeds in real-time, detect unusual activities, and provide actionable insights to enhance security and efficiency.",
      splineUrl:
        "https://my.spline.design/cctvcameras-GVBd6f0fOtnDeKgD7wnHHW0S/",
    },
    {
      title: "24*7 Protection",
      description:
        "Round-the-clock surveillance powered by AI guarantees uninterrupted protection. Our systems are always active, providing peace of mind by ensuring safety and vigilance, no matter the time or place.",
      splineUrl:
        "https://my.spline.design/techinspired3dassets01protection-MMwNyooRMModcQW4cuz3wnCS/",
    },
    {
      title: "Violence Flagging",
      description:
        "Our AI-powered systems are trained to detect and flag violent behavior or suspicious activities instantly. This proactive approach helps prevent incidents and ensures swift intervention to maintain a safe environment.",
      splineUrl:
        "https://my.spline.design/waveform-mwaX3f8tRLhBy2PWKnw7ortf/",
    },
    {
      title: "Automated Monitoring",
      description:
        "With automation at the core, our monitoring solutions eliminate the need for constant human oversight. From detecting anomalies to tracking specific behaviors, our systems ensure comprehensive security management with minimal manual input.",
      splineUrl:
        "https://my.spline.design/genkubgreetingrobot-rlNMBoUjcFOeqBNigiF0aAyQ/",
    },
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSlide, isAutoPlaying, slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Background />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
        <div className="relative max-w-7xl mx-auto">
          <div className="relative min-h-[600px] md:min-h-[500px] lg:min-h-[600px] flex items-center">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-700 ${
                  index === currentSlide
                    ? 'opacity-100 translate-x-0'
                    : index < currentSlide
                    ? 'opacity-0 -translate-x-full'
                    : 'opacity-0 translate-x-full'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-16 items-center h-full">
                  <div className="order-2 lg:order-1 flex items-center">
                    <div className="w-full h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] bg-gray-800/30 backdrop-blur-md rounded-2xl p-4 sm:p-6 lg:p-8 border border-gray-700/50 flex flex-col justify-center">
                      <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-3 sm:mb-4 lg:mb-6 drop-shadow-lg">
                        {slide.title}
                      </h2>
                      <p className="text-gray-200 text-sm sm:text-base lg:text-lg leading-relaxed mb-4 sm:mb-6 lg:mb-8 drop-shadow-md flex-grow">
                        {slide.description}
                      </p>
                      <button className="inline-flex items-center gap-2 bg-gray-700/80 hover:bg-gray-600/80 backdrop-blur-sm text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition-all duration-200 text-sm sm:text-base font-medium group self-start drop-shadow-lg">
                        LEARN MORE
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                      </button>
                    </div>
                  </div>

                  <div className="order-1 lg:order-2 flex items-center">
                    <div className="w-full h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] bg-black/80 backdrop-blur-sm rounded-2xl border border-gray-600/30 overflow-hidden">
                      <iframe
                        src={slide.splineUrl}
                        frameBorder="0"
                        width="100%"
                        height="100%"
                        allow="autoplay; fullscreen"
                        title={slide.title}
                        className="rounded-2xl"
                      ></iframe>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center items-center gap-4 mt-12 lg:mt-16">
          <button
            onClick={prevSlide}
            className="w-12 h-12 bg-gray-800/60 hover:bg-gray-700/80 backdrop-blur-sm border border-gray-600/50 rounded-full flex items-center justify-center transition-all duration-200"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <div className="flex items-center gap-4 mx-6">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 border ${
                  index === currentSlide
                    ? 'bg-white border-white scale-110'
                    : 'bg-transparent border-gray-400 hover:border-gray-300 hover:bg-gray-400/30'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="w-12 h-12 bg-gray-800/60 hover:bg-gray-700/80 backdrop-blur-sm border border-gray-600/50 rounded-full flex items-center justify-center transition-all duration-200"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="flex justify-center mt-4 md:hidden">
          <span className="text-gray-300 text-sm font-medium bg-gray-800/40 backdrop-blur-sm px-3 py-1 rounded-full">
            {currentSlide + 1} / {slides.length}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Carousel;