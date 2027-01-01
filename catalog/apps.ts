import type { App } from '../types';

const NIGHTSCOUT_FOLLOWERS = {
	label: 'Nightscout, followers',
	url: 'https://nightscout.github.io/nightscout/downloaders/'
};
const AAPS_FOLLOWING = {
	label: 'AndroidAPS, following only',
	url: 'https://androidaps.readthedocs.io/en/latest/following-only.html'
};
const XDRIP4IOS = { label: 'xDrip4iOS user guide', url: 'https://xdrip4ios.readthedocs.io/en/latest/' };
const ZUKKA = { label: 'Zukka on the App Store', url: 'https://apps.apple.com/us/app/zukka/id6743448282' };
const ZUKKA_DIAB_NINJA = {
	label: 'diab.ninja, Zukka',
	url: 'https://diab.ninja/en/blog/zukka-xdrip-for-iphone-ios-apple-store/'
};
const EVERSENSE_COMPAT = {
	label: 'Eversense compatibility',
	url: 'https://global.eversensediabetes.com/compatibility/'
};
const TWIIST_FAQ = { label: 'twiist FAQ', url: 'https://www.twiist.com/faq' };

/**
 * Apps and displays that show glucose. One entry each: an app that reads a
 * sensor and also follows a server has both roles. A sensor names the apps
 * that show it in `apps` (catalog/sensors.ts). `reads` lists only the servers
 * a source names, so a missing one is unknown, not refused.
 */
