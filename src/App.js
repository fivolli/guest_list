import { useState, useEffect } from "react";
import GuestCard from "./components/GuestCard/GuestCard";
import "./App.css";

function App() {
  const [guests, setGuests] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const addGuest = () => {
    if (!inputValue.trim()) return;

    const newGuest = {
      id: Date.now(),
      name: inputValue,
    };

    setGuests((prev) => [...prev, newGuest]);
    setInputValue("");
  };

  const deleteGuest = (id) => {
    setGuests((prev) => prev.filter((guest) => guest.id !== id));
  };

  useEffect(() => {
    console.log("Guest list updated:", guests);
  }, [guests]);

  return (
    <div className="app">
      <h1 className="app__title">Guest List</h1>

      <div className="app__controls">
        <input
          className="app__input"
          type="text"
          placeholder="Введите имя гостя"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />

        <button className="app__add-btn" onClick={addGuest}>
          Добавить
        </button>
      </div>

      <div className="app__list">
        {guests.map((guest) => (
          <GuestCard
            key={guest.id}
            id={guest.id}
            name={guest.name}
            deleteGuest={deleteGuest}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
