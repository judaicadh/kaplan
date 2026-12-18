import icon192 from '../images/android-chrome-192x192.png';
import icon512 from '../images/android-chrome-512x512.png';

export const prerender = true;

const manifest = {
	id: '/',
	name: 'Arnold & Deanne Kaplan Collection of Early American Judaica',
	short_name: 'Kaplan Collection',
	description: 'Explore primary sources documenting early American and Atlantic Jewish life.',
	start_url: '/',
	scope: '/',
	display: 'standalone',
	background_color: '#ffffff',
	theme_color: '#4338ca',
	icons: [
		{
			src: icon192.src,
			sizes: '192x192',
			type: 'image/png',
			purpose: 'any'
		},
		{
			src: icon512.src,
			sizes: '512x512',
			type: 'image/png',
			purpose: 'any maskable'
		}
	]
};

export const GET = () => new Response(JSON.stringify(manifest), {
	headers: {
		'Content-Type': 'application/manifest+json; charset=utf-8',
		'Cache-Control': 'public, max-age=3600'
	}
});
