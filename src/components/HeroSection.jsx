import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import './HeroSection.css';

import heroBg1 from '../assets/hero-bg.jpg';
import heroBg2 from '../assets/hero-bg1.jpg';
import heroBg3 from '../assets/hero-bg2.jpg';


function HeroSection() {
  return (
    <section id="hero" className="hero">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        className="hero-swiper"
      >
        {[heroBg2,heroBg3,heroBg1].map((bg, idx) => (
          <SwiperSlide key={idx}>
            <div
              className="hero-slide"
              style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${bg})`,
              }}
            >
              <div className="hero-content">
                <h2>Welcome to Your Name</h2>
                <p>A place to unwind and reconnect</p>
                <button
                  onClick={() =>
                    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Book Your Stay
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default HeroSection;

