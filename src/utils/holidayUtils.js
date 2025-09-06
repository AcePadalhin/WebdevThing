import {
  getHolyWeekDates,
  getMarchEquinox,
  getJuneSolstice,
  getSeptemberEquinox,
  getDecemberSolstice,
  getLastMondayOfAugust
} from "./dateHelpers";

const FIXED_HOLIDAYS = [
  { name: "New Year's Day", month: 0, day: 1 },
  { name: "First Philippine Republic Day", month: 0, day: 23 },
  { name: "EDSA People Power Anniversary", month: 1, day: 25 },
  { name: "Araw ng Kagitingan (Day of Valor)", month: 3, day: 9 },
  { name: "Labor Day", month: 4, day: 1 },
  { name: "National and Local Election Holiday", month: 4, day: 12 },
  { name: "Independence Day", month: 5, day: 12 },
  { name: "Iglesia ni Cristo Founding Anniversary", month: 6, day: 27 },
  { name: "Bonifacio Day", month: 10, day: 30 },
  { name: "All Saints' Day", month: 10, day: 1 }, 
  { name: "All Souls' Day", month: 10, day: 2 },
  { name: "Sheikh Karim'ul Makhdum Day", month: 10, day: 7 }, 
  { name: "Feast of the Immaculate Conception", month: 11, day: 8 },
  { name: "Christmas Eve", month: 11, day: 24 },
  { name: "Christmas Day", month: 11, day: 25 },
  { name: "Rizal Day", month: 11, day: 30 },
  { name: "New Year's Eve", month: 11, day: 31 }
];

export function getPhilippineHolidays(year) {
  const list = [];

  // 1) fixed-date holidays
  FIXED_HOLIDAYS.forEach(h => {
    // skip Feast of the Immaculate Conception if before 2017
    list.push({
      name: h.name,
      date: new Date(year, h.month, h.day)
    });
  });

  // 2) conditional / legislated additions:
  // Ninoy Aquino Day (Aug 21) - RA 9256 (2004)
  if (year >= 2004) {
    list.push({ name: "Ninoy Aquino Day", date: new Date(year, 7, 21) });
  }

  // 3) Holy Week (Maundy Thu, Good Fri, Black Sat, Easter)
  const hw = getHolyWeekDates(year);
  list.push({ name: "Maundy Thursday", date: hw.maundyThursday });
  list.push({ name: "Good Friday", date: hw.goodFriday });
  list.push({ name: "Black Saturday", date: hw.blackSaturday });
  list.push({ name: "Easter Sunday", date: hw.easterSunday });

  // 4) National Heroes Day - last Monday of August
  list.push({ name: "National Heroes Day", date: getLastMondayOfAugust(year) });

  // 5) Equinoxes & Solstices
  const me = getMarchEquinox(year);
  const js = getJuneSolstice(year);
  const se = getSeptemberEquinox(year);
  const ds = getDecemberSolstice(year);
  if (me) list.push({ name: "March Equinox", date: me });
  if (js) list.push({ name: "June Solstice", date: js });
  if (se) list.push({ name: "September Equinox", date: se });
  if (ds) list.push({ name: "December Solstice", date: ds });

  // sort by date
  list.sort((a, b) => a.date - b.date);

  return list;
}

/**
 * Returns only the holidays that fall within the given month index (0 = Jan).
 * monthIndex: 0..11
 */
export function getHolidaysForMonth(year, monthIndex) {
  const all = getPhilippineHolidays(year);
  return all.filter(h => h.date.getMonth() === monthIndex);
}
