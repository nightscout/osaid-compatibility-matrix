import type { Caution, CompatRoute, Device, DeviceApp } from '../types';

// Authoritative open-source project docs, reused as per-pairing citations.
const LOOP_CGM = 'https://loopkit.github.io/loopdocs/intro/cgm/';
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

const XDRIP_COMPANION_SRC = {
	label: 'xDrip, the apps whose notifications it reads',
	url: 'https://github.com/NightscoutFoundation/xDrip/blob/c3c833a178e46cad3314f0af8088544e956bb124/app/src/main/java/com/eveningoutpost/dexdrip/services/UiBasedCollector.java'
};

const XDRIP_EVERSENSE = {
	app: 'xdrip',
	note: 'Reads the notifications of the Eversense app on the same phone. It does not read the transmitter.',
	sources: [{ label: 'AndroidAPS, Eversense', url: AAPS_EVERSENSE }, XDRIP_COMPANION_SRC]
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

// The pages and code that the routes cite, pinned to the commit that was read.
const LOOPDOCS = 'https://github.com/LoopKit/loopdocs/blob/3017063689a10cc4d7ef1160ccb475404a9bb863/docs';
const TRIODOCS = 'https://github.com/nightscout/trio-docs/blob/eab7471e38b58d1dc9649c20cbf83788309db395/docs';
const AAPSDOCS = 'https://github.com/openaps/AndroidAPSdocs/blob/78a7fa1ebd8a7d59d2871bf003a80447350b44b4/docs/EN';
const AAPS_DEV41 = 'https://github.com/nightscout/AndroidAPS/blob/55e21a2a17c45fd59d5ccfce5fe322cd2d907e5a';

const LOOP_CGM_SRC = { label: 'LoopDocs, compatible CGM', url: `${LOOPDOCS}/intro/cgm.md` };
const LOOP_FAQ_SRC = { label: 'LoopDocs, CGM FAQs', url: `${LOOPDOCS}/faqs/cgm-faqs.md` };
const LOOP_DEXCOM_G6_SRC = { label: 'LoopDocs, add a Dexcom G5, G6 or ONE', url: `${LOOPDOCS}/setup/add-cgm.md#dexcom-g5-g6-one` };
const LOOP_DEXCOM_G7_SRC = { label: 'LoopDocs, add a Dexcom G7 or ONE+', url: `${LOOPDOCS}/setup/add-cgm.md#dexcom-g7-or-one` };
const LOOP_LIBRE_SRC = { label: 'LoopDocs, add a Libre', url: `${LOOPDOCS}/setup/add-cgm.md#libre` };
const LOOP_EVERSENSE_SRC = { label: 'LoopDocs, add an Eversense', url: `${LOOPDOCS}/setup/add-cgm.md#eversense-e3365` };
const LOOP_EVERSENSE_SINCE = { label: 'LoopDocs, status for Eversense support', url: `${LOOPDOCS}/version/development.md#status-for-eversense-support` };
const TRIO_CGM_SRC = { label: 'Trio docs, compatible CGM', url: `${TRIODOCS}/install/build/requirements/devices/cgm.md` };
const TRIO_SETUP_SRC = { label: 'Trio docs, CGM setup', url: `${TRIODOCS}/configuration/settings/devices/cgm.md` };
const TRIO_1_0 = { label: 'Trio 1.0 release notes', url: 'https://github.com/nightscout/Trio/releases/tag/v1.0' };
const TRIO_1_1 = { label: 'Trio 1.1.0 release notes', url: 'https://github.com/nightscout/Trio/releases/tag/v1.1.0' };
const AAPS_CGM_SRC = { label: 'AndroidAPS, compatible CGMs', url: `${AAPSDOCS}/Getting-Started/CompatiblesCgms.md` };
const AAPS_G6_SRC = { label: 'AndroidAPS, Dexcom G6 and ONE', url: `${AAPSDOCS}/CompatibleCgms/DexcomG6.md` };
const AAPS_G7_SRC = { label: 'AndroidAPS, Dexcom G7, ONE+ and Stelo', url: `${AAPSDOCS}/CompatibleCgms/DexcomG7.md` };
const AAPS_LIBRE2_SRC = { label: 'AndroidAPS, FreeStyle Libre 2 and 2+', url: `${AAPSDOCS}/CompatibleCgms/Libre2.md` };
const AAPS_LIBRE2_XDRIP_SRC = { label: 'AndroidAPS, Libre 2 with xDrip+', url: `${AAPSDOCS}/CompatibleCgms/Libre2MinimalL00per.md` };
const AAPS_LIBRE3_SRC = { label: 'AndroidAPS, FreeStyle Libre 3 and 3+', url: `${AAPSDOCS}/CompatibleCgms/Libre3.md` };
const AAPS_JUGGLUCO_SRC = { label: 'AndroidAPS, Juggluco', url: `${AAPSDOCS}/CompatibleCgms/Juggluco.md` };
const AAPS_EVERSENSE_SRC = { label: 'AndroidAPS, Eversense', url: `${AAPSDOCS}/CompatibleCgms/Eversense.md` };

/** Support that no release has. Move a route to 'released' when one does. */
const LOOP_DEV = { release: 'development', build: { branch: 'dev', version: '3.17.0' } } as const;
const AAPS_DEV = { release: 'development', build: { branch: 'dev41', version: '4.1.0-dev-a' } } as const;
const AAPS_DEV_VERSION = {
	label: 'AndroidAPS dev41, version',
	url: `${AAPS_DEV41}/buildSrc/src/main/kotlin/Versions.kt#L8`
};

const NOTIFICATION_READER = 'AndroidAPS reads the value from the notification of this app (Notification Reader).';
const XDRIP_COMPANION = 'xDrip+ reads the notifications of this app (Companion App).';

// Loop

const LOOP_LIBRE_DEV = {
	from: 'device',
	...LOOP_DEV,
	note: 'The first pairing of a Gen 2 sensor needs the internet.',
	sources: [LOOP_CGM_SRC, LOOP_LIBRE_SRC],
	cautions: [
		{
			affects: ['maker-app', 'maker-alarms'],
			text: 'Bluetooth stays off for the Libre app, so it cannot give glucose alarms.',
			sources: [LOOP_LIBRE_SRC]
		}
	]
} as const satisfies CompatRoute;

const LOOP_LIBRE_LINKUP = {
	from: 'server',
	server: 'libre',
	through: ['xdrip4ios'],
	release: 'released',
	customBuild: true,
	note: 'Needs a customized build of Loop, an own build of xDrip4iOS, and the internet.',
	sources: [LOOP_FAQ_SRC]
} as const satisfies CompatRoute;

const LOOP_LIBRE2_EU = [
	{
		from: 'device',
		release: 'released',
		since: '3.4',
		note: 'Gen 1 sensors only. Serial numbers that start with 303 need Loop 3.14.14 or later.',
		sources: [LOOP_CGM_SRC, LOOP_FAQ_SRC, LOOP_LIBRE_SRC, { label: 'LoopDocs, releases', url: `${LOOPDOCS}/version/releases.md` }],
		cautions: LOOP_LIBRE_DEV.cautions
	},
	{ ...LOOP_LIBRE_DEV, note: 'Gen 1 and Gen 2 sensors. The first pairing of a Gen 2 sensor needs the internet.' }
] as const satisfies readonly CompatRoute[];

/** The same as Libre 2, but later releases brought the newer European Libre 2 Plus sensors. */
const LOOP_LIBRE2_PLUS_EU = [
	{
		...LOOP_LIBRE2_EU[0],
		note: 'Gen 1 sensors only. Newer sensors need a later release: 3.4.3, 3.6.4, and 3.14.14 for serial numbers that start with 303.'
	},
	LOOP_LIBRE2_EU[1]
] as const satisfies readonly CompatRoute[];

const LOOP_EVERSENSE = [
	{
		from: 'device',
		release: 'released',
		since: '3.14.2',
		sources: [LOOP_CGM_SRC, LOOP_EVERSENSE_SINCE],
		cautions: [
			{
				affects: ['maker-app'],
				text: 'The transmitter connects to one app at a time, Loop or the Eversense app.',
				sources: [LOOP_EVERSENSE_SRC]
			}
		]
	}
] as const satisfies readonly CompatRoute[];

const LOOP_G7_DIRECT = {
	from: 'device',
	...LOOP_DEV,
	note: 'Paired with the 4-digit code of the sensor, without the Dexcom app.',
	sources: [LOOP_DEXCOM_G7_SRC]
} as const satisfies CompatRoute;

// Trio

const TRIO_G7_DIRECT = {
	from: 'device',
	release: 'released',
	since: '1.1.0',
	note: 'Paired with the 4-digit code of the sensor. Trio can upload to Dexcom Share if the person signs in.',
	sources: [TRIO_CGM_SRC, TRIO_SETUP_SRC, TRIO_1_1],
	cautions: [
		{
			affects: ['maker-app', 'maker-alarms'],
			text: 'The Dexcom app must be removed from the phone, so its alerts do not reach the person.',
			sources: [TRIO_CGM_SRC, TRIO_SETUP_SRC]
		},
		{
			affects: ['maker-sharing'],
			text: 'Dexcom Clarity gets no readings. Dexcom Follow gets them only if the upload to Dexcom Share is set up in Trio.',
			sources: [TRIO_SETUP_SRC]
		}
	]
} as const satisfies CompatRoute;

const TRIO_LIBRE2_CAUTION = {
	affects: ['maker-app', 'maker-alarms'],
	text: 'Bluetooth stays off for the Libre app while Trio reads the sensor, so the alarms of the Libre app do not reach the person.',
	sources: [TRIO_SETUP_SRC]
} as const satisfies Caution;

const TRIO_LIBRE2 = {
	from: 'device',
	release: 'released',
	since: '1.1.0',
	note: 'Less tested than European sensors. The first pairing needs the internet. Needs a paid Apple developer account.',
	sources: [TRIO_CGM_SRC, TRIO_1_1],
	cautions: [TRIO_LIBRE2_CAUTION]
} as const satisfies CompatRoute;

const TRIO_LIBRE2_EU = {
	from: 'device',
	release: 'released',
	note: 'Serial numbers that start with 303 need Trio 1.1.0 or later. Needs a paid Apple developer account.',
	sources: [TRIO_CGM_SRC, TRIO_1_1],
	cautions: [TRIO_LIBRE2_CAUTION]
} as const satisfies CompatRoute;

// AndroidAPS. No release reads a sensor itself. Another app always passes the readings on.

const AAPS_DIRECT_G7 = {
	from: 'device',
	...AAPS_DEV,
	note: 'A new sensor needs pairing certificates that AndroidAPS does not contain. The person scans them once as a QR code. The project has run the current version of the driver only against an emulator.',
	sources: [
		{
			label: 'AndroidAPS dev41, Dexcom G7 and ONE+ source',
			url: `${AAPS_DEV41}/plugins/source/dexcomg7/src/commonMain/kotlin/app/aaps/plugins/dexcomg7/DexcomG7Plugin.kt#L84-L86`
		},
		{
			label: 'AndroidAPS dev41, pairing certificates',
			url: `${AAPS_DEV41}/plugins/source/dexcomg7/src/androidMain/res/values/strings.xml#L208`
		},
		{
			label: 'AndroidAPS dev41, test notes for Dexcom G7 and ONE+',
			url: `${AAPS_DEV41}/_docs/CGM_DRIVER_ACCEPTANCE.md#L273-L274`
		},
		AAPS_DEV_VERSION
	],
	cautions: [
		{
			affects: ['maker-app'],
			text: 'The sensor talks to one app at a time. It is not certain that the Dexcom app can use the sensor again afterwards.',
			sources: [
				{
					label: 'AndroidAPS dev41, other sensor apps',
					url: `${AAPS_DEV41}/plugins/source/dexcomg7/src/androidMain/res/values/strings.xml#L194`
				}
			]
		}
	]
} as const satisfies CompatRoute;

const AAPS_DIRECT_LIBRE2 = {
	from: 'device',
	...AAPS_DEV,
	note: 'The project has tested it with a real sensor only on a European Libre 2 Plus with Gen 1 security.',
	sources: [
		{
			label: 'AndroidAPS dev41, Libre 2 and 2 Plus source',
			url: `${AAPS_DEV41}/plugins/source/libre2/src/androidMain/res/values/strings.xml#L3-L4`
		},
		{
			label: 'AndroidAPS dev41, test notes for Libre 2',
			url: `${AAPS_DEV41}/_docs/CGM_DRIVER_ACCEPTANCE.md#L305-L315`
		},
		AAPS_DEV_VERSION
	],
	cautions: [
		{
			affects: ['maker-app'],
			text: 'The Libre app, a reader or another phone loses its Bluetooth link to the sensor.',
			sources: [
				{
					label: 'AndroidAPS dev41, other apps and the sensor',
					url: `${AAPS_DEV41}/plugins/source/libre2/src/androidMain/res/values/strings.xml#L37`
				}
			]
		}
	]
} as const satisfies CompatRoute;

const AAPS_DIRECT_EVERSENSE = {
	from: 'device',
	...AAPS_DEV,
	sources: [
		{ label: 'AndroidAPS dev41, Eversense guide', url: `${AAPS_DEV41}/plugins/source/eversense/README.md` },
		AAPS_DEV_VERSION
	],
	cautions: [
		{
			affects: ['maker-app'],
			text: 'The Eversense app does the first setup and is then force stopped. One app at a time can be connected to the transmitter.',
			sources: [
				{
					label: 'AndroidAPS dev41, before the pairing',
					url: `${AAPS_DEV41}/plugins/source/eversense/src/androidMain/res/values/strings.xml#L107-L108`
				}
			]
		}
	]
} as const satisfies CompatRoute;

const AAPS_XDRIP_G7 = {
	from: 'app',
	through: ['xdrip'],
	release: 'released',
	sources: [AAPS_CGM_SRC, AAPS_G7_SRC],
	cautions: [
		{
			affects: ['maker-app'],
			text: 'The Dexcom app is uninstalled, because one app at a time can connect to the sensor.',
			sources: [AAPS_G7_SRC]
		}
	]
} as const satisfies CompatRoute;

const AAPS_JUGGLUCO_G7 = {
	from: 'app',
	through: ['juggluco'],
	release: 'released',
	note: 'Needs Juggluco 9.0 or later.',
	sources: [AAPS_CGM_SRC, AAPS_G7_SRC],
	cautions: [
		{
			affects: ['maker-app'],
			text: 'The app that was connected to the sensor before is uninstalled or force stopped.',
			sources: [AAPS_G7_SRC]
		}
	]
} as const satisfies CompatRoute;

const AAPS_JUGGLUCO_LIBRE2 = [
	{ from: 'app', through: ['juggluco'], release: 'released', sources: [AAPS_CGM_SRC, AAPS_JUGGLUCO_SRC] },
	{ from: 'app', through: ['juggluco', 'xdrip'], release: 'released', sources: [AAPS_CGM_SRC, AAPS_JUGGLUCO_SRC] }
] as const satisfies readonly CompatRoute[];

const AAPS_LIBRE2_EU = [
	{
		from: 'app',
		through: ['xdrip'],
		release: 'released',
		note: 'xDrip+ connects to European sensors only.',
		sources: [AAPS_CGM_SRC, AAPS_LIBRE2_SRC],
		cautions: [
			{
				affects: ['maker-app'],
				text: 'The Libre app is closed or uninstalled after the start of the sensor, because it can take over the Bluetooth connection.',
				sources: [AAPS_LIBRE2_XDRIP_SRC]
			},
			{
				affects: ['maker-sharing'],
				text: 'LibreView gets no readings automatically.',
				sources: [AAPS_LIBRE2_XDRIP_SRC]
			}
		]
	},
	...AAPS_JUGGLUCO_LIBRE2,
	AAPS_DIRECT_LIBRE2
] as const satisfies readonly CompatRoute[];

const AAPS_LIBRE3_CAUTION = {
	affects: ['maker-app'],
	text: 'The Libre 3 app is force stopped before Juggluco takes over a sensor that it was reading.',
	sources: [AAPS_LIBRE3_SRC]
} as const satisfies Caution;

const ESEL_NOTE = 'ESEL reads the notifications of this app. The source in AndroidAPS is MM640g.';
const ESEL_SRC = {
	label: 'ESEL, the apps whose notifications it reads',
	url: 'https://github.com/BernhardRo/Esel/blob/059c4c57e6a1389a4180e60aa38485d3da2c744d/app/src/main/java/esel/esel/esel/datareader/EsNotificationListener.java#L30-L34'
};
const ESEL_PATCHED_SRC = {
	label: 'ESEL, the patched app that it reads',
	url: 'https://github.com/BernhardRo/Esel/blob/059c4c57e6a1389a4180e60aa38485d3da2c744d/app/src/main/java/esel/esel/esel/datareader/Datareader.java#L27-L28'
};

/**
 * Global CGM catalog. As with pumps, open-source support is a software fact
 * stated once here. The Libre 2 family carries a regional split: released Loop
 * and xDrip+ pair directly with the European build only. That difference is
 * modelled as a variant, not a duplicated device.
 *
 * `routes` says for each app whether it reads the sensor itself or which app
 * passes the readings on, and whether a release has it. Nightscout as a source,
 * and xDrip4iOS as a source for Trio, work with any sensor that they get, so
 * they are not repeated at each sensor.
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
			loop: {
				status: 'yes',
				note: 'Needs the Dexcom app on the same phone and the transmitter ID.',
				link: LOOP_CGM,
				routes: [
					{ from: 'app', through: ['dexcom-g6-app'], release: 'released', sources: [LOOP_DEXCOM_G6_SRC, LOOP_FAQ_SRC] }
				]
			},
			trio: {
				status: 'yes',
				note: 'Directly, or beside the Dexcom app on the same phone. Both need the transmitter ID.',
				link: TRIO_CGM,
				routes: [
					{
						from: 'device',
						release: 'released',
						since: '1.1.0',
						sources: [TRIO_CGM_SRC, TRIO_SETUP_SRC, TRIO_1_1],
						cautions: [
							{
								affects: ['maker-app', 'maker-alarms'],
								text: 'The Dexcom app must not be connected to the same transmitter, so its alerts do not reach the person.',
								sources: [TRIO_CGM_SRC, TRIO_SETUP_SRC]
							},
							{
								affects: ['maker-sharing'],
								text: 'Trio does not upload to Dexcom Share, so Dexcom Follow and Clarity get no readings.',
								sources: [TRIO_CGM_SRC, TRIO_SETUP_SRC]
							}
						]
					},
					{ from: 'app', through: ['dexcom-g6-app'], release: 'released', note: 'Trio listens to the session that the Dexcom app runs.', sources: [TRIO_CGM_SRC, TRIO_SETUP_SRC] }
				]
			},
			aaps: {
				status: 'yes',
				note: 'Via BYODA, xDrip+ or the Notification Reader.',
				link: AAPS_CGM,
				routes: [
					{ from: 'app', through: ['byoda'], release: 'released', sources: [AAPS_CGM_SRC, AAPS_G6_SRC], cautions: [{ affects: ['maker-app'], text: 'The original Dexcom app is uninstalled.', sources: [AAPS_G6_SRC] }] },
					{ from: 'app', through: ['byoda', 'xdrip'], release: 'released', sources: [AAPS_G6_SRC], cautions: [{ affects: ['maker-app'], text: 'The original Dexcom app is uninstalled.', sources: [AAPS_G6_SRC] }] },
					{
						from: 'app',
						through: ['xdrip'],
						release: 'released',
						sources: [AAPS_CGM_SRC, AAPS_G6_SRC],
						cautions: [
							{
								affects: ['maker-app'],
								text: 'The Dexcom app is uninstalled. It cannot be connected to the transmitter at the same time as xDrip+.',
								sources: [AAPS_G6_SRC]
							}
						]
					},
					{ from: 'app', through: ['dexcom-g6-app', 'xdrip'], release: 'released', note: XDRIP_COMPANION, sources: [AAPS_G6_SRC] },
					{ from: 'app', through: ['dexcom-g6-app'], release: 'released', note: NOTIFICATION_READER, sources: [AAPS_CGM_SRC, AAPS_G6_SRC] }
				]
			}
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
			loop: {
				status: 'yes',
				note: 'Beside the Dexcom G7 app on the same phone. Direct pairing is on the dev branch only.',
				link: LOOP_CGM,
				routes: [
					{ from: 'app', through: ['dexcom-g7-app'], release: 'released', sources: [LOOP_CGM_SRC, LOOP_DEXCOM_G7_SRC] },
					LOOP_G7_DIRECT
				]
			},
			trio: {
				status: 'yes',
				note: 'Directly, or beside the Dexcom G7 app on the same phone.',
				link: TRIO_CGM,
				routes: [
					TRIO_G7_DIRECT,
					{ from: 'app', through: ['dexcom-g7-app'], release: 'released', sources: [TRIO_CGM_SRC, TRIO_SETUP_SRC] }
				]
			},
			aaps: {
				status: 'yes',
				note: 'Via BYODA, xDrip+, Juggluco or the Notification Reader.',
				link: AAPS_G7,
				routes: [
					{ from: 'app', through: ['byoda'], release: 'released', sources: [AAPS_CGM_SRC, AAPS_G7_SRC], cautions: [{ affects: ['maker-app'], text: 'The original Dexcom app is uninstalled.', sources: [AAPS_G7_SRC] }] },
					AAPS_XDRIP_G7,
					AAPS_JUGGLUCO_G7,
					{ ...AAPS_JUGGLUCO_G7, through: ['juggluco', 'xdrip'], sources: [AAPS_JUGGLUCO_SRC, AAPS_G7_SRC] },
					{ from: 'app', through: ['dexcom-g7-app', 'xdrip'], release: 'released', note: XDRIP_COMPANION, sources: [AAPS_G7_SRC] },
					{ from: 'app', through: ['dexcom-g7-app'], release: 'released', note: NOTIFICATION_READER, sources: [AAPS_CGM_SRC, AAPS_G7_SRC] },
					AAPS_DIRECT_G7
				]
			}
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
			loop: {
				status: 'yes',
				note: 'Beside the Dexcom ONE+ app on the same phone. Direct pairing is on the dev branch only.',
				link: LOOP_CGM,
				routes: [
					{ from: 'app', through: ['dexcom-one-plus-app'], release: 'released', sources: [LOOP_CGM_SRC, LOOP_DEXCOM_G7_SRC] },
					LOOP_G7_DIRECT
				]
			},
			trio: {
				status: 'yes',
				note: 'Directly, or beside the Dexcom ONE+ app on the same phone.',
				link: TRIO_CGM,
				routes: [
					TRIO_G7_DIRECT,
					{ from: 'app', through: ['dexcom-one-plus-app'], release: 'released', sources: [TRIO_CGM_SRC, TRIO_SETUP_SRC] }
				]
			},
			aaps: {
				status: 'yes',
				note: 'Via xDrip+, Juggluco or the Notification Reader.',
				link: AAPS_G7,
				routes: [
					AAPS_XDRIP_G7,
					AAPS_JUGGLUCO_G7,
					{ from: 'app', through: ['dexcom-one-plus-app', 'xdrip'], release: 'released', note: XDRIP_COMPANION, sources: [AAPS_G7_SRC] },
					{ from: 'app', through: ['dexcom-one-plus-app'], release: 'released', note: NOTIFICATION_READER, sources: [AAPS_CGM_SRC, AAPS_G7_SRC] },
					AAPS_DIRECT_G7
				]
			}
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
		// Family default = the build sold outside Europe. The European build is a variant below.
		compat: {
			loop: {
				status: 'partial',
				note: 'Through LibreLinkUp, with a customized build and the internet. Direct pairing is on the dev branch only.',
				link: LOOP_CGM_FAQ,
				routes: [
					LOOP_LIBRE_LINKUP,
					LOOP_LIBRE_DEV
				]
			},
			trio: {
				status: 'yes',
				note: 'Directly, since Trio 1.1.0. Less tested than the European build.',
				link: TRIO_CGM,
				routes: [TRIO_LIBRE2]
			},
			aaps: {
				status: 'yes',
				note: 'Via Juggluco, with or without xDrip+. xDrip+ connects itself to the European build only.',
				link: AAPS_LIBRE2,
				routes: [...AAPS_JUGGLUCO_LIBRE2, AAPS_DIRECT_LIBRE2]
			}
		},
		variants: [
			{
				id: 'eu',
				name: 'European build',
				apps: LIBRE2_EU_APPS,
				compat: {
					loop: {
						status: 'yes',
						note: 'Directly, Gen 1 sensors only. Gen 2 is on the dev branch only.',
						link: LOOP_CGM,
						routes: LOOP_LIBRE2_EU
					},
					trio: {
						status: 'yes',
						note: 'Via Libre 2 Direct pairing.',
						link: TRIO_CGM,
						routes: [TRIO_LIBRE2_EU]
					},
					aaps: {
						status: 'yes',
						note: 'Via xDrip+ direct BLE, or Juggluco with or without xDrip+.',
						link: AAPS_LIBRE2,
						routes: AAPS_LIBRE2_EU
					}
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
			loop: {
				status: 'partial',
				note: 'Through LibreLinkUp, with a customized build and the internet. Direct pairing is on the dev branch only.',
				link: LOOP_CGM_FAQ,
				routes: [
					LOOP_LIBRE_LINKUP,
					LOOP_LIBRE_DEV
				]
			},
			trio: {
				status: 'yes',
				note: 'Directly, since Trio 1.1.0. Less tested than the European build.',
				link: TRIO_CGM,
				routes: [TRIO_LIBRE2]
			},
			aaps: {
				status: 'yes',
				note: 'Via Juggluco, with or without xDrip+. xDrip+ connects itself to the European build only.',
				link: AAPS_LIBRE2,
				routes: [...AAPS_JUGGLUCO_LIBRE2, AAPS_DIRECT_LIBRE2]
			}
		},
		variants: [
			{
				id: 'eu',
				name: 'European build',
				apps: LIBRE2_EU_APPS,
				compat: {
					loop: {
						status: 'yes',
						note: 'Directly, Gen 1 sensors only. Gen 2 is on the dev branch only.',
						link: LOOP_CGM,
						routes: LOOP_LIBRE2_PLUS_EU
					},
					trio: {
						status: 'yes',
						note: 'Via Libre 2 Direct pairing.',
						link: TRIO_CGM,
						routes: [TRIO_LIBRE2_EU]
					},
					aaps: {
						status: 'yes',
						note: 'Via xDrip+ direct BLE, or Juggluco with or without xDrip+.',
						link: AAPS_LIBRE2,
						routes: AAPS_LIBRE2_EU
					}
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
			loop: {
				status: 'partial',
				note: 'Through LibreLinkUp, with a customized build and the internet. Direct pairing is on the dev branch only.',
				link: LOOP_CGM_FAQ,
				routes: [
					LOOP_LIBRE_LINKUP,
					{ from: 'device', ...LOOP_DEV, sources: [LOOP_CGM_SRC, LOOP_LIBRE_SRC] }
				]
			},
			trio: {
				status: 'yes',
				note: 'Directly. The sensor must be started in Trio, not in the Libre app.',
				link: TRIO_CGM,
				routes: [
					{
						from: 'device',
						release: 'released',
						since: '1.0',
						note: 'Labelled as beta in 1.0, and no longer in 1.1.0. Needs a paid Apple developer account.',
						sources: [TRIO_CGM_SRC, TRIO_1_0, TRIO_1_1],
						cautions: [
							{
								affects: ['maker-app', 'maker-alarms'],
								text: 'The Libre app can no longer read a sensor that Trio started, so its low and high glucose alarms are not active.',
								sources: [TRIO_CGM_SRC, TRIO_SETUP_SRC]
							},
							{
								affects: ['maker-sharing'],
								text: 'LibreLinkUp and LibreView are not accessible.',
								sources: [TRIO_CGM_SRC]
							}
						]
					}
				]
			},
			aaps: {
				status: 'yes',
				note: 'Via Juggluco, with or without xDrip+.',
				link: AAPS_LIBRE3,
				routes: [
					{ from: 'app', through: ['juggluco'], release: 'released', sources: [AAPS_CGM_SRC, AAPS_LIBRE3_SRC], cautions: [AAPS_LIBRE3_CAUTION] },
					{ from: 'app', through: ['juggluco', 'xdrip'], release: 'released', sources: [AAPS_CGM_SRC, AAPS_LIBRE3_SRC], cautions: [AAPS_LIBRE3_CAUTION] }
				]
			}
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
			aaps: { status: 'no', note: 'The AndroidAPS list does not name this sensor. It has a general entry for Medtronic apps that show glucose in a notification (Notification Reader).', link: AAPS_CGM }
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
			aaps: { status: 'no', note: 'The AndroidAPS list does not name this sensor. It has a general entry for Medtronic apps that show glucose in a notification (Notification Reader).', link: AAPS_CGM }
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
			loop: {
				status: 'yes',
				note: 'Native, reads the smart transmitter. Loop 3.14.2 and later.',
				link: LOOP_CGM,
				routes: LOOP_EVERSENSE
			},
			trio: {
				status: 'yes',
				note: 'Native, reads the smart transmitter. Trio 1.0 and later.',
				link: TRIO_CGM,
				routes: [
					{
						from: 'device',
						release: 'released',
						since: '1.0',
						sources: [TRIO_CGM_SRC, TRIO_1_0],
						cautions: [{ affects: ['maker-app'], text: 'The transmitter is disconnected from the Eversense app before it is added to Trio.', sources: [TRIO_SETUP_SRC] }]
					}
				]
			},
			aaps: {
				status: 'yes',
				note: 'Via ESEL or xDrip+.',
				// No Notification Reader here: the AndroidAPS page for Eversense names only the Eversense 365 app for it.
				link: AAPS_EVERSENSE,
				routes: [
					{ from: 'app', through: ['eversense-e3-app', 'esel'], release: 'released', note: ESEL_NOTE, sources: [AAPS_EVERSENSE_SRC, ESEL_SRC] },
					{
						from: 'app',
						through: ['eversense-patched', 'esel'],
						release: 'released',
						note: 'ESEL gets the readings from the patched app. The source in AndroidAPS is MM640g.',
						sources: [AAPS_EVERSENSE_SRC, ESEL_PATCHED_SRC],
						cautions: [
							{
								affects: ['maker-app'],
								text: 'The Eversense app is uninstalled before the patched copy is installed. Its local history older than one week is lost.',
								sources: [AAPS_EVERSENSE_SRC]
							}
						]
					},
					{ from: 'app', through: ['eversense-e3-app', 'xdrip'], release: 'released', note: XDRIP_COMPANION, sources: [AAPS_CGM_SRC, AAPS_EVERSENSE_SRC] },
					{ ...AAPS_DIRECT_EVERSENSE, note: 'The test notes of the project name no real E3.', sources: [...AAPS_DIRECT_EVERSENSE.sources, { label: 'AndroidAPS dev41, test notes for Eversense', url: `${AAPS_DEV41}/_docs/CGM_DRIVER_ACCEPTANCE.md#L258-L260` }] }
				]
			}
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
		apps: [{ app: 'eversense-365-app', sources: [EVERSENSE_COMPAT] }, {
			...XDRIP_EVERSENSE,
			note: 'Reads the notifications of the Eversense app on the same phone. It does not read the transmitter. Its code names only the US version of the Eversense 365 app.'
		}],
		compat: {
			loop: {
				status: 'yes',
				note: 'Native, reads the smart transmitter. Loop 3.14.2 and later.',
				link: LOOP_CGM,
				routes: LOOP_EVERSENSE
			},
			trio: {
				status: 'yes',
				note: 'Native, reads the smart transmitter. Trio 1.0 and later.',
				link: TRIO_CGM,
				routes: [
					{
						from: 'device',
						release: 'released',
						since: '1.0',
						note: 'The first login needs an Eversense account and the internet.',
						sources: [TRIO_CGM_SRC, TRIO_1_0],
						cautions: [{ affects: ['maker-app'], text: 'The transmitter cannot connect to the Eversense app and Trio at the same time.', sources: [TRIO_SETUP_SRC] }]
					}
				]
			},
			aaps: {
				status: 'yes',
				note: 'Via ESEL, xDrip+ or the Notification Reader.',
				link: AAPS_EVERSENSE,
				routes: [
					{ from: 'app', through: ['eversense-365-app', 'esel'], release: 'released', note: ESEL_NOTE, sources: [AAPS_EVERSENSE_SRC, ESEL_SRC] },
					{ from: 'app', through: ['eversense-365-app', 'xdrip'], release: 'released', note: 'xDrip+ reads the notifications of this app (Companion App). Its code names only the US version of the app.', sources: [AAPS_EVERSENSE_SRC, XDRIP_COMPANION_SRC] },
					{ from: 'app', through: ['eversense-365-app'], release: 'released', note: NOTIFICATION_READER, sources: [AAPS_CGM_SRC, AAPS_EVERSENSE_SRC] },
					{ ...AAPS_DIRECT_EVERSENSE, note: 'The first registration needs an Eversense account and the internet. The test notes name a real sensor only with an iPhone, and no readings on Android.', sources: [...AAPS_DIRECT_EVERSENSE.sources, { label: 'AndroidAPS dev41, test notes for Eversense', url: `${AAPS_DEV41}/_docs/CGM_DRIVER_ACCEPTANCE.md#L259-L262` }] }
				]
			}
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
