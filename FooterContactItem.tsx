'use client';

import type { ContactItemData } from './types';
import styles from './footer.module.css';

export interface FooterContactItemProps extends ContactItemData {}

/**
 * Single contact row: icon + text. Optional type for email/phone semantics.
 */
export function FooterContactItem({ iconPath, text, type }: FooterContactItemProps) {
	const mailto =
		type === 'email' ? (text.startsWith('mailto:') ? text : `mailto:${text}`) : undefined;

	return (
		<p className={styles.contactItem}>
			<svg className={styles.contactIcon} viewBox="0 0 512 512" aria-hidden focusable={false}>
				<path d={iconPath} />
			</svg>
			{mailto ? (
				<a href={mailto} className={styles.contactLink}>
					{text}
				</a>
			) : (
				<span>{text}</span>
			)}
		</p>
	);
}
