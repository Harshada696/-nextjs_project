import {
	DEFAULT_HERO_BACKGROUND,
	DEFAULT_HERO_TAGLINES,
	DEFAULT_HERO_TITLE,
	DEFAULT_HERO_TITLE_LINE_2,
} from './constants';
import type { HeroSectionProps } from './types';

export function HeroSection({
	height = '70vh',
	width = '100%',
	backgroundImage = DEFAULT_HERO_BACKGROUND,
	title = DEFAULT_HERO_TITLE,
	titleLine2 = DEFAULT_HERO_TITLE_LINE_2,
	taglines = DEFAULT_HERO_TAGLINES,
	description,
	id,
	className = '',
}: HeroSectionProps) {
	return (
		<section
			id={id}
			className={`relative flex min-h-0 shrink-0 items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat ${className}`}
			style={{
				height,
				width,
				backgroundImage: `url(${backgroundImage})`,
			}}
			role="banner"
		>
			{/* Decorative background; not announced to assistive tech */}
			<div
				className="absolute inset-0 bg-[var(--ck-sand-bg)]/40"
				aria-hidden
			/>
			<div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center justify-center px-6 py-8 text-center">
				{/* Single h1 per page for SEO and accessibility */}
				<h1 className="font-bold text-[var(--color-text-title)] leading-[1.25] tracking-[1px] [font-family:var(--font-cormorant)] [font-size:clamp(2rem,60px,60px)]">
					{title}
					{titleLine2 != null && titleLine2 !== '' && (
						<>
							<br />
							{titleLine2}
						</>
					)}
				</h1>
				{description && (
					<p className="sr-only">{description}</p>
				)}
				{(taglines?.length ?? 0) > 0 && (
					<div className="mt-4 flex flex-col gap-1 text-[clamp(1rem,2.5vw+1rem,25px)] text-[#7b5634] leading-[1.5]">
						{taglines.map((line, i) => (
							<p key={i} className="font-bold">
								{line}
							</p>
						))}
					</div>
				)}
			</div>
		</section>
	);
}
