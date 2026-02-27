import CustomCarousel from "@/components/custom-carousel/CustomCarausel";
import { RegionContainer } from "@/components/ui";

const images = [
    {  id: "1",
      src: "/img1.jpg",
      alt: "Art",
      title: "Card Title",
      description: "Short description.",
      artisanTag: "Artisan", },
      { id: "2",
          src: "/img2.jpg",
          alt: "Art",
          title: "Card Title",
          description: "Short description bcjksd bfdsb   fdsfnbsdbfdksfdsb fhsdfnb vcxjkbvusdv sdbm vfihdsfbdsg vmv  xcihb   dsijfdnkv svv  vohjdsvndv  fhsdoivnoi dsifjnonc.",
          artisanTag: "Artisan", },	
    { id: "2", 
          src: "/img2.jpg",
          alt: "Art",
          title: "Card Title",
          description: "Short description.",
          artisanTag: "Artisan", },
    { id: "3",
          src: "/img3.jpg",
          alt: "Art",
          title: "Card Title",
          description: "Short description.",
          artisanTag: "Artisan", },
    { id: "4",
          src: "/img4.jpg",
          alt: "Art",
          title: "Card Title",
          description: "Short description.",
          artisanTag: "Artisan", },
    { id: "5",
          src: "/img5.jpg",
          alt: "Art",
          title: "Card Title",
          description: "Short description.",
          artisanTag: "Artisan", },
  ]

const RegionSections = () => {
	return (
		<div className="w-full">
            <RegionContainer title="Region Sections" description="The styles/ folder is where you'll store your global styles, CSS variables, mixins, and other style-related assets. This separation helps keep your styles organized and makes it easier to maintain and share styles across your components.

src/utils/
The utils/ folder contains utility functions or helper modules that can be used across your application. These utilities might include date formatting functions, data transformation helpers, or other reusable code snippets.

src/App.js and src/index.js
The App.js file is typically the root component of your React application, where you'll define the main structure and layout. The index.js file is the entry point of your application, where you'll render the root component and perform any necessary setup or initialization.">
                <CustomCarousel images={images} slideGap={12} carouselWidth={"70%"}/>
            </RegionContainer>
            <RegionContainer title="Region Sections" description="The styles/ folder is where you'll store your global styles, CSS variables, mixins, and other style-related assets. This separation helps keep your styles organized and makes it easier to maintain and share styles across your components.

src/utils/
The utils/ folder contains utility functions or helper modules that can be used across your application. These utilities might include date formatting functions, data transformation helpers, or other reusable code snippets.

src/App.js and src/index.js
The App.js file is typically the root component of your React application, where you'll define the main structure and layout. The index.js file is the entry point of your application, where you'll render the root component and perform any necessary setup or initialization.">
                <CustomCarousel images={images} slideGap={12} carouselWidth={"70%"}/>
            </RegionContainer>
		</div>
	);
};

export default RegionSections;