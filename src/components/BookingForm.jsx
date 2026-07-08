import { useState } from 'react';

const LocationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const TripIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="23 4 23 10 17 10" />
    <polyline points="1 20 1 14 7 14" />
    <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
  </svg>
);

const VehicleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 002 15v2c0 .6.4 1 1 1h2" />
    <circle cx="7" cy="17" r="2" />
    <path d="M9 17h6" />
    <circle cx="17" cy="17" r="2" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

const initialForm = {
  pickup: '',
  drop: '',
  date: '',
  time: '',
  tripType: 'One way',
  vehicleType: 'Sedan',
};

const today = new Date().toISOString().split('T')[0];

export default function BookingForm({ onToast }) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.pickup.trim() || !form.drop.trim() || !form.date || !form.time) {
      onToast('Please fill in all booking details.', 'error');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pickup: form.pickup.trim(),
          drop: form.drop.trim(),
          date: form.date,
          time: form.time,
          tripType: form.tripType,
          vehicleType: form.vehicleType,
        }),
      });

      const data = await response.json();

      if (data.success) {
        onToast(data.message, 'success');
        setForm(initialForm);
      } else {
        onToast(data.message || 'Something went wrong. Please try again.', 'error');
      }
    } catch {
      onToast('Unable to connect to server. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <div className="field-icon"><LocationIcon /></div>
        <div className="field-content">
          <label htmlFor="pickup">From</label>
          <span className="field-sub">Pickup Location</span>
          <input
            type="text"
            id="pickup"
            name="pickup"
            value={form.pickup}
            onChange={handleChange}
            placeholder="Bangalore"
            required
          />
        </div>
      </div>

      <div className="form-field">
        <div className="field-icon"><LocationIcon /></div>
        <div className="field-content">
          <label htmlFor="drop">To</label>
          <span className="field-sub">Drop Location</span>
          <input
            type="text"
            id="drop"
            name="drop"
            value={form.drop}
            onChange={handleChange}
            placeholder="Airport"
            required
          />
        </div>
      </div>

      <div className="form-field">
        <div className="field-icon"><CalendarIcon /></div>
        <div className="field-content">
          <label htmlFor="date">Date</label>
          <span className="field-sub">Select Date</span>
          <input
            type="date"
            id="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            min={today}
            required
          />
        </div>
      </div>

      <div className="form-field">
        <div className="field-icon"><ClockIcon /></div>
        <div className="field-content">
          <label htmlFor="time">Time</label>
          <span className="field-sub">Select Time</span>
          <input
            type="time"
            id="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-field">
        <div className="field-icon"><TripIcon /></div>
        <div className="field-content">
          <label htmlFor="tripType">Trip Type</label>
          <span className="field-sub">One way</span>
          <select id="tripType" name="tripType" value={form.tripType} onChange={handleChange} required>
            <option value="One way">One way</option>
            <option value="Round trip">Round trip</option>
            <option value="Multi city">Multi city</option>
            <option value="Local">Local</option>
          </select>
        </div>
      </div>

      <div className="form-field">
        <div className="field-icon"><VehicleIcon /></div>
        <div className="field-content">
          <label htmlFor="vehicleType">Vehicle Type</label>
          <span className="field-sub">Select Vehicle</span>
          <select
            id="vehicleType"
            name="vehicleType"
            value={form.vehicleType}
            onChange={handleChange}
            required
          >
            <option value="Sedan">Sedan</option>
            <option value="SUV">SUV</option>
            <option value="Innova">Innova</option>
            <option value="Tempo Traveller">Tempo Traveller</option>
            <option value="Luxury Sedan">Luxury Sedan</option>
            <option value="Mini Bus">Mini Bus</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        className={`btn btn-yellow btn-book${loading ? ' loading' : ''}`}
        disabled={loading}
      >
        <span className="btn-text">{loading ? 'Sending...' : 'Book Now'}</span>
        {!loading && <ArrowIcon />}
      </button>
    </form>
  );
}
