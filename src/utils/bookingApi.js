// Seeded pseudo-random generator for consistent available times per date
const seededRandom = (seed) => {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return () => (s = (s * a) % m) / m;
};

// Simulates fetching available reservation slots for a given date
export const fetchAPI = (date) => {
  const result = [];
  const random = seededRandom(date.getDate());

  for (let i = 17; i <= 23; i++) {
    if (random() < 0.5) result.push(`${i}:00`);
    if (random() < 0.5) result.push(`${i}:30`);
  }
  return result.length > 0 ? result : ["18:00", "19:30", "21:00"];
};

// Simulates submitting reservation data to a backend endpoint
export const submitAPI = (formData) => {
  return Boolean(formData && formData.date && formData.time && formData.fullName);
};

// Initializes today's available time slots
export const initializeTimes = () => {
  return fetchAPI(new Date());
};

// Reducer function to update available times when the selected date changes
export const updateTimes = (state, action) => {
  switch (action.type) {
    case "UPDATE_TIMES":
      if (!action.date) return state;
      return fetchAPI(new Date(action.date));
    default:
      return state;
  }
};