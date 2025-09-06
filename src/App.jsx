import { useState, useEffect } from "react";
import InputSelectors from "./components/InputSelectors";
import WeekdayCheckboxes from "./components/WeekdayCheckboxes";
import { getDaysOfWeek } from "./utils/getDaysOfWeek";
import { getHolidays } from "./utils/getHolidays";
import { getPhilippineHolidays } from "./utils/holidayUtils";
import {
  formatDaysSentence,
  formatHolidaysSentence,
  formatYearlyHolidaysSentence
} from "./utils/formatSentence";
import { getDaysForCheckbox, formatTriangle } from "./utils/getDaysForCheckbox";
import "./App.css";

function App() {
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  const currentDayName = today.toLocaleString("default", { weekday: "long" });

  const [output, setOutput] = useState({
    daysSentence: "",
    holidaySentence: "",
    yearlySentence: "",
    triangle: ""
  });

  const [selections, setSelections] = useState({
    year: currentYear,
    month: currentMonth,
    day: currentDayName,
    checkedDays: []
  });

  useEffect(() => {
    handleSelection(selections);
  }, []);

  const handleSelection = ({ year, month, day, checkedDays }) => {
    const monthName = new Date(year, month, 1).toLocaleString("default", { month: "long" });

    const days = getDaysOfWeek(year, month, day);
    const monthHolidays = getHolidays(year, month);
    const yearHolidays = getPhilippineHolidays(year);

    const triangleDays = getDaysForCheckbox(year, month, checkedDays || []);
    const triangle = formatTriangle(triangleDays);

    setOutput({
      daysSentence: formatDaysSentence(days, day, monthName, year),
      holidaySentence: formatHolidaysSentence(monthHolidays, monthName),
      yearlySentence: formatYearlyHolidaysSentence(yearHolidays, year),
      triangle
    });

    setSelections({ year, month, day, checkedDays: checkedDays || selections.checkedDays });
  };

  return (
    <div className="app">
      <h1>Date Info App</h1>
      <InputSelectors
        onChange={(vals) => handleSelection({ ...selections, ...vals })}
        defaultYear={currentYear}
        defaultMonth={currentMonth}
        defaultDay={currentDayName}
      />
      <div className="results">
        {output.daysSentence && <p>{output.daysSentence}</p>}
        {output.holidaySentence && (
          <p style={{ whiteSpace: "pre-line" }}>{output.holidaySentence}</p>
        )}
        {output.yearlySentence && (
          <p style={{ whiteSpace: "pre-line" }}>{output.yearlySentence}</p>
        )}
      <WeekdayCheckboxes
        onChange={(days) => handleSelection({ ...selections, checkedDays: days })}
      />
        {output.triangle && (
          <pre style={{ marginTop: "1rem", fontFamily: "monospace" }}>{output.triangle}</pre>
        )}
      </div>
    </div>
  );
}

export default App;
