'use client';

import styles from './navbar.module.css';

export interface NavSearchProps {
	placeholder: string;
	ariaLabel: string;
	/** Optional controlled value (for forms) */
	defaultValue?: string;
	/** Optional name for form submission */
	name?: string;
}

/**
 * Search input with icon. Accessible and SEO-friendly via aria-label.
 */
export function NavSearch({
	placeholder,
	ariaLabel,
	defaultValue = '',
	name = 'q',
}: NavSearchProps) {
	return (
		<div className={styles.searchWrap} role="search">
			<svg
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth={1.5}
				className={styles.searchIcon}
				aria-hidden
			>
				<circle cx="11" cy="11" r="8" />
				<line x1="21" y1="21" x2="16.65" y2="16.65" />
			</svg>
			<label htmlFor="nav-search" className={styles.srOnly}>
				{ariaLabel}
			</label>
			<input
				id="nav-search"
				type="search"
				name={name}
				placeholder={placeholder}
				defaultValue={defaultValue}
				className={styles.searchInput}
				aria-label={ariaLabel}
				autoComplete="off"
				enterKeyHint="search"
			/>
		</div>
	);
}
