import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	/* config options here */
	reactStrictMode: true,

	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: '**.supabase.co',
			},
			{
				protocol: 'https',
				hostname: 'images.unsplash.com',
			},

		],
		domains: [
      "cdn.example.com", // ← apna actual CDN domain yaha daal
      "cdn.prod.website-files.com", // agar Webflow / similar CDN use kar raha hai
    ],
	},

	experimental: {
		optimizeCss: true,
	},
	
};

export default nextConfig;
