'use client';

import React from 'react';
import Link from 'next/link';
import type { NavbarConfig } from './types';
import { NavSearch } from './NavSearch';
import { NavCartButton } from './NavCartButton';
import styles from './navbar.module.css';

export interface MobileNavProps {
	config: NavbarConfig;
	isOpen: boolean;
	onClose: () => void;
	menuId: string;
	buttonId: string;
}

/**
 * Mobile drawer navigation with main links, dropdowns, search, and cart.
 * Accessible: aria-expanded, aria-controls, focus trap could be added later.
 */
export function MobileNav({ config, isOpen, onClose, menuId, buttonId }: MobileNavProps) {
	const {
		mainLinks,
		accountDropdown,
		helpDropdown,
		searchPlaceholder,
		searchAriaLabel,
		cartAriaLabel,
		cartCount = 0,
	} = config;

	return (
		<>
			<div
				className={`${styles.mobileOverlay} ${isOpen ? styles.mobileOverlayOpen : ''}`.trim()}
				aria-hidden="true"
				onClick={onClose}
				onKeyDown={e => e.key === 'Escape' && onClose()}
			/>
			<aside
				id={menuId}
				className={`${styles.mobileDrawer} ${isOpen ? styles.mobileDrawerOpen : ''}`.trim()}
				aria-label="Main navigation"
				aria-hidden={!isOpen}
				role="navigation"
			>
				<nav className={styles.mobileNav} aria-label="Mobile navigation">
					<div className={styles.mobileSearch}>
						<NavSearch placeholder={searchPlaceholder} ariaLabel={searchAriaLabel} />
					</div>

					<ul className={styles.mobileNavList}>
						{mainLinks.map(link => (
							<li key={link.href}>
								<Link
									href={link.href}
									className={styles.mobileNavItemLink}
									onClick={onClose}
								>
									{link.label}
								</Link>
							</li>
						))}
					</ul>

					<div className={styles.mobileDropdownSection}>
						<h3 className={styles.mobileDropdownTitle} id="mobile-account-heading">
							{accountDropdown.ariaLabel}
						</h3>
						<ul
							className={styles.mobileDropdownList}
							aria-labelledby="mobile-account-heading"
						>
							{accountDropdown.items.map(item => (
								<li key={item.href}>
									<Link
										href={item.href}
										className={`${styles.mobileDropdownLink} ${item.isDanger ? styles.mobileDropdownLinkDanger : ''}`.trim()}
										onClick={onClose}
									>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div className={styles.mobileDropdownSection}>
						<h3 className={styles.mobileDropdownTitle} id="mobile-help-heading">
							{helpDropdown.ariaLabel}
						</h3>
						<ul
							className={styles.mobileDropdownList}
							aria-labelledby="mobile-help-heading"
						>
							{helpDropdown.items.map(item => (
								<li key={item.href}>
									<Link
										href={item.href}
										className={styles.mobileDropdownLink}
										onClick={onClose}
									>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div className={styles.mobileActions}>
						<NavCartButton count={cartCount} ariaLabel={cartAriaLabel} />
					</div>
				</nav>
			</aside>
		</>
	);
}
