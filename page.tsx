import WalkThroghCraft from '@/features/home/component/WalkThroghCraft';
import { HeroSection } from '@/components/hero';
import CustomCarousel from "@/components/custom-carousel/CustomCarausel"
import RegionSections from '@/features/home/component/RegionSections';


export default function Home() {
	return (
		<main className="flex min-h-screen w-full flex-col items-center">
			<HeroSection />
			<WalkThroghCraft />
			<RegionSections />
		</main>
	);
}




// Optional: <CustomCarousel images={images} autoPlayInterval={5000} />