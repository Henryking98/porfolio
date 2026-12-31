'use client';

import { useState } from 'react';
import { MobileHeader } from '../sections/MobileHeader';
import { MobileMenu } from '../sections/MobileMenu';

export function MobileNav() {
	const [open, setOpen] = useState(false);

	return (
		<>
			<MobileHeader onMenuOpen={() => setOpen(true)} />
			<MobileMenu open={open} onClose={() => setOpen(false)} />
		</>
	);
}
