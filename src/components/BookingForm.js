import React, { useState } from "react";

export default function BookingForm({ availableTimes, dispatch, submitForm }) {
  const todayStr = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    date: todayStr,
    time: availableTimes[0] || "18:00",
    guests: 2,
    occasion: "Birthday",
    fullName: "",
    email: "",
    phone: "",
    specialRequests: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Validate individual fields and return error dictionary
  const validate = (values) => {
    const newErrors = {};

    if (!values.date) {
      newErrors.date = "Please choose a reservation date.";
    } else if (values.date < todayStr) {
      newErrors.date = "Reservation date cannot be in the past.";
    }

    if (!values.time) {
      newErrors.time = "Please select an available time slot.";
    }

    const guestCount = Number(values.guests);
    if (!guestCount || guestCount < 1 || guestCount > 10) {
      newErrors.guests = "Party size must be between 1 and 10 guests.";
    }

    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      newErrors.fullName = "Please enter your full name (at least 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailRegex.test(values.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (values.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(values.phone)) {
      newErrors.phone = "Please enter a valid phone number.";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);

    if (name === "date") {
      dispatch({ type: "UPDATE_TIMES", date: value });
    }

    if (touched[name]) {
      setErrors(validate(updated));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate(formData));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    setTouched({
      date: true,
      time: true,
      guests: true,
      fullName: true,
      email: true,
      phone: true,
    });

    if (Object.keys(validationErrors).length === 0) {
      submitForm(formData);
    }
  };

  const isFormValid = Object.keys(validate(formData)).length === 0;

  return (
    <section className="booking-section" aria-labelledby="booking-heading">
      <div className="container booking-grid">
        <div className="hero-panel">
          <p className="eyebrow">CHICAGO • MEDITERRANEAN</p>
          <h1 id="booking-heading">Reserve a Table</h1>
          <p className="hero-description">
            Experience authentic family recipes served with a modern twist. Book
            your table online in seconds—no phone call needed.
          </p>
          <ul className="highlights-list">
            <li>Instant digital confirmation</li>
            <li>Indoor & patio seating available</li>
            <li>Complimentary welcome appetizer for special occasions</li>
          </ul>
        </div>

        <form
          className="booking-form"
          onSubmit={handleSubmit}
          noValidate
          aria-label="Table Reservation Form"
        >
          <h2>Reservation Details</h2>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="res-date">Choose Date *</label>
              <input
                type="date"
                id="res-date"
                name="date"
                min={todayStr}
                value={formData.date}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-required="true"
                aria-invalid={Boolean(errors.date)}
                aria-describedby={errors.date ? "date-error" : undefined}
              />
              {errors.date && (
                <span id="date-error" className="error-msg" role="alert">
                  {errors.date}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="res-time">Choose Time *</label>
              <select
                id="res-time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-required="true"
                aria-invalid={Boolean(errors.time)}
              >
                {availableTimes.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {errors.time && (
                <span className="error-msg" role="alert">
                  {errors.time}
                </span>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="guests">Number of Guests *</label>
              <input
                type="number"
                id="guests"
                name="guests"
                min="1"
                max="10"
                value={formData.guests}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-required="true"
                aria-invalid={Boolean(errors.guests)}
                aria-describedby={errors.guests ? "guests-error" : undefined}
              />
              {errors.guests && (
                <span id="guests-error" className="error-msg" role="alert">
                  {errors.guests}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="occasion">Occasion (Optional)</label>
              <select
                id="occasion"
                name="occasion"
                value={formData.occasion}
                onChange={handleChange}
              >
                <option value="Casual Dining">Casual Dining</option>
                <option value="Birthday">Birthday</option>
                <option value="Anniversary">Anniversary</option>
                <option value="Business Dinner">Business Dinner</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="full-name">Full Name *</label>
            <input
              type="text"
              id="full-name"
              name="fullName"
              placeholder="e.g., Maya Patel"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "name-error" : undefined}
            />
            {errors.fullName && (
              <span id="name-error" className="error-msg" role="alert">
                {errors.fullName}
              </span>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="maya@example.com"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <span id="email-error" className="error-msg" role="alert">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number (Optional)</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="+1 (312) 555-0194"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
              />
              {errors.phone && (
                <span id="phone-error" className="error-msg" role="alert">
                  {errors.phone}
                </span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="special-requests">Special Requests (Optional)</label>
            <textarea
              id="special-requests"
              name="specialRequests"
              rows="2"
              placeholder="Dietary preferences, high chair, or patio seating..."
              value={formData.specialRequests}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="btn-primary"
            aria-label="On Click Confirm Reservation"
            disabled={!isFormValid && Object.keys(touched).length > 0}
          >
            Make Your Reservation
          </button>
        </form>
      </div>
    </section>
  );
}