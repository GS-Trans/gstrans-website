const isDev = process.env.NODE_ENV === 'development';

// What the pages may load. Next.js and Google Analytics need inline scripts;
// "npm run dev" also needs eval and a live connection.
const contentSecurityPolicy = [
	"default-src 'self'",
	`script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://www.googletagmanager.com`,
	"style-src 'self' 'unsafe-inline'",
	"img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com",
	"font-src 'self' data:",
	`connect-src 'self' https://api.gstrans.in https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com${isDev ? ' ws:' : ''}`,
	'frame-src https://www.google.com',
	"object-src 'none'",
	"base-uri 'self'",
	"form-action 'self'",
	"frame-ancestors 'none'",
].join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	poweredByHeader: false,
	output: 'standalone',
	images: {
		formats: ['image/avif', 'image/webp'],
		deviceSizes: [640, 750, 828, 1080, 1200, 1920],
		imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
	},
	async headers() {
		return [
			{
				source: '/:path*',
				headers: [
					{ key: 'Content-Security-Policy', value: contentSecurityPolicy },
					{ key: 'X-Frame-Options', value: 'DENY' },
					{ key: 'X-Content-Type-Options', value: 'nosniff' },
					{ key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
					{ key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
				],
			},
		];
	},
};

module.exports = nextConfig;