export const apps = [
	{
		id: 'dexcom-g6-app',
		name: 'Dexcom G6',
		maker: 'Dexcom',
		roles: ['sensor'],
		platforms: ['iOS', 'Android'],
		sources: [{ label: 'Dexcom G6 app compatibility', url: 'https://www.dexcom.com/en-us/compatibility/g6' }]
	},
	{
		id: 'dexcom-g7-app',
		name: 'Dexcom G7',
		maker: 'Dexcom',
		roles: ['sensor'],
		platforms: ['iOS', 'Android'],
		sources: [{ label: 'Dexcom G7 app compatibility', url: 'https://www.dexcom.com/en-us/compatibility/g7' }]
	},
	{
		id: 'dexcom-one-plus-app',
		name: 'Dexcom ONE+',
		maker: 'Dexcom',
		roles: ['sensor'],
		platforms: ['iOS', 'Android'],
		sources: [{ label: 'Dexcom ONE+ app compatibility', url: 'https://www.dexcom.com/en-gb/compatibility/d1g7' }]
	},
	{
		id: 'libre-app',
		name: 'Libre',
		maker: 'Abbott',
		roles: ['sensor'],
		platforms: ['iOS', 'Android'],
		sources: [
			{
				label: 'Abbott, Libre app requirements',
				url: 'https://www.freestyle.abbott/en-us/support/faq/apps/device-and-operating-system-requirements-for-the-libre-app.html'
			}
		]
	},
	{
		id: 'minimed-mobile',
		name: 'MiniMed Mobile',
		maker: 'Medtronic',
		roles: ['sensor'],
		platforms: ['iOS', 'Android'],
		sources: [
			{
				label: 'MiniMed Mobile app user guide',
				url: 'https://www.minimed.com/content/dam/documents/en-us/MiniMed-Mobile-App-User-Guide.pdf'
			}
		]
	},
	{
		id: 'eversense-e3-app',
		name: 'Eversense E3',
		maker: 'Senseonics',
		roles: ['sensor'],
		platforms: ['iOS', 'Android'],
		sources: [EVERSENSE_COMPAT]
	},
	{
		id: 'eversense-365-app',
		name: 'Eversense 365',
		maker: 'Senseonics',
		roles: ['sensor'],
		platforms: ['iOS', 'Android'],
		sources: [EVERSENSE_COMPAT]
	},
	{
		id: 'byoda',
		name: 'Build Your Own Dexcom App (BYODA)',
		maker: 'Patched build of the Dexcom app',
		roles: ['sensor'],
		platforms: ['Android'],
		note: 'An old version of the app that cannot be updated. Not available for Dexcom ONE+ or Stelo.',
		sources: [
			{
				label: 'AndroidAPS, Dexcom G7, BYODA',
				url: 'https://github.com/openaps/AndroidAPSdocs/blob/78a7fa1ebd8a7d59d2871bf003a80447350b44b4/docs/EN/CompatibleCgms/DexcomG7.md'
			}
		]
	},
	{
		id: 'eversense-patched',
		name: 'Patched Eversense app',
		maker: 'Patched build of the Eversense app',
		roles: ['sensor'],
		platforms: ['Android'],
		note: 'Of the app before Eversense 365. It connects to the transmitter like the original app.',
		sources: [
			{
				label: 'AndroidAPS, patched Eversense app',
				url: 'https://github.com/openaps/AndroidAPSdocs/blob/78a7fa1ebd8a7d59d2871bf003a80447350b44b4/docs/EN/CompatibleCgms/Eversense.md'
			},
			{
				label: 'ESEL, the patched app that it reads',
				url: 'https://github.com/BernhardRo/Esel/blob/059c4c57e6a1389a4180e60aa38485d3da2c744d/app/src/main/java/esel/esel/esel/datareader/Datareader.java#L27-L28'
			}
		]
	},
	{
		id: 'esel',
		name: 'ESEL',
		maker: 'BernhardRo',
		roles: ['sensor'],
		platforms: ['Android'],
		note: 'Gets the readings from the Eversense app or from a patched copy of it. It does not read the transmitter.',
		sources: [
			{
				label: 'ESEL README',
				url: 'https://github.com/BernhardRo/Esel/blob/059c4c57e6a1389a4180e60aa38485d3da2c744d/README.md'
			}
		]
	},
	{
		id: 'juggluco',
		name: 'Juggluco',
		maker: 'Juggluco project',
		roles: ['sensor'],
		platforms: ['Android'],
		sources: [{ label: 'Juggluco', url: 'https://www.juggluco.nl/Juggluco/index.html' }]
	},
	{
		id: 'xdrip',
		name: 'xDrip+',
		maker: 'xDrip project',
		roles: ['sensor', 'follower'],
		platforms: ['Android'],
		reads: ['nightscout'],
		sources: [{ label: 'xDrip documentation', url: 'https://navid200.github.io/xDrip/' }, NIGHTSCOUT_FOLLOWERS]
	},
	{
		id: 'xdrip4ios',
		name: 'xDrip4iOS',
		maker: 'xDrip4iOS project',
		roles: ['sensor', 'follower'],
		platforms: ['iOS'],
		reads: ['nightscout', 'libre', 'dexcom', 'carelink', 'medtrum'],
		sources: [
			XDRIP4IOS,
			{ label: 'xDrip4iOS, follower mode', url: 'https://xdrip4ios.readthedocs.io/en/latest/connect/follower/' }
		]
	},
	{
		id: 'zukka',
		name: 'Zukka',
		maker: 'Ihor Zhvanko',
		roles: ['sensor', 'follower'],
		platforms: ['iOS'],
		reads: ['nightscout', 'libre', 'dexcom', 'carelink', 'medtrum'],
		note: 'Based on xDrip4iOS, from the App Store.',
		sources: [ZUKKA, ZUKKA_DIAB_NINJA]
	},
	{
		id: 'spike',
		name: 'Spike',
		maker: 'Spike project',
		roles: ['sensor', 'follower'],
		platforms: ['iOS'],
		reads: ['nightscout', 'dexcom'],
		note: 'Not in the App Store. Each person signs and installs it.',
		sources: [
			{ label: 'Spike', url: 'https://spike-app.com/' },
			{ label: 'Spike FAQ', url: 'https://spike-app.com/faq/' },
			{ label: 'Spike, follower mode', url: 'https://github.com/SpikeApp/Spike/wiki/Spike-Follower-Mode' },
			{
				label: 'Spike, Dexcom Share follower mode',
				url: 'https://github.com/SpikeApp/Spike/wiki/Dexcom-Share-Follower-Mode'
			}
		]
	},
	{
		id: 'dexcom-follow',
		name: 'Dexcom Follow',
		maker: 'Dexcom',
		roles: ['follower'],
		platforms: ['iOS', 'Android'],
		reads: ['dexcom'],
		sources: [
			{ label: 'Dexcom Follow', url: 'https://www.dexcom.com/en-us/dexcom-follow' },
			{
				label: 'Dexcom, phones for the Follow app',
				url: 'https://www.dexcom.com/en-us/faqs/which-smart-phones-are-compatible-with-the-dexcom-follow-app'
			}
		]
	},
	{
		id: 'librelinkup',
		name: 'LibreLinkUp',
		maker: 'Abbott',
		roles: ['follower'],
		platforms: ['iOS', 'Android'],
		reads: ['libre'],
		sources: [{ label: 'LibreLinkUp (AU)', url: 'https://www.freestylelibre.com.au/librelinkup-app.html' }]
	},
	{
		id: 'carelink-connect',
		name: 'CareLink Connect',
		maker: 'Medtronic',
		roles: ['follower'],
		platforms: ['iOS', 'Android'],
		reads: ['carelink'],
		sources: [
			{
				label: 'MiniMed 780G user guide',
				url: 'https://www.minimed.com/content/dam/documents/user-guides/us/en-us/minimed-780g-system-user-guide.pdf'
			},
			{
				label: 'CareLink Connect on Google Play',
				url: 'https://play.google.com/store/apps/details?id=com.medtronic.diabetes.carepartner'
			}
		]
	},
	{
		id: 'eversense-now',
		name: 'Eversense NOW',
		maker: 'Senseonics',
		roles: ['follower'],
		platforms: ['iOS', 'Android'],
		reads: ['eversense'],
		sources: [
			EVERSENSE_COMPAT,
			{
				label: 'Eversense 365 user guide',
				url: 'https://www.eversensediabetes.com/wp-content/uploads/LBL-7702-01-001-Rev-N_Eversense-365-User-Guide_mgdL_R6_web.pdf'
			}
		]
	},
	{
		id: 'twiist-insiight',
		name: 'twiist insiight',
		maker: 'Sequel Med Tech',
		roles: ['follower'],
		platforms: ['iOS'],
		reads: ['twiist'],
		sources: [TWIIST_FAQ]
	},
	{
		id: 'medtrum-easyfollow',
		name: 'EasyFollow',
		maker: 'Medtrum',
		roles: ['follower'],
		platforms: ['iOS', 'Android'],
		reads: ['medtrum'],
		sources: [
			{ label: 'Medtrum apps', url: 'https://www.medtrum.com/supports/application' },
			{ label: 'Medtrum, compatible devices', url: 'https://www.medtrum.com/supports/compatible-devices' }
		]
	},
	{
		id: 'loopfollow',
		name: 'LoopFollow',
		maker: 'Loop and Learn',
		roles: ['follower'],
		platforms: ['iOS', 'macOS'],
		reads: ['nightscout', 'dexcom'],
		sources: [{ label: 'LoopFollow documentation', url: 'https://loopfollowdocs.org/' }]
	},
	{
		id: 'nightguard',
		name: 'Nightguard',
		maker: 'Nightscout community',
		roles: ['follower'],
		platforms: ['iOS'],
		reads: ['nightscout'],
		sources: [NIGHTSCOUT_FOLLOWERS]
	},
	{
		id: 'nightwatch',
		name: 'Nightwatch',
		maker: 'Markus Källander',
		roles: ['follower'],
		platforms: ['Android'],
		reads: ['nightscout'],
		sources: [
			{
				label: 'Nightwatch on Google Play',
				url: 'https://play.google.com/store/apps/details?id=se.cornixit.nightwatch'
			}
		]
	},
	{
		id: 'aapsclient',
		name: 'AAPSClient',
		maker: 'AndroidAPS project',
		roles: ['follower'],
		platforms: ['Android'],
		reads: ['nightscout'],
		sources: [NIGHTSCOUT_FOLLOWERS]
	},
	{
		id: 'glucodatahandler',
		name: 'GlucoDataHandler',
		maker: 'pachi81',
		roles: ['follower'],
		platforms: ['Android'],
		reads: ['nightscout', 'dexcom', 'libre', 'medtrum'],
		sources: [
			{
				label: 'GlucoDataHandler on Google Play',
				url: 'https://play.google.com/store/apps/details?id=de.michelinside.glucodatahandler'
			}
		]
	},
	{
		id: 'sugarmate',
		name: 'Sugarmate',
		maker: 'Tandem',
		roles: ['follower'],
		platforms: ['iOS', 'Android'],
		reads: ['dexcom', 'nightscout'],
		sources: [
			{
				label: 'Dexcom, Sugarmate by Tandem',
				url: 'https://www.dexcom.com/en-us/partnerships/digital-health-apps/sugarmate'
			},
			{ label: 'Dexcom, connect with Sugarmate', url: 'https://www.dexcom.com/en-gb/sugarmate' },
			NIGHTSCOUT_FOLLOWERS
		]
	},
	{
		id: 'sugarpixel',
		name: 'SugarPixel',
		maker: 'CustomTypeOne',
		roles: ['display'],
		platforms: ['Standalone display'],
		reads: ['dexcom', 'libre', 'eversense', 'twiist', 'nightscout'],
		note: 'The sources that it reads depend on the model.',
		sources: [
			{ label: 'SugarPixel Hub on the App Store', url: 'https://apps.apple.com/us/app/sugarpixel-hub/id1635792127' },
			AAPS_FOLLOWING
		]
	},
	{
		id: 'nightscout-clock',
		name: 'Nightscout Clock (Ulanzi TC001)',
		maker: 'Nightscout Clock project',
		roles: ['display'],
		platforms: ['Standalone display'],
		reads: ['nightscout', 'dexcom'],
		sources: [AAPS_FOLLOWING]
	},
	{
		id: 'm5stack-nightscoutmon',
		name: 'M5Stack NightscoutMon',
		maker: 'M5Stack NightscoutMon project',
		roles: ['display'],
		platforms: ['Standalone display'],
		reads: ['nightscout'],
		sources: [AAPS_FOLLOWING, NIGHTSCOUT_FOLLOWERS]
	}
] as const satisfies readonly App[];
