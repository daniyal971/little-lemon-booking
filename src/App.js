import React, { useReducer, useState } from "react";
import Header from "./components/Header";
import BookingForm from "./components/BookingForm";
import ConfirmedBooking from "./components/ConfirmedBooking";
import { initializeTimes, updateTimes, submitAPI } from "./utils/bookingApi";
import "./App.css";

export default function App() {
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    [],
    initializeTimes
  );
  const [confirmedData, setConfirmedData] = useState(null);

  const handleFormSubmit = (formData) => {
    if (submitAPI(formData)) {
      setConfirmedData(formData);
    }
  };

  return (
    <div className="app-shell">
      <Header onNavigate={() => setConfirmedData(null)} />
      <main>
        {confirmedData ? (
          <ConfirmedBooking
            booking={confirmedData}
            onReset={() => setConfirmedData(null)}
          />
        ) : (
          <BookingForm
            availableTimes={availableTimes}
            dispatch={dispatch}
            submitForm={handleFormSubmit}
          />
        )}
      </main>
      <footer className="site-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Little Lemon Restaurant • Chicago, IL</p>
        </div>
      </footer>
    </div>
  );
}