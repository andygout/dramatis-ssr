const formatYear = (year) => (year < 0 ? `${Math.abs(year)} BCE` : year);

export default formatYear;
