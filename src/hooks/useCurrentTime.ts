'use client';

import { useEffect, useState } from 'react';

export function useCurrentTime() {
	const [now, setNow] = useState<Date | null>(null);

	useEffect(() => {
		let timeoutId: number;

		const tick = () => {
			const current = new Date();
			setNow(current);

			const msUntilNextMinute =
				60000 - (current.getSeconds() * 1000 + current.getMilliseconds());
			timeoutId = window.setTimeout(tick, msUntilNextMinute);
		};

		// Run immediately (next tick of the event loop, so not synchronous)
		timeoutId = window.setTimeout(tick, 0);

		return () => {
			window.clearTimeout(timeoutId);
		};
	}, []);

	return now;
}
