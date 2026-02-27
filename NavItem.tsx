'use client';

import Link from 'next/link';
import styles from './navbar.module.css';

export interface NavItemProps {
	href: string;
	children: React.ReactNode;
	/** Optional class for the list item */
	className?: string;
}

/**
 * Single navigation link with hover underline. Reusable across desktop and mobile.
 */
export function NavItem({ href, children, className = '' }: NavItemProps) {
	return (
		<li className={`${styles.navItem} ${className}`.trim()}>
			<Link href={href} className={styles.navItemLink}>
				{children}
			</Link>
			<span className={styles.navItemUnderline} aria-hidden="true" />
		</li>
	);
}
