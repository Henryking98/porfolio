import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import '@fontsource/apfel-grotezk/400.css';
import '@fontsource/apfel-grotezk/700.css';
import './globals.css';
import CustomScrollbar from '@/components/molecules/CustomScrollbar';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { Cursor, SmokeCursor } from '@/components/cursor';
import { SanityLive } from '@/sanity/lib/live';
import { Toaster } from '@/components/ui/toast';
import { PageTransitionProvider } from '@/components/providers/PageTransitionProvider';

const inter = Inter({
	variable: '--font-inter',
	subsets: ['latin'],
	display: 'swap',
});

const SITE_URL = 'https://your-domain.vercel.app'; // ← replace with your real URL

const TITLE = 'Henry — Senior Product Engineer';
const DESCRIPTION =
	'Senior product engineer building dependable web & mobile products — frontend architecture, backend integrations, real-time systems, and AI-powered interfaces.';

export const metadata: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: {
		default: TITLE,
		template: '%s · Henry',
	},
	description: DESCRIPTION,
	applicationName: 'Henry',
	authors: [{ name: 'Henry' }],
	openGraph: {
		title: TITLE,
		description: DESCRIPTION,
		url: SITE_URL,
		siteName: 'Henry',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: TITLE,
		description: DESCRIPTION,
	},
	icons: {
		icon: '/assets/images/logo.svg',
		apple: '/assets/images/logo.svg',
	},
	robots: {
		index: true,
		follow: true,
	},
};

export const viewport: Viewport = {
	themeColor: '#090A09',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<html lang="en" className={`${inter.variable} h-full antialiased`}>
			<body className="isolate min-h-full flex flex-col">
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
