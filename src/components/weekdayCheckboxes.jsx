import { useState } from "react";

const weekdays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

export default function WeekdayCheckboxes({ onChange }) {
  const [checked, setChecked] = useState([]);

  const toggleDay = (day) => {
    let updated;
    if (checked.includes(day)) {
      updated = checked.filter((d) => d !== day);
    } else {
      updated = [...checked, day];
    }
    setChecked(updated);
    onChange(updated);
  };

  return (
    <div className="weekday-checkboxes" style={{ display: "flex", gap: "1rem" }}>
      {weekdays.map((day) => (
        <label key={day}>
          <input
            type="checkbox"
            checked={checked.includes(day)}
            onChange={() => toggleDay(day)}
          />
          {day}
        </label>
      ))}
    </div>
  );
}
