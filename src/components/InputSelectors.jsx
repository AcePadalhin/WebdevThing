import { useState } from "react";
import "./InputSelectors.css";

export default function InputSelectors({ onChange, defaultYear, defaultMonth, defaultDay }) {
  const years = Array.from({ length: 2025 - 1960 + 1 }, (_, i) => 1960 + i);
  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];
  const daysOfWeek = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

  const [year, setYear] = useState(defaultYear);
  const [month, setMonth] = useState(defaultMonth);
  const [day, setDay] = useState(defaultDay);

  const handleChange = (type, value) => {
    if (type === "year") setYear(value);
    if (type === "month") setMonth(value);
    if (type === "day") setDay(value);

    onChange({ 
      year: type==="year"?value:year, 
      month: type==="month"?value:month, 
      day: type==="day"?value:day 
    });
  };

  return (
    <div className="selectors">
      <select value={year} onChange={e => handleChange("year", parseInt(e.target.value))}>
        {years.map(y => <option key={y} value={y}>{y}</option>)}
      </select>

      <select value={month} onChange={e => handleChange("month", parseInt(e.target.value))}>
        {months.map((m,i) => <option key={m} value={i}>{m}</option>)}
      </select>

      <select value={day} onChange={e => handleChange("day", e.target.value)}>
        {daysOfWeek.map(d => <option key={d} value={d}>{d}</option>)}
      </select>
    </div>
  );
}
