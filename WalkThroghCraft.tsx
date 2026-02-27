import CraftStreetCarousel from '@/components/craft-street-carousel/CraftStreetCarousel';
import { craftStreetImages } from '@/components/craft-street-carousel/CraftStreetData';
const WalkThroghCraft = () => {
	return (
		<section className="flex w-full flex-col items-center justify-center" style={{ backgroundImage: 'url(/craft-street-bg.jpg)' }}>
			<h2
				className="relative inline-block z-[1] font-bold"
				style={{
					fontSize: '52px',
					color: '#3e2714',
					padding: '15px 60px',
                    fontWeight: '700',
                    marginTop: '90px',
				}}
			>
				Walk Through Our Craft Street
			</h2>
			<CraftStreetCarousel images={craftStreetImages} />
		</section>
	);
};

export default WalkThroghCraft;