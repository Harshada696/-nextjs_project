'use client';

import Link from 'next/link';
import type { FooterLinkItem } from './types';
import styles from './footer.module.css';

export interface FooterLinkProps extends FooterLinkItem {
	className?: string;
}

/**
 * Single footer navigation link. Uses Next.js Link for client-side routing.
 */
export function FooterLink({ name, href, className = '' }: FooterLinkProps) {
	return (
		<Link href={href || '#'} className={`${styles.footerLink} ${className}`.trim()}>
			{name}
		</Link>
	);
}
