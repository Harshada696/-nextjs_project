'use client';

import styles from './footer.module.css';

export interface FooterBrandProps {
	/** Brand name (e.g. "CraftKutir") */
	name: string;
	/** Short tagline shown under the name */
	tagline: string;
}

/**
 * Footer brand block: logo/name (h3) + tagline for SEO and clarity.
 */
export function FooterBrand({ name, tagline }: FooterBrandProps) {
	return (
		<div className={styles.brand}>
			<h3 className={styles.brandName}>{name}</h3>
			<p className={styles.brandTagline}>{tagline}</p>
		</div>
	);
}
