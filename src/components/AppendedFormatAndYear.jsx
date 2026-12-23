import { Fragment } from 'preact';

import formatYear from '../lib/format-year.js';

const AppendedFormatAndYear = (props) => {
	const { format, year } = props;

	const displayText = [format, formatYear(year)].filter(Boolean).join(', ');

	return <Fragment>{` (${displayText})`}</Fragment>;
};

export default AppendedFormatAndYear;
