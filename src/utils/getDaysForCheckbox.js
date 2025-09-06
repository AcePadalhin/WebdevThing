/**
 * Get days in a given month/year that match selected weekdays.
 * Returns an array of numbers (dates).
 */
export function getDaysForCheckbox(year, month, selectedDays) {
  const results = [];
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const weekday = date.toLocaleString("default", { weekday: "long" });
    if (selectedDays.includes(weekday)) {
      results.push(day);
    }
  }

  return results;
}

/**
 * Format as right triangle (1 on first row, 2 on second, etc.)
 */
export function formatTriangle(days) {
  let result = "";
  let index = 0;
  let rowLength = 1;

  while (index < days.length) {
    const row = days.slice(index, index + rowLength).join("");
    result += row + "\n";
    index += rowLength;
    rowLength++;
  }

  return result.trim();
}
