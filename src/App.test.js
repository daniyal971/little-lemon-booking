import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";
import BookingForm from "./components/BookingForm";
import { initializeTimes, updateTimes } from "./utils/bookingApi";

test("renders the Reserve a Table heading", () => {
  render(<App />);
  const headingElement = screen.getByRole("heading", { name: /Reserve a Table/i });
  expect(headingElement).toBeInTheDocument();
});

test("initializeTimes returns a non-empty array of available time slots", () => {
  const times = initializeTimes();
  expect(Array.isArray(times)).toBe(true);
  expect(times.length).toBeGreaterThan(0);
});

test("updateTimes returns updated time slots when given a valid date action", () => {
  const initialState = ["17:00", "18:00"];
  const updatedState = updateTimes(initialState, {
    type: "UPDATE_TIMES",
    date: "2026-12-25",
  });
  expect(Array.isArray(updatedState)).toBe(true);
  expect(updatedState.length).toBeGreaterThan(0);
});

test("displays validation error when submitting with an empty full name and invalid email", () => {
  const mockSubmit = jest.fn();
  render(
    <BookingForm
      availableTimes={["18:00", "19:00"]}
      dispatch={jest.fn()}
      submitForm={mockSubmit}
    />
  );

  fireEvent.click(screen.getByRole("button", { name: /Confirm Reservation/i }));

  expect(
    screen.getByText(/Please enter your full name/i)
  ).toBeInTheDocument();
  expect(
    screen.getByText(/Please enter a valid email address/i)
  ).toBeInTheDocument();
  expect(mockSubmit).not.toHaveBeenCalled();
});

test("submits valid form data and displays confirmation screen", () => {
  render(<App />);

  fireEvent.change(screen.getByLabelText(/Full Name/i), {
    target: { value: "Maya Patel" },
  });
  fireEvent.change(screen.getByLabelText(/Email Address/i), {
    target: { value: "maya@example.com" },
  });

  fireEvent.click(screen.getByRole("button", { name: /Confirm Reservation/i }));

  expect(
    screen.getByRole("heading", { name: /We Look Forward to Hosting You!/i })
  ).toBeInTheDocument();
  expect(screen.getByText("Maya Patel")).toBeInTheDocument();
});