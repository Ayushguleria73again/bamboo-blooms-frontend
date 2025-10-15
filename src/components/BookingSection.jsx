import React, { useState } from 'react';
import './BookingSection.css';
import { toast } from 'react-toastify';
import Toastfy from '../assets/Toastfy';
import 'react-toastify/dist/ReactToastify.css';

function BookingSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    checkIn: '',
    checkOut: '',
    roomType: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Check-out date must be after check-in
    if (new Date(formData.checkOut) <= new Date(formData.checkIn)) {
      toast.error("Check-out must be after check-in.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:9000/mail/sendemail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send booking details.');
      }

      toast.success('A confirmation email will be sent shortly.');
      setFormData({
        name: '',
        email: '',
        number: '',
        checkIn: '',
        checkOut: '',
        roomType: '',
      });
    } catch (err) {
      toast.error('There was an error sending your booking. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="booking" className="booking">
      {/* Animated Bubble Background */}
      <div className="bubble-background">
        {[...Array(20)].map((_, i) => (
          <span key={i} className={`bubble bubble-${i + 1}`}></span>
        ))}
      </div>

      <h3 className="heading-book">Book Your Perfect Stay</h3>
      <form onSubmit={handleSubmit} autoComplete="on">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
          autoComplete="email"
        />
        <input
          type="tel"
          name="number"
          placeholder="Phone"
          value={formData.number}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="checkIn"
          value={formData.checkIn}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="checkOut"
          value={formData.checkOut}
          onChange={handleChange}
          required
        />
        <select
          name="roomType"
          value={formData.roomType}
          onChange={handleChange}
          required
        >
          <option value="">Room Type</option>
          <option value="Deluxe Suite">Deluxe Suite</option>
          <option value="Garden Room">Garden Room</option>
          <option value="Bamboo Cottage">Bamboo Cottage</option>
        </select>
        <button type="submit" disabled={loading} className={loading ? 'loading' : ''}>
          {loading ? 'Sending...' : 'Send Mail'}
        </button>
      </form>

      <Toastfy />
    </section>
  );
}

export default BookingSection;
