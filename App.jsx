import React, { useEffect, useState } from "react";

/* -------------------------------
   Helper: localStorage hook
-------------------------------- */
function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [state]);

  return [state, setState];
}

/* ===========================
   FEATURE: Course Registration
   =========================== */
function CourseRegistration() {
  const defaultCourses = [
    { id: "CS101", name: "Data Structures" },
    { id: "CS102", name: "Operating Systems" },
    { id: "CS103", name: "Machine Learning" },
    { id: "CS104", name: "Computer Networks" },
  ];

  const [registered, setRegistered] = useLocalStorage("registeredCourses", []);

  const registerCourse = (c) => {
    if (!registered.find((x) => x.id === c.id)) {
      setRegistered([...registered, c]);
    }
  };

  const removeCourse = (id) => {
    setRegistered(registered.filter((c) => c.id !== id));
  };

  return (
    <div>
      <h2>📘 Course Registration</h2>
      <h3>Available Courses</h3>
      {defaultCourses.map((c) => (
        <div key={c.id}>
          <span>{c.name}</span>
          <button onClick={() => registerCourse(c)}>Register</button>
        </div>
      ))}
      <h3>Registered Courses</h3>
      {registered.length === 0 ? (
        <p>No courses registered.</p>
      ) : (
        registered.map((c) => (
          <div key={c.id}>
            <span>{c.name}</span>
            <button onClick={() => removeCourse(c.id)}>Remove</button>
          </div>
        ))
      )}
    </div>
  );
}

/* ===========================
       FEATURE: Event Calendar
   =========================== */
function EventCalendar() {
  const [events, setEvents] = useLocalStorage("events", []);
  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState("");

  const addEvent = () => {
    if (!eventName || !eventDate) return alert("Enter both fields");
    const newEvent = { id: Date.now(), name: eventName, date: eventDate };
    setEvents([...events, newEvent]);
    setEventName("");
    setEventDate("");
  };

  const removeEvent = (id) => {
    setEvents(events.filter((e) => e.id !== id));
  };

  return (
    <div>
      <h2>📅 Event Calendar</h2>
      <input placeholder="Event Name" value={eventName} onChange={(e) => setEventName(e.target.value)} />
      <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} />
      <button onClick={addEvent}>Add Event</button>
      <h3>Upcoming Events</h3>
      {events.length === 0 ? (
        <p>No events added.</p>
      ) : (
        events.map((ev) => (
          <div key={ev.id}>
            <span>{ev.name} — {ev.date}</span>
            <button onClick={() => removeEvent(ev.id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

/* ===========================
              MAIN APP
   =========================== */
export default function App() {
  const [page, setPage] = useState("course");

  return (
    <div>
      <h1>University Portal</h1>
      <button onClick={() => setPage("course")}>Course Registration</button>
      <button onClick={() => setPage("calendar")}>Event Calendar</button>
      {page === "course" ? <CourseRegistration /> : <EventCalendar />}
    </div>
  );
}
