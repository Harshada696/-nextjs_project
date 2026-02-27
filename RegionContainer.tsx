type RegionContainerProps = {
	children: React.ReactNode
	backgroundImage?: string
	title?: string
}

export const RegionContainer = ({ children, backgroundImage, title }: RegionContainerProps) => {
	return (
		<div className="w-full px-8 mb-10">
			<div
				style={{
					width: '100%',
					padding: '40px 40px 50px',
					display: 'flex',
					flexDirection: 'column',
					backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
					backgroundSize: 'cover',
					backgroundPosition: 'center',
					backgroundRepeat: 'no-repeat',
					borderRadius: '16px',
					boxShadow: '0 10px 25px rgba(92, 53, 21, 0.15)',
					border: '1px solid rgba(255, 255, 255, 0.5)',
					position: 'relative',
					overflow: 'hidden',
				}}
			>
				{/* Overlay so text and cards are readable over bg image */}
				<div
					style={{
						position: 'absolute',
						inset: 0,
						background:
    'linear-gradient(to bottom, rgba(253,248,237,0.30) 0%, rgba(253,248,237,0.20) 100%)',
						borderRadius: '16px',
					}}
				/>

				{/* Content above overlay */}
				<div style={{ position: 'relative', zIndex: 1 }}>
					{title && (
						<h2
							style={{
								fontFamily: 'var(--font-cormorant)',
								fontSize: '28px',
								fontWeight: 700,
								color: '#5c3515',
								textTransform: 'uppercase',
								letterSpacing: '3px',
								marginBottom: '24px',
							}}
						>
							{title}
						</h2>
					)}
					{children}
				</div>
			</div>
		</div>
	);
};