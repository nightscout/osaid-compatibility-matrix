import type { CompatRoute, Device } from '../types';

// Authoritative open-source project docs, reused as per-pairing citations.
const LOOP_PUMP = 'https://loopkit.github.io/loopdocs/intro/pump/';
const LOOP_OMNIPOD = 'https://loopkit.github.io/loopdocs/faqs/omnipod-faqs/';
const OMNIPOD_FIVE_OSS = 'https://nightscout.github.io/omnipod-five/';
const TRIO_PUMP = 'https://triodocs.org/install/build/requirements/devices/pump/';
const AAPS_PUMPS = 'https://androidaps.readthedocs.io/en/latest/Getting-Started/CompatiblePumps.html';
const AAPS_DANA = 'https://androidaps.readthedocs.io/en/latest/CompatiblePumps/DanaRS-Insulin-Pump.html';
const AAPS_DANAR = 'https://androidaps.readthedocs.io/en/latest/CompatiblePumps/DanaR-Insulin-Pump.html';
const AAPS_INSIGHT = 'https://androidaps.readthedocs.io/en/latest/CompatiblePumps/Accu-Chek-Insight-Pump.html';
const AAPS_EROS = 'https://androidaps.readthedocs.io/en/latest/CompatiblePumps/OmnipodEros.html';
const AAPS_FUTURE =
	'https://androidaps.readthedocs.io/en/latest/CompatiblePumps/Future-possible-Pump-Drivers.html';

// The pages and code that the routes cite, pinned to the commit that was read.
const LOOPDOCS = 'https://github.com/LoopKit/loopdocs/blob/3017063689a10cc4d7ef1160ccb475404a9bb863/docs';
const LOOP_PUMP_SRC = { label: 'LoopDocs, compatible pumps', url: `${LOOPDOCS}/intro/pump.md` };
const TRIO_MOBI_SRC = {
	label: 'Trio docs, Tandem Mobi',
	url: 'https://github.com/nightscout/trio-docs/blob/eab7471e38b58d1dc9649c20cbf83788309db395/docs/install/build/requirements/devices/pump.md#tandem-mobi'
};
const LOOP_VERSIONS = `${LOOPDOCS}/version/development.md`;

/** In the releases again since 3.14.15. Loop 3.8.0 had it too, and it was removed again. */
const LOOP_DANA_ROUTE = {
	from: 'device',
	release: 'released',
	since: '3.14.15',
	sources: [LOOP_PUMP_SRC, { label: 'LoopDocs, status for Dana support', url: `${LOOP_VERSIONS}#status-for-dana-support` }]
} as const satisfies CompatRoute;

const MYLIFE_CLOUD_END = {
	label: 'mylife Cloud phase-out',
	url: 'https://www.mylife-diabetescare.com/en/products/therapy-management/mylife-digital/mylife-cloud-phase-out'
};

/**
 * Global pump catalog. Compatibility here is the open-source software fact
 * (does Loop, Trio or AndroidAPS have a driver), independent of country.
 * Availability and funding are layered on per-country in countries/.
 * Statuses and notes are sourced; see each entry's links and sources.
 *
 * `as const` preserves each id as a literal so the catalog's `DeviceId` union
 * (in types.ts) mirrors this list exactly; `satisfies` still type-checks each
 * entry against `Device`.
 */
