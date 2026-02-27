'use client';

import type { ReactNode } from 'react';
import styles from './footer.module.css';

export interface FooterSectionProps {
	/** Section heading (e.g. "Explore", "Know"). Use correct heading level for hierarchy. */
	title: string;
	/** Unique id for aria-labelledby on nav */
	id: string;
	children: ReactNode;
	/** Optional class for the section wrapper */
	className?: string;
}

/**
 * Reusable footer column: heading + content. Semantic nav when used for link lists.
 */
export function FooterSection({ title, id, children, className = '' }: FooterSectionProps) {
	return (
		<nav className={className} aria-labelledby={id}>
			<h3 id={id} className={styles.sectionHeading}>
				{title}
			</h3>
			{children}
		</nav>
	);
}
