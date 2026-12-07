export function formatClock(date: Date) {
	const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
	const monthNames = [
		'Jan',
		'Feb',
		'Mar',
		'Apr',
		'May',
		'Jun',
		'Jul',
		'Aug',
		'Sep',
		'Oct',
		'Nov',
		'Dec',
	];

	const day = dayNames[date.getDay()];
	const month = monthNames[date.getMonth()];
	const dayOfMonth = date.getDate();

	const hours = date.getHours().toString().padStart(2, '0');
	const minutes = date.getMinutes().toString().padStart(2, '0');

	return {
		date: `${day}, ${month} ${dayOfMonth}`,
		time: `${hours}:${minutes}`,
	};
}
