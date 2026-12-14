import React from "react";

export default function ConfirmedBooking({ booking, onReset }) {
  return (
    <section
      className="confirmation-section"
      aria-live="polite"
      aria-labelledby="confirm-heading"
    >
      <div className="container">
        <div className="confirmation-card">
          <div className="status-pill">✓ Reservation Confirmed</div>
          <h1 id="confirm-heading">We Look Forward to Hosting You!</h1>
          <p>
            A confirmation receipt has been sent to{" "}
            <strong>{booking.email}</strong>.
          </p>

          <dl className="summary-list">
            <div>
              <dt>Guest Name</dt>
              <dd>{booking.fullName}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{booking.date}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{booking.time}</dd>
            </div>
            <div>
              <dt>Party Size</dt>
              <dd>
                {booking.guests} {Number(booking.guests) === 1 ? "Guest" : "Guests"}
              </dd>
            </div>
            <div>
              <dt>Occasion</dt>
              <dd>{booking.occasion}</dd>
            </div>
            {booking.specialRequests && (
              <div>
                <dt>Notes</dt>
                <dd>{booking.specialRequests}</dd>
              </div>
            )}
          </dl>

          <button type="button" className="btn-primary" onClick={onReset}>
            Book Another Table
          </button>
        </div>
      </div>
    </section>
  );
}