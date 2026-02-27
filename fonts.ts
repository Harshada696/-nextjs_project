import { Playfair_Display, Inter, Cormorant_Garamond } from 'next/font/google';

export const playfair = Playfair_Display({
	subsets: ['latin'],
	weight: ['500', '600', '700'], // Medium, SemiBold, Bold
	variable: '--font-playfair',
	display: 'swap',
});

export const inter = Inter({
	subsets: ['latin'],
	weight: ['400', '600'], // Regular, SemiBold
	variable: '--font-inter',
	display: 'swap',
});

export const cormorant = Cormorant_Garamond({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-cormorant",
	display: "swap",
  });