'use client';

import Link from 'next/link';
import styles from './navbar.module.css';

export interface NavCartButtonProps {
	href?: string;
	count?: number;
	ariaLabel?: string;
}

/**
 * Cart link with optional count badge. Accessible aria-label includes count when present.
 */
export function NavCartButton({
	href = '/cart',
	count = 0,
	ariaLabel = 'View shopping cart',
}: NavCartButtonProps) {
	const labelWithCount = count > 0 ? `${ariaLabel}, ${count} items` : ariaLabel;

	return (
		<Link href={href} className={styles.cartLink} aria-label={labelWithCount}>
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth={1.5}
				className={styles.cartIcon}
				aria-hidden
			>
				<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
				<line x1="3" y1="6" x2="21" y2="6" />
				<path d="M16 10a4 4 0 0 1-8 0" />
			</svg>
			<span className={styles.cartBadge} aria-hidden="true">
				{count}
			</span>
		</Link>
	);
}
