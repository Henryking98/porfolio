import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@fontsource/apfel-grotezk/400.css';
import '@fontsource/apfel-grotezk/700.css';
import './globals.css';
import CustomScrollbar from '@/components/molecules/CustomScrollbar';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { Cursor, SmokeCursor } from '@/components/cursor';
import { SanityLive } from '@/sanity/lib/live';
import { Toaster } from '@/components/ui/toast';
import { Preloader } from '@/components/organisms/Preloader';
import { PageTransitionProvider } from '@/components/providers/PageTransitionProvider';

const inter = Inter({
	variable: '--font-inter',
	subsets: ['latin'],
        display: 'swap',
});

const SITE_URL = 'https://your-domain.vercel.app'; // ← replace 

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: 'Henry — Frontend Engineer',
		template: '%s · Henry',
	},
	description:
		'Frontend engineer building dependable web & mobile products — interfaces, integrations, and real-time systems.',
	applicationName: 'Henry',
	openGraph: {
		title: 'Henry — Frontend Engineer',
		description:
			'Frontend engineer building dependable web & mobile products — interfaces, integrations, and real-time systems.',
		url: SITE_URL,
		siteName: 'Henry',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Henry — Frontend Engineer',
		description:
			'Frontend engineer building dependable web & mobile products — interfaces, integrations, and real-time systems.',
	},
	icons: {
		icon: '/assets/images/logo.svg',
	},
	robots: {
		index: true,
		follow: true,
	},
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<html lang="en" className={`${inter.variable} h-full antialiased`}>
			<body className="isolate min-h-full flex flex-col">
				{/* <Preloader /> */}
				<SmokeCursor />
				<Cursor />
				<CustomScrollbar />
				<PageTransitionProvider>
					<SmoothScrollProvider>{children}</SmoothScrollProvider>
				</PageTransitionProvider>
				<SanityLive />
				<Toaster />
			</body>
		</html>
	);
}
