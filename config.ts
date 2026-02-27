/**
 * Navbar content configuration – separates data from presentation.
 */

import type { NavbarConfig } from './types';

export const navbarConfig: NavbarConfig = {
	mainLinks: [
		{ label: 'Regions', href: '/regions' },
		{ label: 'Crafts', href: '/crafts' },
		{ label: 'Artisan Stores', href: '/stores' },
		{ label: 'About Us', href: '/about' },
	],
	accountDropdown: {
		label: 'Account',
		ariaLabel: 'Account menu',
		items: [
			{ label: 'Profile', href: '/profile' },
			{ label: 'My Orders', href: '/orders' },
			{ label: 'Wishlist', href: '/wishlist' },
			{ label: 'Settings', href: '/settings' },
			{ label: 'Logout', href: '/logout', isDanger: true, hasDivider: true },
		],
	},
	helpDropdown: {
		label: 'Help',
		ariaLabel: 'Help and support',
		items: [
			{ label: 'FAQ', href: '/faq' },
			{ label: 'Support', href: '/support' },
		],
	},
	accountDisplayName: 'Account',
	logoAlt: 'CraftKutir – Home',
	searchPlaceholder: 'Search',
	searchAriaLabel: 'Search products and crafts',
	cartAriaLabel: 'View shopping cart',
	cartCount: 0,
};
