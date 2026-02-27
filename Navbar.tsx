'use client';

import React, { useId, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { navbarConfig } from './config';
import type { NavbarConfig } from './types';
import { NavItem } from './NavItem';
import { NavDropdown } from './NavDropdown';
import { NavSearch } from './NavSearch';
import { NavCartButton } from './NavCartButton';
import { MobileNav } from './MobileNav';
import styles from './navbar.module.css';

export interface NavbarProps {
	/** Override config (e.g. for i18n or user-specific labels). Defaults to navbarConfig. */
	config?: Partial<NavbarConfig>;
	/** Logo image path */
	logoSrc?: string;
	/** Logo width for Next/Image (height from CSS) */
	logoWidth?: number;
	/** Logo height for Next/Image */
	logoHeight?: number;
}

/**
 * Main navigation: logo, desktop nav links, dropdowns, search, cart, and mobile drawer.
 * SEO: semantic <nav>, aria-labels, descriptive link text, role="search".
 * Responsive: desktop nav from 768px; mobile hamburger + drawer below.
 */
export function Navbar({
	config: configOverride,
	logoSrc = '/logo.png',
	logoWidth = 135,
	logoHeight = 85,
}: NavbarProps) {
	const config: NavbarConfig = { ...navbarConfig, ...configOverride };
	const [mobileOpen, setMobileOpen] = useState(false);
	const menuId = useId();
	const buttonId = useId();

	const {
		mainLinks,
		accountDropdown,
		helpDropdown,
		accountDisplayName,
		logoAlt,
		searchPlaceholder,
		searchAriaLabel,
		cartAriaLabel,
		cartCount = 0,
	} = config;

	const accountLabel = accountDisplayName ?? accountDropdown.label;

	return (
		<>
			<nav className={styles.nav} aria-label="Main navigation" role="navigation">
				<div className={styles.wrapper}>
					<Link href="/" className={styles.logoLink} aria-label={logoAlt}>
						<Image
							src={logoSrc}
							alt={logoAlt}
							width={logoWidth}
							height={logoHeight}
							priority
							className={styles.logoImage}
						/>
					</Link>

					<div className={styles.desktopNav}>
						<ul className={styles.navList} role="list">
							{mainLinks.map(link => (
								<NavItem key={link.href} href={link.href}>
									{link.label}
								</NavItem>
							))}
							<NavDropdown
								label={accountLabel}
								ariaLabel={accountDropdown.ariaLabel}
								items={accountDropdown.items}
							/>
							<NavDropdown
								label={helpDropdown.label}
								ariaLabel={helpDropdown.ariaLabel}
								items={helpDropdown.items}
							/>
						</ul>
					</div>

					<div className={styles.actions}>
						<NavSearch placeholder={searchPlaceholder} ariaLabel={searchAriaLabel} />
						<NavCartButton count={cartCount} ariaLabel={cartAriaLabel} />

						<button
							type="button"
							id={buttonId}
							className={styles.menuButton}
							aria-expanded={mobileOpen}
							aria-controls={menuId}
							aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
							onClick={() => setMobileOpen(o => !o)}
						>
							{mobileOpen ? (
								<svg
									className={styles.menuButtonIcon}
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth={2}
									aria-hidden
								>
									<line x1="18" y1="6" x2="6" y2="18" />
									<line x1="6" y1="6" x2="18" y2="18" />
								</svg>
							) : (
								<svg
									className={styles.menuButtonIcon}
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth={2}
									aria-hidden
								>
									<line x1="3" y1="6" x2="21" y2="6" />
									<line x1="3" y1="12" x2="21" y2="12" />
									<line x1="3" y1="18" x2="21" y2="18" />
								</svg>
							)}
						</button>
					</div>
				</div>
			</nav>

			<MobileNav
				config={config}
				isOpen={mobileOpen}
				onClose={() => setMobileOpen(false)}
				menuId={menuId}
				buttonId={buttonId}
			/>
		</>
	);
}