export const pumps = [
	{
		id: 'omnipod-dash',
		kind: 'pump',
		name: 'Omnipod DASH',
		maker: 'Insulet',
		form: 'Tubeless patch',
		image: 'omnipod-dash',
		imageCredit: 'Image © Insulet (omnipod.com)',
		blurb:
			'A tubeless patch pump that holds up to 200 units of U-100 insulin per pod and delivers for up to 72 hours, plus an 8-hour grace period. It is controlled over Bluetooth Low Energy by its Personal Diabetes Manager (PDM); an open-source app stands in for the PDM.',
		specs: { Connectivity: 'Bluetooth LE', Controller: 'PDM (replaced by the loop app)', Reservoir: '200 U', Format: 'Tubeless patch', Wear: '72 h + 8 h grace' },
		cloudAccounts: [
			{
				account: 'glooko',
				via: 'Omnipod DASH PDM',
				note: 'The upload comes from the PDM. It is automatic after the person turns on automatic upload.',
				sources: [
					{ label: 'Insulet, Glooko', url: 'https://www.omnipod.com/current-podders/apps-software/glooko' },
					{ label: 'Insulet, DASH automatic uploads', url: 'https://www.omnipod.com/sites/default/files/2021-08/Patient-DASH-Auto-Upload-Guide_0.pdf' }
				]
			}
		],
		compat: {
			loop: { status: 'yes', note: 'Native driver over Bluetooth, no bridge needed.', link: LOOP_OMNIPOD },
			trio: { status: 'yes', note: 'Native driver over Bluetooth, no bridge needed.', link: `${TRIO_PUMP}#omnipod-dash` },
			aaps: {
				status: 'yes',
				note: 'OmnipodDASH driver since AndroidAPS 3.0.',
				link: 'https://androidaps.readthedocs.io/en/latest/CompatiblePumps/OmnipodDASH.html'
			}
		},
		sources: [{ label: 'Omnipod DASH (Insulet)', url: 'https://www.omnipod.com/what-is-omnipod/omnipod-dash' }]
	},
	{
		id: 'omnipod-eros',
		kind: 'pump',
		name: 'Omnipod Eros',
		maker: 'Insulet',
		form: 'Tubeless patch',
		image: 'omnipod-eros',
		imageCredit: 'Image: Guus Herbschleb, CC BY 3.0, via Wikimedia Commons',
		imageLicence: {
			author: 'Guus Herbschleb',
			licence: 'CC BY 3.0',
			licenceUrl: 'https://creativecommons.org/licenses/by/3.0/',
			source: 'https://commons.wikimedia.org/wiki/File:Jonge-diabetespatint-met-insulinepomp-op-de-huid-geplakt-1326488205.jpg'
		},
		blurb:
			'A tubeless patch pump that holds up to 200 units of U-100 insulin per pod and delivers for up to 72 hours, plus an 8-hour grace period. It communicates over a 433 MHz radio link that needs a compatible radio bridge — an OrangeLink Pro or EmaLink, as RileyLinks are no longer sold.',
		specs: { Connectivity: '433 MHz radio (bridge required)', Reservoir: '200 U', Format: 'Tubeless patch', Wear: '72 h + 8 h grace' },
		compat: {
			loop: { status: 'partial', note: 'Requires a radio bridge (OrangeLink Pro or EmaLink).', link: LOOP_OMNIPOD },
			trio: { status: 'partial', note: 'Requires a radio bridge (OrangeLink Pro or EmaLink).', link: `${TRIO_PUMP}#omnipod-eros` },
			aaps: {
				status: 'partial',
				note: 'OmnipodEros driver, requires a radio bridge (OrangeLink Pro or EmaLink).',
				link: AAPS_EROS
			}
		},
		sources: [
			{ label: 'LoopDocs, Omnipod FAQs', url: LOOP_OMNIPOD },
			{ label: 'AndroidAPS, Omnipod Eros', url: AAPS_EROS }
		]
	},
	{
		id: 'omnipod-5',
		kind: 'pump',
		name: 'Omnipod 5',
		maker: 'Insulet',
		form: 'Tubeless patch',
		image: 'omnipod-5',
		imageCredit: 'Image © Insulet (omnipod.com)',
		blurb:
			'A tubeless patch pump that holds 85 to 200 units of U-100 insulin per pod and runs an on-pod automated insulin delivery algorithm using readings from an integrated CGM.',
		specs: { Connectivity: 'Bluetooth LE', Reservoir: '85 to 200 U', Format: 'Tubeless patch', Wear: '72 h + 8 h grace' },
		commercialAid: 'SmartAdjust',
		cloudAccounts: [
			{
				account: 'glooko',
				via: 'Omnipod 5 Controller',
				note: 'Only after the person links their Omnipod account to their Glooko account.',
				sources: [{ label: 'Insulet, Omnipod 5 data management', url: 'https://www.omnipod.com/en-gb/current-podders/resources/omnipod-5/faqs/data-management' }]
			}
		],
		compat: {
			loop: { status: 'yes', link: OMNIPOD_FIVE_OSS },
			trio: { status: 'yes', link: OMNIPOD_FIVE_OSS },
			aaps: {
				status: 'planned',
				note: 'In development, not yet released.',
				link: AAPS_FUTURE,
				routes: [
					{
						from: 'device',
						release: 'development',
						build: { branch: 'dev41', version: '4.1.0-dev-a' },
						sources: [
							{
								label: 'AndroidAPS, Omnipod 5',
								url: 'https://github.com/openaps/AndroidAPSdocs/blob/78a7fa1ebd8a7d59d2871bf003a80447350b44b4/docs/EN/CompatiblePumps/Omnipod5.md'
							},
							{
								label: 'AndroidAPS dev41, Omnipod 5 driver',
								url: 'https://github.com/nightscout/AndroidAPS/tree/55e21a2a17c45fd59d5ccfce5fe322cd2d907e5a/pump/omnipod/omnipod5'
							}
						]
					}
				]
			}
		},
		variants: [
			{ id: 'g6', name: 'with Dexcom G6', pairsWith: ['dexcom-g6'] },
			{ id: 'g7', name: 'with Dexcom G7', pairsWith: ['dexcom-g7'] },
			{ id: 'l2p', name: 'with Libre 2 Plus', pairsWith: ['libre2-plus'] },
			{ id: 'l3p', name: 'with Libre 3 Plus', pairsWith: ['libre3-plus'] }
		],
		sources: [
			{ label: 'Omnipod 5 sensor compatibility', url: 'https://www.omnipod.com/current-podders/resources/omnipod-5/device-compatibility' },
			{ label: 'Omnipod Australia subsidy', url: 'https://www.omnipod.com/en-au/subsidy' },
			{
				label: 'NDSS, Omnipod 5 compatible with Libre 3 Plus (October 2026)',
				url: 'https://www.ndss.com.au/news/omnipod-5-compatible-freestyle-libre-3-plus-sensor/'
			},
			{ label: 'Omnipod 5 open-source support status', url: OMNIPOD_FIVE_OSS },
			{
				label: 'Insulet, Omnipod 5 with Libre 3 Plus in the US (June 2026)',
				url: 'https://www.biospace.com/press-releases/insulet-announces-u-s-rollout-of-enhanced-omnipod-5-algorithm-and-expands-compatibility-with-abbotts-freestyle-libre-3-plus-sensor'
			},
			{
				label: 'Insulet, Omnipod 5 launches in Spain (July 2026)',
				url: 'https://www.biospace.com/press-releases/insulet-accelerates-global-growth-with-launch-of-omnipod-5-and-omnipod-discover-in-spain-expanding-access-to-tubeless-diabetes-technology'
			}
		]
	},
	{
		id: 'dana-i',
		kind: 'pump',
		name: 'DANA-i',
		maker: 'SOOIL',
		form: 'Tubed',
		image: 'dana-i',
		imageCredit: 'Image © SOOIL (sooil.com)',
		blurb:
			'A tubed pump with a 300 unit reservoir and built-in Bluetooth Low Energy for smartphone control.',
		specs: { Connectivity: 'Bluetooth LE', Reservoir: '300 U (3.0 mL)', Format: 'Tubed' },
		commercialAid: 'CamAPS FX',
		compat: {
			loop: { status: 'yes', note: 'Native Bluetooth driver, Loop 3.14.15 and later.', link: LOOP_PUMP, routes: [LOOP_DANA_ROUTE] },
			trio: { status: 'yes', note: 'Built-in Bluetooth, no bridge needed.', link: `${TRIO_PUMP}#dana-i` },
			aaps: { status: 'yes', note: 'Reference pump with a native Bluetooth driver.', link: AAPS_DANA }
		},
		sources: [{ label: 'TGA ARTG 340938 (DANA-i)', url: 'https://www.tga.gov.au/resources/artg/340938' }]
	},
	{
		id: 'dana-rs',
		kind: 'pump',
		name: 'DANA RS',
		maker: 'SOOIL',
		form: 'Tubed',
		image: 'dana-rs',
		imageCredit: 'Image © SOOIL (sooil.com)',
		blurb:
			'A tubed pump with a 300 unit reservoir and built-in Bluetooth Low Energy for smartphone control.',
		specs: { Connectivity: 'Bluetooth LE', Reservoir: '300 U (3.0 mL)', Format: 'Tubed' },
		commercialAid: 'CamAPS FX',
		compat: {
			loop: { status: 'partial', note: 'DanaRS v3 firmware only, Loop 3.14.15 and later.', link: LOOP_PUMP, routes: [LOOP_DANA_ROUTE] },
			trio: { status: 'partial', note: 'DanaRS v3 firmware only.', link: `${TRIO_PUMP}#danars` },
			aaps: { status: 'yes', note: 'Native Bluetooth driver.', link: AAPS_DANA }
		},
		sources: [
			{
				label: 'TGA DANA RS cancellation notice',
				url: 'https://www.tga.gov.au/resources/cancellations-by-sponsors/managing-diabetes-pty-ltd-dana-rs-insulin-pump-infusion-pump-insulin-ambulatory-cancelled-under-section-41gld-act'
			}
		]
	},
	{
		id: 'dana-r',
		kind: 'pump',
		name: 'DANA-R',
		maker: 'SOOIL',
		form: 'Tubed',
		image: 'dana-r',
		imageCredit: 'Image © SOOIL (sooil.com)',
		blurb:
			'An earlier tubed pump in the SOOIL DANA family with a 300 unit reservoir and Bluetooth, driven by a native AndroidAPS driver.',
		specs: { Connectivity: 'Bluetooth', Reservoir: '300 U (3.0 mL)', Format: 'Tubed' },
		compat: {
			loop: { status: 'no', note: 'No Loop driver.' },
			trio: { status: 'no', note: 'No Trio driver.' },
			aaps: { status: 'yes', note: 'Native Bluetooth driver.', link: AAPS_DANAR }
		},
		sources: [{ label: 'AndroidAPS, DANA-R', url: AAPS_DANAR }]
	},
	{
		id: 'accu-chek-combo',
		kind: 'pump',
		name: 'Accu-Chek Combo',
		maker: 'Roche',
		form: 'Tubed',
		image: 'accu-chek-combo',
		imageCredit: 'Image: Tomáš Švec, CC BY-SA 4.0, via Wikimedia Commons',
		imageLicence: {
			author: 'Tomáš Švec',
			licence: 'CC BY-SA 4.0',
			licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
			source: 'https://commons.wikimedia.org/wiki/File:Accu-Chek_Combo.png'
		},
		blurb: 'A tubed pump with a 315 unit cartridge that is operated by a paired Bluetooth handset.',
		specs: { Connectivity: 'Bluetooth handset', Reservoir: '315 U (3.15 mL)', Format: 'Tubed' },
		compat: {
			loop: { status: 'no', note: 'No Loop driver.' },
			trio: { status: 'no', note: 'No Trio driver.' },
			aaps: {
				status: 'yes',
				note: 'combov2 driver from AndroidAPS 3.2.',
				link: 'https://androidaps.readthedocs.io/en/latest/CompatiblePumps/Accu-Chek-Combo-Pump-v2.html'
			}
		},
		sources: [{ label: 'bionicwookiee, Australian pump choices', url: 'https://bionicwookiee.com/insulin-pump-choices/' }]
	},
	{
		id: 'accu-chek-insight',
		kind: 'pump',
		name: 'Accu-Chek Insight',
		maker: 'Roche',
		form: 'Tubed',
		image: 'accu-chek-insight',
		imageCredit: 'Image © Roche',
		blurb: 'A tubed pump with a 160 unit cartridge that connects directly to a smartphone over Bluetooth.',
		specs: { Connectivity: 'Bluetooth LE', Reservoir: '160 U', Format: 'Tubed' },
		compat: {
			loop: { status: 'no', note: 'No Loop driver.' },
			trio: { status: 'no', note: 'No Trio driver.' },
			aaps: {
				status: 'yes',
				note: 'Native Bluetooth driver.',
				link: AAPS_INSIGHT
			}
		},
		sources: [
			{ label: 'AndroidAPS, Accu-Chek Insight', url: AAPS_INSIGHT },
			{
				label: 'mySugr, Accu-Chek Insight hardware discontinued',
				url: 'https://www.mysugr.com/support/en/information-about-discontinuation-mysugr-pump-control-june-29th-2026'
			},
			{
				label: 'DRWF, MHRA alert: Insight no longer marketed in the UK',
				url: 'https://drwf.org.uk/news-and-events/news/medical-alert-issued-after-reports-of-insulin-leakage-from-insulin-pump-cartridges'
			}
		]
	},
	{
		id: 'medtronic-paradigm',
		kind: 'pump',
		name: 'Medtronic Paradigm / Veo',
		maker: 'Medtronic',
		form: 'Tubed',
		image: 'medtronic-paradigm',
		imageCredit: 'Image: WikiFish1385, CC BY-SA 3.0, via Wikimedia Commons',
		imageLicence: {
			author: 'WikiFish1385',
			licence: 'CC BY-SA 3.0',
			licenceUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
			source: 'https://commons.wikimedia.org/wiki/File:Insulin_pump_Medtronic_Paradigm_754.jpg'
		},
		blurb:
			'A tubed pump that communicates over a proprietary sub-GHz radio. The 180 unit reservoir is discontinued, leaving only the 300 unit models in supply.',
		specs: { Connectivity: '916/868 MHz radio (bridge required)', Reservoir: '300 U (180 U discontinued)', Format: 'Tubed' },
		variants: [
			{
				id: 'fw-old',
				name: 'loopable models',
				compat: {
					loop: { status: 'partial', note: 'Older pre-lockout models only; which model and firmware loops varies by region, so check the linked guide. Needs a radio bridge (OrangeLink Pro or EmaLink).', link: LOOP_PUMP },
					trio: { status: 'partial', note: 'Older pre-lockout models only; which model and firmware loops varies by region, so check the linked guide. Needs a radio bridge (OrangeLink Pro or EmaLink).', link: `${TRIO_PUMP}#medtronic-pumps` },
					aaps: {
						status: 'partial',
						note: 'Older pre-lockout models only; which model and firmware loops varies by region, so check the linked guide. Needs a radio bridge (OrangeLink Pro or EmaLink).',
						link: 'https://androidaps.readthedocs.io/en/latest/Configuration/MedtronicPump.html'
					}
				}
			},
			{
				id: 'fw-new',
				name: 'locked-down models',
				blurb:
					'A tubed pump whose newer firmware blocks external remote-control commands, leaving it controllable only from its own buttons and handheld remote.',
				compat: {
					loop: { status: 'no', note: 'Newer lockout firmware blocks remote control.', link: LOOP_PUMP },
					trio: { status: 'no', note: 'Newer lockout firmware blocks remote control.', link: TRIO_PUMP },
					aaps: {
						status: 'no',
						note: 'Newer lockout firmware blocks remote control.',
						link: 'https://androidaps.readthedocs.io/en/latest/Configuration/MedtronicPump.html'
					}
				}
			}
		],
		sources: [
			{
				label: 'AndroidAPS Medtronic pump',
				url: 'https://androidaps.readthedocs.io/en/latest/Configuration/MedtronicPump.html'
			}
		]
	},
	{
		id: 'tslim-x2',
		kind: 'pump',
		name: 't:slim X2',
		maker: 'Tandem',
		form: 'Tubed',
		image: 'tslim-x2',
		imageCredit: 'Image: MallardTV, CC0 (public domain), via Wikimedia Commons',
		imageLicence: {
			author: 'MallardTV',
			licence: 'CC0 1.0',
			licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
			source: 'https://commons.wikimedia.org/wiki/File:Tslim_X2_insulin_pump.jpg'
		},
		blurb: 'A tubed pump with a touchscreen and a 300 unit cartridge that connects over Bluetooth Low Energy.',
		specs: {
			Connectivity: 'Bluetooth LE',
			Reservoir: '300 U',
			Format: 'Tubed',
			Weight: '112 g',
			Dimensions: '78 × 46 × 16 mm',
			'Water resistance': 'IPX7 · 1 m, 30 min',
			Charging: 'Rechargeable (USB)'
		},
		cloudAccounts: [
			{ account: 'tandem-source', via: 'Tandem t:slim mobile app', sources: [{ label: 'Tandem mobile apps', url: 'https://www.tandemdiabetes.com/products/software-apps/mobile-apps' }] }
		],
		compat: {
			loop: { status: 'no', note: 'Firmware locked, no DIY driver.' },
			trio: { status: 'no', note: 'Firmware locked, no DIY driver.' },
			aaps: { status: 'no', note: 'Firmware locked, no DIY driver.', link: AAPS_FUTURE }
		},
		variants: [
			{
				id: 'controliq',
				name: 'Control-IQ',
				commercialAid: 'Control-IQ',
				pairsWith: ['dexcom-g6', 'dexcom-g7'],
				blurb:
					'A tubed touchscreen pump with a 300 unit cartridge running the Control-IQ algorithm, which predicts glucose around 30 minutes ahead, adjusts basal insulin and delivers automatic correction boluses.'
			},
			{
				id: 'controliq-plus',
				name: 'Control-IQ+',
				commercialAid: 'Control-IQ+',
				pairsWith: ['dexcom-g6', 'dexcom-g7', 'libre3-plus'],
				blurb:
					'A tubed touchscreen pump with a 300 unit cartridge running the Control-IQ+ algorithm, which uses a wider approved insulin dose and weight range, adjusts basal insulin and delivers automatic correction boluses.'
			}
		],
		sources: [
			{ label: 'AMSL Diabetes, t:slim X2 (AU)', url: 'https://www.amsldiabetes.com.au/tslim-x2-insulin-pump/' },
			{ label: 'Tandem, FreeStyle Libre sensor compatibility', url: 'https://www.tandemdiabetes.com/support/cgm-compatibility/freestyle-libre-cgm' },
			{
				label: 'Medical Economics, t:slim X2 with Libre 3 Plus in five countries (July 2026)',
				url: 'https://www.medicaleconomics.com/view/tandem-s-t-slim-x2-insulin-pump-now-compatible-with-abbott-s-freestyle-libre-3-plus-cgm-in-five-countries'
			}
		]
	},
	{
		id: 'tandem-mobi',
		kind: 'pump',
		name: 'Tandem Mobi',
		maker: 'Tandem',
		form: 'Tubed (miniature)',
		image: 'tandem-mobi',
		imageCredit: 'Image © Tandem Diabetes Care',
		blurb:
			'A miniaturised tubed pump with a 200 unit cartridge and no built-in screen, controlled over Bluetooth from a phone app, running the Control-IQ+ automated insulin delivery algorithm.',
		specs: { Connectivity: 'Bluetooth LE', Reservoir: '200 U', Format: 'Tubed (miniature)' },
		commercialAid: 'Control-IQ+',
		pairsWith: ['dexcom-g6', 'dexcom-g7'],
		cloudAccounts: [
			{ account: 'tandem-source', via: 'Tandem Mobi mobile app', sources: [{ label: 'Tandem mobile apps', url: 'https://www.tandemdiabetes.com/products/software-apps/mobile-apps' }] }
		],
		compat: {
			loop: {
				status: 'planned',
				note: 'Open beta on the dev branch, not released.',
				link: LOOP_PUMP,
				routes: [
					{
						from: 'device',
						release: 'development',
						build: { branch: 'dev', version: '3.17.0' },
						note: 'Control-IQ on the pump is turned off.',
						cautions: [
							{
								affects: ['maker-app'],
								text: 'The Tandem Mobi app and Loop cannot both control the pump.',
								sources: [LOOP_PUMP_SRC]
							}
						],
						sources: [LOOP_PUMP_SRC, { label: 'LoopDocs, status for Tandem Mobi support', url: `${LOOP_VERSIONS}#status-for-tandem-mobi-support` }]
					}
				]
			},
			trio: {
				status: 'yes',
				note: 'Native Bluetooth driver, Trio 1.1.0 and later. Less real-world use than the other pump drivers.',
				link: `${TRIO_PUMP}#tandem-mobi`,
				routes: [
					{
						from: 'device',
						release: 'released',
						since: '1.1.0',
						note: 'Control-IQ on the pump is turned off.',
						cautions: [
							{
								affects: ['maker-app'],
								text: 'The pump is unpaired from any other app, including the one from Tandem, before it is paired with Trio.',
								sources: [TRIO_MOBI_SRC]
							}
						],
						sources: [
							TRIO_MOBI_SRC,
							{ label: 'Trio 1.1.0 release notes', url: 'https://github.com/nightscout/Trio/releases/tag/v1.1.0' }
						]
					}
				]
			},
			aaps: { status: 'planned', note: 'Driver in development, not released.', link: AAPS_FUTURE }
		},
		sources: [
			{ label: 'Tandem Mobi', url: 'https://www.tandemdiabetes.com/products/insulin-pumps/tandem-mobi' },
			{
				label: 'Healio, FDA clears Tandem Mobi (July 2023)',
				url: 'https://www.healio.com/news/endocrinology/20230711/fda-clears-miniaturesized-insulin-pump-for-children-and-adults-with-diabetes'
			}
		]
	},
	{
		id: 'minimed-780g',
		kind: 'pump',
		name: 'MiniMed 780G',
		maker: 'Medtronic',
		form: 'Tubed',
		image: 'minimed-780g',
		imageCredit: 'Image: MailariX, CC BY-SA 4.0, via Wikimedia Commons',
		imageLicence: {
			author: 'MailariX',
			licence: 'CC BY-SA 4.0',
			licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
			source: 'https://commons.wikimedia.org/wiki/File:Medtronic_MiniMed_780G_insulinpump.jpg'
		},
		blurb:
			'A tubed pump with a 300 unit reservoir that runs the SmartGuard automated insulin delivery algorithm with automatic correction boluses.',
		specs: { Connectivity: 'Proprietary RF + Bluetooth', Reservoir: '300 U', Format: 'Tubed' },
		commercialAid: 'SmartGuard',
		pairsWith: ['guardian-4', 'simplera-sync'],
		cloudAccounts: [
			{
				account: 'carelink',
				via: 'MiniMed Mobile app',
				sources: [
					{ label: 'MiniMed Mobile app user guide', url: 'https://www.minimed.com/content/dam/documents/en-us/MiniMed-Mobile-App-User-Guide.pdf' }
				]
			}
		],
		compat: {
			loop: { status: 'no', note: 'Closed system, no DIY driver.', link: LOOP_PUMP },
			trio: { status: 'no', note: 'Closed system, no DIY driver.', link: TRIO_PUMP },
			aaps: { status: 'no', note: 'Closed system, no DIY driver.', link: AAPS_PUMPS }
		},
		sources: [
			{
				label: 'Medtronic Australia, MiniMed 780G',
				url: 'https://www.medtronic-diabetes.com.au/products/minimed-780g-guardian-4-sensor'
			}
		]
	},
	{
		id: 'ypsopump',
		kind: 'pump',
		name: 'YpsoPump',
		maker: 'Ypsomed',
		form: 'Tubed',
		image: 'ypsopump',
		imageCredit: 'Image © Ypsomed',
		blurb:
			'A small tubed pump with a 160 unit cartridge and Bluetooth Low Energy connectivity that forms an automated insulin delivery system through the commercial mylife CamAPS FX app.',
		specs: {
			Connectivity: 'Bluetooth LE',
			Reservoir: '160 U (1.6 mL)',
			Format: 'Tubed',
			Weight: '83 g',
			Dimensions: '80 × 51 × 15 mm',
			'Water resistance': 'IPX8 · 1 m, 60 min',
			Charging: 'AAA battery (~1 month)'
		},
		commercialAid: 'CamAPS FX',
		pairsWith: ['dexcom-g6', 'libre3-plus'],
		cloudAccounts: [
			{ account: 'glooko', via: 'mylife CamAPS FX app', sources: [MYLIFE_CLOUD_END] },
			{
				account: 'mylife-cloud',
				via: 'mylife CamAPS FX app or mylife App',
				note: 'Ends on 31 December 2026 in Australia. The maker calls the end "soon" on its international site and moves people to Glooko.',
				sources: [
					MYLIFE_CLOUD_END,
					{ label: 'mylife Cloud phase-out (AU)', url: 'https://www.mylife-diabetescare.com/en-AU/products/therapy-management/mylife-digital/mylife-cloud-phase-out' }
				]
			}
		],
		compat: {
			loop: { status: 'no', note: 'No Loop driver.' },
			trio: { status: 'no', note: 'No Trio driver.' },
			aaps: { status: 'no', note: 'Third-party encryption blocks a DIY driver.', link: AAPS_FUTURE }
		},
		sources: [
			{ label: 'mylife Loop (AU)', url: 'https://www.mylife-diabetescare.com/en-AU/get-to-know-myloop' }
		]
	},
	{
		id: 'medtrum-nano',
		kind: 'pump',
		name: 'Medtrum Nano',
		maker: 'Medtrum',
		form: 'Tubeless patch',
		image: 'medtrum-nano',
		imageCredit: 'Image © Medtrum (medtrum.com)',
		blurb:
			'A small tubeless patch pump holding 200 or 300 units of U-100 insulin, controlled over Bluetooth from a phone or a handheld manager, running Medtrum’s TouchCare automated insulin delivery with the Medtrum CGM.',
		specs: {
			Connectivity: 'Bluetooth LE',
			Reservoir: '200 U or 300 U',
			Format: 'Tubeless patch',
			Weight: '13.8 g',
			Dimensions: '40.5 × 31.5 × 11.5 mm',
			'Water resistance': 'IP28 · 2.5 m, 60 min'
		},
		commercialAid: 'TouchCare',
		cloudAccounts: [
			{
				account: 'medtrum-easyview',
				via: 'EasyTouch app',
				sources: [{ label: 'Medtrum apps', url: 'https://www.medtrum.com/supports/application' }]
			}
		],
		compat: {
			loop: {
				status: 'yes',
				note: 'Native Bluetooth driver, both the 200 U and 300 U versions. Loop 3.14.2 and later.',
				link: LOOP_PUMP,
				routes: [
					{
						from: 'device',
						release: 'released',
						since: '3.14.2',
						sources: [LOOP_PUMP_SRC, { label: 'LoopDocs, status for Medtrum support', url: `${LOOP_VERSIONS}#status-for-medtrum-support` }]
					}
				]
			},
			trio: { status: 'yes', note: 'Supported in Trio 0.7 and later over Bluetooth, both the 200 U and 300 U versions.', link: `${TRIO_PUMP}#medtrum-nano` },
			aaps: { status: 'yes', note: 'Native Bluetooth driver, both the Nano and 300 U versions.', link: AAPS_PUMPS }
		},
		sources: [
			{ label: 'Intuitive Therapeutics, Medtrum Nano (NZ)', url: 'https://www.intuitivetherapeutics.co.nz/about/medtrum-nano' }
		]
	},
	{
		id: 'diaconn-g8',
		kind: 'pump',
		name: 'Diaconn G8',
		maker: 'Diaconn',
		form: 'Tubed',
		image: 'diaconn-g8',
		imageCredit: 'Image © G2E (diaconn.com)',
		blurb:
			'A tubed pump from Korean manufacturer Diaconn with built-in Bluetooth, driven by a native AndroidAPS driver.',
		specs: { Connectivity: 'Bluetooth', Format: 'Tubed' },
		compat: {
			loop: { status: 'no', note: 'No Loop driver.' },
			trio: { status: 'no', note: 'No Trio driver.' },
			aaps: { status: 'yes', note: 'Native Bluetooth driver.', link: AAPS_PUMPS }
		},
		sources: [{ label: 'AndroidAPS compatible pumps', url: AAPS_PUMPS }]
	},
	{
		id: 'eopatch2',
		kind: 'pump',
		name: 'EOPatch2',
		maker: 'EOFlow',
		form: 'Tubeless patch',
		image: 'eopatch2',
		imageCredit: 'Image © EOFlow (eoflow.com)',
		blurb:
			'A tubeless patch pump from Korean manufacturer EOFlow, worn on the body and controlled over Bluetooth, with a native AndroidAPS driver.',
		specs: { Connectivity: 'Bluetooth', Format: 'Tubeless patch' },
		compat: {
			loop: { status: 'no', note: 'No Loop driver.' },
			trio: { status: 'no', note: 'No Trio driver.' },
			aaps: { status: 'yes', note: 'Native Bluetooth driver.', link: AAPS_PUMPS }
		},
		sources: [{ label: 'AndroidAPS compatible pumps', url: AAPS_PUMPS }]
	},
	{
		id: 'equil',
		kind: 'pump',
		name: 'Equil',
		maker: 'MicroTech Medical',
		form: 'Tubeless patch',
		image: 'equil',
		imageCredit: 'Image © MicroTech Medical (microtechmd.com)',
		blurb:
			'A patch pump from MicroTech Medical controlled over Bluetooth, supported by AndroidAPS from firmware 5.3 with a native driver.',
		specs: { Connectivity: 'Bluetooth', Format: 'Tubeless patch' },
		compat: {
			loop: { status: 'no', note: 'No Loop driver.' },
			trio: { status: 'no', note: 'No Trio driver.' },
			aaps: { status: 'yes', note: 'Native Bluetooth driver, firmware 5.3 and later.', link: AAPS_PUMPS }
		},
		sources: [{ label: 'AndroidAPS compatible pumps', url: AAPS_PUMPS }]
	},
	{
		id: 'twiist',
		kind: 'pump',
		name: 'twiist',
		maker: 'Sequel Med Tech',
		form: 'Tubed',
		blurb:
			'A small round tubed pump holding 300 units of insulin, weighing under two ounces, that measures the volume of each dose acoustically. It has no screen of its own: an iPhone app drives it, and it is the first automated insulin delivery system that can also be controlled from an Apple Watch.',
		specs: {
			Connectivity: 'Bluetooth LE',
			Controller: 'iPhone app (iOS 18 or later) and Apple Watch',
			Reservoir: '300 U',
			Format: 'Tubed',
			Weight: 'Under 2 oz (about 55 g)',
			Charging: 'Swappable rechargeable battery (72 h)'
		},
		commercialAid: 'twiist Loop',
		pairsWith: ['libre3-plus', 'eversense-365'],
		cloudAccounts: [
			{
				account: 'tidepool',
				via: 'twiist App',
				note: 'Through the person\'s My twiist Portal account.',
				sources: [{ label: 'twiist FAQ', url: 'https://www.twiist.com/faq' }]
			}
		],
		compat: {
			loop: { status: 'no', note: 'No DIY driver. The pump runs its own commercial build of the Loop algorithm.' },
			trio: { status: 'no', note: 'No Trio driver.' },
			aaps: { status: 'no', note: 'No AndroidAPS driver.', link: AAPS_FUTURE }
		},
		sources: [
			{ label: 'twiist (Sequel Med Tech)', url: 'https://www.twiist.com/' },
			{ label: 'twiist FAQ', url: 'https://www.twiist.com/faq' },
			{ label: 'twiist Loop, the licensed Tidepool Loop algorithm', url: 'https://www.twiist.com/twiist-loop' }
		]
	}
] as const satisfies readonly Device[];
