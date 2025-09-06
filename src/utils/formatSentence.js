// Format sentence for days output
export function formatDaysSentence(days, dayName, monthName, year) {
  if (!days.length) {
    return `On the month of ${monthName} the number of ${dayName}s in Year ${year} are none. Based on counting the number of ${dayName}s there are: 0.`;
  }

  const formattedDays = days.map(d => {
    const abbrev = monthName.slice(0,3);
    return `${abbrev}. ${d.getDate()}`;
  });

  // Insert "and" before the last date
  const joined =
    formattedDays.length > 1
      ? formattedDays.slice(0, -1).join(", ") + " and " + formattedDays.slice(-1)
      : formattedDays[0];

  return `On the month of ${monthName} the number of ${dayName}s in Year ${year} are ${joined}. Based on counting the number of ${dayName}s there are: ${days.length}.`;
}

// Format sentences for holidays
export function formatHolidaysSentence(holidays, monthName) {
  if (!holidays.length) {
    return `For the month of ${monthName}, there are: 0\nHolidays: none`;
  }

  const holidayList = holidays.map(h => {
    const abbrev = monthName.slice(0,3);
    return `${h.name} ${abbrev}. ${h.date.getDate()}`;
  }).join(", ");

  return `For the month of ${monthName} with holidays, there are: ${holidays.length}\nHolidays: ${holidayList}`;
}

//Format sentences for Holidays of the year
export function formatYearlyHolidaysSentence(holidays, year) {
  if (!holidays || holidays.length === 0) {
    return `For the year: ${year}, there are no holidays recorded.`;
  }

  // Map to objects so we can sort by both display text length and actual date
  const mapped = holidays.map(h => {
    const month = h.date.toLocaleString("default", { month: "long" });
    const day = h.date.getDate();
    const text = `${month} ${day}`;
    return {
      text,
      time: h.date.getTime(), // for chronological tie-break
      length: text.length
    };
  });

  // Sort: first by length, then by chronological order if lengths equal
  mapped.sort((a, b) => {
    if (a.length !== b.length) return a.length - b.length;
    return a.time - b.time;
  });

  // Build final sentence lines
  const lines = mapped.map(m => m.text);

  return `For the year: ${year} the number of holidays are the following:\n${lines.join("\n")}`;
}