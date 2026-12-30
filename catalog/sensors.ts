import type { Device, DeviceApp } from '../types';

// Authoritative open-source project docs, reused as per-pairing citations.
const LOOP_CGM = 'https://loopkit.github.io/loopdocs/build/cgm/';
const LOOP_CGM_FAQ = 'https://loopkit.github.io/loopdocs/faqs/cgm-faqs/';
const TRIO_CGM = 'https://triodocs.org/install/build/requirements/devices/cgm/';
const AAPS_CGM = 'https://androidaps.readthedocs.io/en/latest/Getting-Started/CompatiblesCgms.html';
const AAPS_G7 = 'https://androidaps.readthedocs.io/en/latest/CompatibleCgms/DexcomG7.html';
const AAPS_LIBRE2 = 'https://androidaps.readthedocs.io/en/latest/CompatibleCgms/Libre2.html';
const AAPS_LIBRE3 = 'https://androidaps.readthedocs.io/en/latest/CompatibleCgms/Libre3.html';
const AAPS_EVERSENSE = 'https://androidaps.readthedocs.io/en/latest/CompatibleCgms/Eversense.html';

const XDRIP4IOS = { label: 'xDrip4iOS, compatible sensors', url: 'https://xdrip4ios.readthedocs.io/en/latest/' };
const JUGGLUCO = { label: 'Juggluco', url: 'https://www.juggluco.nl/Juggluco/index.html' };
const XDRIP_G7 = { label: 'xDrip, G7, ONE+ or Stelo', url: 'https://navid200.github.io/xDrip/docs/Dexcom/G7.html' };
const ZUKKA = { label: 'Zukka on the App Store', url: 'https://apps.apple.com/us/app/zukka/id6743448282' };
const ZUKKA_DIAB_NINJA = {
	label: 'diab.ninja, Zukka',
	url: 'https://diab.ninja/en/blog/zukka-xdrip-for-iphone-ios-apple-store/'
};
const LIBRE_APP_AU = { label: 'Abbott Australia, Libre app FAQ', url: 'https://www.freestylelibre.com.au/libre-app-faqs' };
const EVERSENSE_COMPAT = { label: 'Eversense compatibility', url: 'https://global.eversensediabetes.com/compatibility/' };

const XDRIP_EVERSENSE = {
	app: 'xdrip',
	note: 'Reads the notifications of the Eversense app on the same phone. It does not read the transmitter.',
	sources: [
		{ label: 'AndroidAPS, Eversense', url: AAPS_EVERSENSE },
		{
			label: 'xDrip, the apps whose notifications it reads',
			url: '`` https://github.com/NightscoutFoundation/xDrip/blob/c3c833a178e46cad3314f0af8088544e956bb124/app/src/main/java/com/eveningoutpost/dexdrip/services/UiBasedCollector.java' ``
		}
	]
} as const satisfies DeviceApp;

const LIBRE2_APPS = [
	{ app: 'libre-app', sources: [LIBRE_APP_AU] },
	{ app: 'xdrip4ios', note: 'A sensor from outside Europe has some limits.', sources: [XDRIP4IOS] },
	{ app: 'juggluco', sources: [JUGGLUCO] }
] as const satisfies readonly DeviceApp[];

const LIBRE2_EU_APPS = [
	{ app: 'libre-app', sources: [LIBRE_APP_AU] },
	{ app: 'xdrip4ios', sources: [XDRIP4IOS] },
	{ app: 'zukka', sources: [ZUKKA, ZUKKA_DIAB_NINJA] },
	{ app: 'xdrip', sources: [{ label: 'AndroidAPS, FreeStyle Libre 2 and 2+', url: AAPS_LIBRE2 }] },
	{ app: 'juggluco', sources: [JUGGLUCO] }
] as const satisfies readonly DeviceApp[];

/**
 * Global CGM catalog. As with pumps, open-source support is a software fact
 * stated once here. The Libre family carries a regional split: the European
 * build can pair directly to the iOS apps, while the build sold elsewhere
 * is read on Android through Juggluco. That difference is modelled as a
 * variant, not a duplicated device.
 */
