'use client';

import React from 'react';
import Link from 'next/link';
import type { DropdownItem } from './types';
import styles from './navbar.module.css';

export interface NavDropdownProps {
	label: string;
	ariaLabel: string;
	items: DropdownItem[];
}

/**
 * Desktop dropdown menu. Accessible via focus and hover.
 */
export function NavDropdown({ label, ariaLabel, items }: NavDropdownProps) {
	return (
		<li className={styles.dropdown} role="none">
			<button
				type="button"
				className={styles.dropdownTrigger}
				aria-haspopup="true"
				aria-expanded="false"
				aria-label={ariaLabel}
			>
				{label} ▾
			</button>
			<ul className={styles.dropdownPanel} role="menu" aria-label={ariaLabel}>
				{items.map((item, idx) => (
					<React.Fragment key={`${item.href}-${idx}`}>
						{item.hasDivider && (
							<li className={styles.dropdownDivider} role="separator" aria-hidden />
						)}
						<li role="none">
							<Link
								href={item.href}
								role="menuitem"
								className={`${styles.dropdownLink} ${item.isDanger ? styles.dropdownLinkDanger : ''}`.trim()}
							>
								{item.label}
							</Link>
						</li>
					</React.Fragment>
				))}
			</ul>
		</li>
	);
}
