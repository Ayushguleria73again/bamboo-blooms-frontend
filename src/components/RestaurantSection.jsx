import React from 'react';
import './RestaurantSection.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

function RestaurantSection() {
  const appetizers = [
    { title: 'Edamame with Sea Salt', desc: 'Simple, steamed, and satisfying — a healthy start to your meal.' },
    { title: 'Crispy Lotus Root Chips', desc: 'Lightly fried and seasoned with Himalayan salt and sesame powder.' },
    { title: 'Seaweed Salad', desc: 'Tangy, umami-rich wakame with sesame and vinegar.' },
    { title: 'Spring Rolls', desc: 'Crisp, golden rolls filled with veggies and glass noodles.' }
  ];

  const mains = [
    { title: 'Grilled Miso Salmon', desc: 'A delightful blend of fresh ingredients and Asian flavors.' },
    { title: 'Lemongrass Chicken Bowl', desc: 'Fragrant and fresh with herbs from our garden.' },
    { title: 'Vegan Sushi Rolls', desc: 'Colorful, creative, and packed with plant-based goodness.' },
    { title: 'Tofu & Mushroom Hotpot', desc: 'Slow-simmered in a ginger broth, served with jasmine rice.' },
    { title: 'Coconut Curry Noodles', desc: 'Creamy Thai-style curry with rice noodles and seasonal veggies.' }
  ];

  const desserts = [
    { title: 'Matcha Panna Cotta', desc: 'Delicately creamy with a subtle green tea finish.' },
    { title: 'Black Sesame Ice Cream', desc: 'A rich, nutty twist on a classic frozen dessert.' },
    { title: 'Sticky Mango Rice', desc: 'Sweet mango with coconut-glazed jasmine rice.' }
  ];

  const renderSlider = (items) => (
    <Swiper
      spaceBetween={20}
      slidesPerView={1}
      pagination={{ clickable: true }}
      breakpoints={{
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
      modules={[Pagination]}
      className="menu-swiper"
    >
      {items.map((item, idx) => (
        <SwiperSlide key={idx}>
          <div className="dish">
            <h5>{item.title}</h5>
            <p>{item.desc}</p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );

  return (
    <section id="restaurant" className="section restaurant">
      <h3>A Culinary Retreat</h3>
      <p className="restaurant-intro">
        At Your Name, our chefs craft dishes that reflect harmony, wellness, and bold flavors—
        inspired by nature and prepared with love.
      </p>

      <div className="menu-category">
        <h4>Appetizers</h4>
        {renderSlider(appetizers)}
      </div>

      <div className="menu-category">
        <h4>Main Courses</h4>
        {renderSlider(mains)}
      </div>

      <div className="menu-category">
        <h4>Desserts</h4>
        {renderSlider(desserts)}
      </div>

      <div className="restaurant-footer">
        <p className="note">Open daily: 11:00 AM – 10:00 PM | Walk-ins welcome</p>
      </div>
    </section>
  );
}

export default RestaurantSection;
