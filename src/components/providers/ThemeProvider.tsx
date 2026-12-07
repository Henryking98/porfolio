'use client';

import { useEffect } from 'react';
import { useThemeStore } from '@/stores/themeStore';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const theme = useThemeStore((s) => s.theme);

	useEffect(() => {
		const root = document.documentElement;
		if (theme === 'light') {
			root.classList.remove('dark');
			root.style.colorScheme = 'light';
		} else {
			root.classList.add('dark');
			root.style.colorScheme = 'dark';
		}
	}, [theme]);

	return <>{children}</>;
}
