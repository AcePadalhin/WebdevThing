// Returns all dates of a given day of week for a specific month and year
export function getDaysOfWeek(year, month, dayOfWeek) {
  const days = [];
  const target = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"].indexOf(dayOfWeek);

  const date = new Date(year, month, 1);

  while (date.getMonth() === month) {
    if (date.getDay() === target) {
      days.push(new Date(date));
    }
    date.setDate(date.getDate() + 1);
  }
  return days;
}
