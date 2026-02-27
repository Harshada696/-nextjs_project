'use client';

import type { SocialLinkData } from './types';
import styles from './footer.module.css';

export interface FooterSocialIconProps extends SocialLinkData {}

function FooterSocialIcon({ href, path, viewBox, label }: FooterSocialIconProps) {
	return (
		<li className={styles.socialItem}>
			<span className={styles.socialHoverLayer1} aria-hidden />
			<span className={styles.socialHoverLayer2} aria-hidden />
			<span className={styles.socialHoverLayer3} aria-hidden />
			<a
				href={href}
				target="_blank"
				rel="noopener noreferrer"
				className={styles.socialLink}
				aria-label={label}
			>
				<svg
					className={styles.socialIconSvg}
					viewBox={viewBox}
					aria-hidden
					focusable={false}
				>
					<path d={path} />
				</svg>
			</a>
		</li>
	);
}

export interface FooterSocialLinksProps {
	links: SocialLinkData[];
}

/**
 * List of social icons with accessible labels and safe external links.
 */
export function FooterSocialLinks({ links }: FooterSocialLinksProps) {
	return (
		<ul className={styles.socialList} role="list">
			{links.map(link => (
				<FooterSocialIcon
					key={link.label}
					href={link.href}
					path={link.path}
					viewBox={link.viewBox}
					label={link.label}
				/>
			))}
		</ul>
	);
}
