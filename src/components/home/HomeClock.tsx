'use client';

import { useCurrentTime } from '@/hooks/useCurrentTime';
import { formatClock } from '@/lib/format-date';

export function HomeClock() {
	const now = useCurrentTime();
	const clock = now ? formatClock(now) : null;

	return (
		<div className="absolute top-13 right-8 z-10 text-end text-sm font-medium text-[#FFFFFF8F] max-[760px]:hidden">
			{clock ? (
				<>
					<p>{clock.date}</p>
					<p>{clock.time}</p>
				</>
			) : (
				<>
					<p>&nbsp;</p>
					<p>&nbsp;</p>
				</>
			)}
		</div>
	);
}