export const sensors = [
	{
		id: 'dexcom-g6',
		kind: 'sensor',
		name: 'Dexcom G6',
		maker: 'Dexcom',
		image: 'dexcom-g6',
		imageCredit: 'Image: Geo Swan, CC0 (public domain), via Wikimedia Commons',
		imageLicence: {
			author: 'Geo Swan',
			licence: 'CC0 1.0',
			licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
			source: 'https://commons.wikimedia.org/wiki/File:Dexcom_G6_transmitter_(52076618032).jpg'
		},
		blurb:
			'A real-time continuous glucose monitor worn for up to 10 days that pairs a disposable sensor with a separate reusable Bluetooth transmitter. It is factory calibrated, warms up in 2 hours, and reports a glucose value every 5 minutes.',
		specs: { Calibration: 'Factory', Wear: '10 days', Connectivity: 'Bluetooth LE', Warmup: '2 hours' },
		apps: [
			{ app: 'dexcom-g6-app', sources: [{ label: 'Dexcom G6 app compatibility', url: 'https://www.dexcom.com/en-us/compatibility/g6' }] },
			{ app: 'xdrip4ios', sources: [XDRIP4IOS] },
			{ app: 'zukka', sources: [ZUKKA] },
			{ app: 'spike', sources: [{ label: 'Spike changelog, 2.2.4', url: 'https://github.com/SpikeApp/Spike/wiki/Changelog' }] },
			{ app: 'xdrip', sources: [{ label: 'AndroidAPS, Dexcom G6', url: 'https://androidaps.readthedocs.io/en/latest/CompatibleCgms/DexcomG6.html' }] }
		],
		compat: {
			loop: { status: 'yes', note: 'Native, reads the transmitter directly.', link: LOOP_CGM },
			trio: { status: 'yes', note: 'Native, enter the transmitter ID.', link: TRIO_CGM },
			aaps: { status: 'yes', note: 'Via BYODA or xDrip+.', link: AAPS_CGM }
		},
		sources: [
			{ label: 'NDSS, Dexcom G6 subsidised January 2021', url: 'https://www.ndss.com.au/health-professionals/changes-to-the-ndss-for-health-professionals/18-jan-2021/' }
		]
	},
	{
		id: 'dexcom-g7',
		kind: 'sensor',
		name: 'Dexcom G7',
		maker: 'Dexcom',
		image: 'dexcom-g7',
		imageCredit: 'Image © Dexcom (dexcom.com)',
		blurb:
			'A real-time continuous glucose monitor with a single-piece disposable sensor and integrated transmitter, worn for up to 10 days. It is factory calibrated, warms up in 30 minutes, and reports a glucose value every 5 minutes over Bluetooth.',
		specs: { Calibration: 'Factory', Wear: '10 days', Connectivity: 'Bluetooth LE', Warmup: '30 minutes' },
		apps: [
			{ app: 'dexcom-g7-app', sources: [{ label: 'Dexcom G7 app compatibility', url: 'https://www.dexcom.com/en-us/compatibility/g7' }] },
			{ app: 'xdrip4ios', sources: [XDRIP4IOS] },
			{ app: 'zukka', sources: [ZUKKA] },
			{ app: 'xdrip', sources: [XDRIP_G7] },
			{ app: 'juggluco', sources: [JUGGLUCO] }
		],
		compat: {
			loop: { status: 'yes', note: 'Native, reads from the Dexcom G7 app on the same phone.', link: LOOP_CGM_FAQ },
			trio: { status: 'yes', note: 'Native, reads from the Dexcom G7 app on the same phone.', link: TRIO_CGM },
			aaps: { status: 'yes', note: 'Via BYODA, xDrip+ or Juggluco.', link: AAPS_G7 }
		},
		sources: [
			{ label: 'NDSS, Dexcom G7 subsidised March 2025', url: 'https://www.ndss.com.au/news/dexcom-g7-subsidised-ndss-march-2025/' }
		]
	},
	{
		id: 'dexcom-one-plus',
		kind: 'sensor',
		name: 'Dexcom ONE+',
		maker: 'Dexcom',
		image: 'dexcom-one-plus',
		imageCredit: 'Image © Dexcom (dexcom.com)',
		blurb:
			'A real-time continuous glucose monitor with a single-piece disposable sensor and integrated transmitter, worn for up to 10 days. It is factory calibrated, warms up in 30 minutes, and streams readings every 5 minutes over Bluetooth.',
		specs: { Calibration: 'Factory', Wear: '10 days', Connectivity: 'Bluetooth LE', Warmup: '30 minutes' },
		apps: [
			{ app: 'dexcom-one-plus-app', sources: [{ label: 'Dexcom ONE+ app compatibility', url: 'https://www.dexcom.com/en-gb/compatibility/d1g7' }] },
			{ app: 'xdrip4ios', sources: [XDRIP4IOS] },
			{ app: 'zukka', sources: [ZUKKA] },
			{ app: 'xdrip', sources: [XDRIP_G7] },
			{ app: 'juggluco', sources: [JUGGLUCO] }
		],
		compat: {
			loop: { status: 'yes', note: 'Handled like a Dexcom G7 class sensor.', link: LOOP_CGM },
			trio: { status: 'yes', note: 'Reads from the Dexcom ONE app on the same phone.', link: TRIO_CGM },
			aaps: { status: 'yes', note: 'Via xDrip+ or Juggluco.', link: AAPS_G7 }
		},
		sources: [
			{ label: 'Dexcom ONE+ launches in Australia', url: 'https://www.dexcom.com/en-au/news/dexcom-oneplus-launches-in-australia' }
		]
	},
	{
		id: 'libre2',
		kind: 'sensor',
		name: 'Libre 2',
		maker: 'Abbott',
		image: 'libre2',
		imageCredit: 'Image © Abbott (freestyle.abbott)',
		blurb:
			'A factory-calibrated glucose sensor worn on the upper arm for 14 days. It streams readings over Bluetooth Low Energy with optional high and low alarms, warms up in 60 minutes, and can also be read by NFC scan.',
		apps: [...LIBRE2_APPS, { app: 'zukka', note: 'A sensor from outside Europe needs version 7.4.0 or later.', sources: [ZUKKA] }],
		specs: { Calibration: 'Factory', Wear: '14 days', Connectivity: 'Bluetooth LE + NFC', Warmup: '60 minutes' },
		// Family default = the non-European build. The European build is a variant below.
		compat: {
			loop: { status: 'no', note: 'Direct pairing is for the European build only.', link: LOOP_CGM },
			trio: { status: 'no', note: 'Libre 2 Direct pairing is for the European build only.', link: TRIO_CGM },
			aaps: { status: 'yes', note: 'Via Juggluco. xDrip+ direct BLE is for the European build only.', link: AAPS_LIBRE2 }
		},
		variants: [
			{
				id: 'eu',
				name: 'European build',
				apps: LIBRE2_EU_APPS,
				compat: {
					loop: { status: 'yes', note: 'Via the built-in LibreTransmitter.', link: LOOP_CGM },
					trio: { status: 'yes', note: 'Via Libre 2 Direct pairing.', link: TRIO_CGM },
					aaps: { status: 'yes', note: 'Via xDrip+ direct BLE, or Juggluco.', link: AAPS_LIBRE2 }
				}
			}
		],
		sources: [
			{ label: 'NDSS, Libre 2 delisted from 1 July 2026', url: 'https://www.ndss.com.au/news/freestyle-libre-2-sensor-delisted-from-ndss/' },
			{ label: 'AndroidAPS, FreeStyle Libre 2 and 2+', url: AAPS_LIBRE2 }
		]
	},
	{
		id: 'libre2-plus',
		kind: 'sensor',
		name: 'Libre 2 Plus',
		maker: 'Abbott',
		image: 'libre2-plus',
		imageCredit: 'Image © Abbott (freestyle.abbott)',
		blurb:
			'A factory-calibrated glucose sensor worn on the upper arm for 15 days. It streams a reading each minute over Bluetooth Low Energy with optional high and low alarms, warms up in 60 minutes, and can also be read by NFC scan.',
		apps: LIBRE2_APPS,
		specs: { Calibration: 'Factory', Wear: '15 days', Connectivity: 'Bluetooth LE + NFC', Warmup: '60 minutes' },
		compat: {
			loop: { status: 'no', note: 'Direct pairing is for the European build only.', link: LOOP_CGM },
			trio: { status: 'no', note: 'Libre 2 Direct pairing is for the European build only.', link: TRIO_CGM },
			aaps: { status: 'yes', note: 'Via Juggluco.', link: AAPS_LIBRE2 }
		},
		variants: [
			{
				id: 'eu',
				name: 'European build',
				apps: LIBRE2_EU_APPS,
				compat: {
					loop: { status: 'yes', note: 'Via LibreTransmitter, Loop 3.4.3 and later.', link: LOOP_CGM },
					trio: { status: 'yes', note: 'Via Libre 2 Direct pairing.', link: TRIO_CGM },
					aaps: { status: 'yes', note: 'Via xDrip+ direct BLE, or Juggluco.', link: AAPS_LIBRE2 }
				}
			}
		],
		sources: [
			{ label: 'NDSS, Libre 2 Plus subsidised April 2025', url: 'https://www.ndss.com.au/news/freestyle-libre-2-plus-subsidised-ndss/' }
		]
	},
	{
		id: 'libre3-plus',
		kind: 'sensor',
		name: 'Libre 3 Plus',
		maker: 'Abbott',
		image: 'libre3-plus',
		imageCredit: 'Image © Abbott (freestyle.abbott)',
		blurb:
			'A factory-calibrated, single-piece glucose sensor worn on the upper arm for 15 days. It streams a reading each minute over Bluetooth Low Energy, warms up in 60 minutes, and needs no fingerstick or code entry.',
		specs: { Calibration: 'Factory', Wear: '15 days', Connectivity: 'Bluetooth LE', Warmup: '60 minutes' },
		apps: [
			{ app: 'libre-app', sources: [LIBRE_APP_AU] },
			{ app: 'xdrip4ios', sources: [XDRIP4IOS] },
			{ app: 'juggluco', sources: [JUGGLUCO] },
			{
				app: 'xdrip',
				note: 'Gets the readings from Juggluco on the same phone. It does not read the sensor.',
				sources: [{ label: 'AndroidAPS, FreeStyle Libre 3 and 3+', url: AAPS_LIBRE3 }]
			}
		],
		compat: {
			loop: { status: 'partial', note: 'Through LibreLinkUp, no on-phone direct route.', link: LOOP_CGM_FAQ },
			trio: { status: 'partial', note: 'Through LibreLinkUp, needs a constant internet connection.', link: TRIO_CGM },
			aaps: { status: 'yes', note: 'Via Juggluco feeding xDrip+.', link: AAPS_LIBRE3 }
		},
		sources: [
			{ label: 'NDSS, Libre 3 Plus subsidised December 2025', url: 'https://www.ndss.com.au/news/freestyle-libre-3-plus-subsidised-ndss-december-2025/' },
			{ label: 'FreeStyle Libre 3 Plus (AU)', url: 'https://www.freestylelibre.com.au/freestyle-libre-3-plus' }
		]
	},
	{
		id: 'guardian-4',
		kind: 'sensor',
		name: 'Guardian 4',
		maker: 'Medtronic',
		image: 'guardian-4',
		imageCredit: 'Image © Medtronic (medtronic.com)',
		blurb:
			'A real-time continuous glucose monitor worn for 7 days that pairs a disposable sensor with a reusable Bluetooth transmitter. It is factory calibrated, warms up in 2 hours, and reports readings every 5 minutes to the MiniMed 780G.',
		specs: { Calibration: 'Factory', Wear: '7 days', Connectivity: 'Bluetooth LE', Warmup: '2 hours' },
		apps: [
			{
				app: 'minimed-mobile',
				note: 'Shows what the pump receives. It does not read the sensor.',
				sources: [
					{ label: 'MiniMed 780G user guide', url: 'https://www.minimed.com/content/dam/documents/user-guides/us/en-us/minimed-780g-system-user-guide.pdf' },
					{ label: 'MiniMed Mobile app', url: 'https://www.minimed.com/en-us/support/product-support/780g/minimed-mobile-app' }
				]
			}
		],
		compat: {
			loop: { status: 'no', note: 'Closed system.', link: LOOP_CGM },
			trio: { status: 'no', note: 'Closed system.', link: TRIO_CGM },
			aaps: { status: 'no', note: 'Not accessible to DIY systems.', link: AAPS_CGM }
		},
		sources: [{ label: 'Medtronic Australia, NDSS', url: 'https://www.medtronic-diabetes.com.au/ndss' }]
	},
	{
		id: 'simplera-sync',
		kind: 'sensor',
		name: 'Simplera Sync',
		maker: 'Medtronic',
		image: 'simplera-sync',
		imageCredit: 'Image © Medtronic (medtronic.com)',
		blurb:
			'A real-time, disposable all-in-one continuous glucose monitor worn for 7 days. It is factory calibrated, warms up in 2 hours, uses a two-step insertion, and reports readings every 5 minutes to the MiniMed 780G.',
		specs: { Calibration: 'Factory', Wear: '7 days', Connectivity: 'Bluetooth LE', Warmup: '2 hours' },
		apps: [
			{
				app: 'minimed-mobile',
				note: 'Shows what the pump receives. It does not read the sensor.',
				sources: [
					{ label: 'MiniMed 780G with Simplera Sync user guide', url: 'https://www.minimed.com/content/dam/documents/en-us/minimed-780g-simplera-sync.pdf' },
					{ label: 'MiniMed Mobile app', url: 'https://www.minimed.com/en-us/support/product-support/780g/minimed-mobile-app' }
				]
			}
		],
		compat: {
			loop: { status: 'no', note: 'Closed system.', link: LOOP_CGM },
			trio: { status: 'no', note: 'Closed system.', link: TRIO_CGM },
			aaps: { status: 'no', note: 'Not accessible to DIY systems.', link: AAPS_CGM }
		},
		sources: [
			{
				label: 'Medtronic, Simplera Sync FDA approval',
				url: 'https://news.medtronic.com/2025-04-18-New-Simplera-Sync-TM-sensor-for-the-MiniMed-TM-780G-System-now-FDA-approved'
			}
		]
	},
	{
		id: 'eversense-e3',
		kind: 'sensor',
		name: 'Eversense E3',
		maker: 'Senseonics',
		blurb:
			'An implanted continuous glucose monitor. A trained health professional inserts the sensor under the skin of the upper arm for up to 180 days, and a removable rechargeable smart transmitter worn over it reports a glucose value every 5 minutes over Bluetooth and vibrates on the body for alerts.',
		specs: { Calibration: 'Daily fingerstick (twice daily for the first 21 days)', Wear: '180 days', Connectivity: 'Bluetooth LE', Warmup: '24 hours' },
		apps: [{ app: 'eversense-e3-app', sources: [EVERSENSE_COMPAT] }, XDRIP_EVERSENSE],
		compat: {
			loop: { status: 'yes', note: 'Native, reads the smart transmitter. Loop 3.14.2 and later.', link: LOOP_CGM },
			trio: { status: 'partial', note: 'Open beta, on the dev branch only.', link: TRIO_CGM },
			aaps: { status: 'yes', note: 'Via xDrip+ with the ESEL companion app, or a patched Eversense app.', link: AAPS_EVERSENSE }
		},
		sources: [
			{ label: 'Eversense E3 resources (Senseonics)', url: 'https://www.eversensecgm.com/resources-e3/' },
			{ label: 'AndroidAPS, Eversense', url: AAPS_EVERSENSE }
		]
	},
	{
		id: 'eversense-365',
		kind: 'sensor',
		name: 'Eversense 365',
		maker: 'Senseonics',
		blurb:
			'An implanted continuous glucose monitor worn for a full year. A trained health professional inserts the sensor under the skin of the upper arm, and a removable rechargeable smart transmitter worn over it reports a glucose value every 5 minutes over Bluetooth and vibrates on the body for alerts. After the first 13 days it needs one fingerstick calibration a week.',
		specs: { Calibration: 'Weekly fingerstick (daily for the first 13 days)', Wear: '365 days', Connectivity: 'Bluetooth LE', Warmup: '24 hours' },
		apps: [{ app: 'eversense-365-app', sources: [EVERSENSE_COMPAT] }, XDRIP_EVERSENSE],
		compat: {
			loop: { status: 'yes', note: 'Native, reads the smart transmitter. Loop 3.14.2 and later.', link: LOOP_CGM },
			trio: { status: 'partial', note: 'Open beta, on the dev branch only.', link: TRIO_CGM },
			aaps: { status: 'yes', note: 'Via xDrip+ with the ESEL companion app, or a patched Eversense app.', link: AAPS_EVERSENSE }
		},
		sources: [
			{ label: 'Eversense 365 (Senseonics)', url: 'https://www.eversensecgm.com/eversense-365/' },
			{
				label: 'Senseonics, European launch of Eversense 365',
				url: 'https://www.globenewswire.com/news-release/2026/04/24/3280686/0/en/Senseonics-Announces-European-Launch-of-Eversense-365-The-World-s-First-and-Only-One-Year-CGM-System.html'
			}
		]
	}
] as const satisfies readonly Device[];
