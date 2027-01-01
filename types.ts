/**
 * Per-country open-source AID compatibility data model.
 *
 * Two layers, deliberately separated:
 *
 *   1. CATALOG (global, country-agnostic). Devices, their variants, and their
 *      open-source compatibility. Whether AndroidAPS can drive a DANA-i is a
 *      software fact, true everywhere, so it lives here, stated once. See
 *      catalog/.
 *
 *   2. COUNTRY OVERLAY (per-country). Which catalog devices are surfaced here,
 *      their local availability/subsidy/naming, plus the country's official
 *      position, funding schemes and community groups. See countries/.
 *
 * view.ts joins the two into a CountryView (the shape a page renders).
 *
 * The model is vendor-neutral. A consumer (e.g. a cloud product) attaches its
 * own per-device facts through the `Ext` type parameter and the `ext` slot,
 * without those facts leaking into the shared catalog. See view.ts.
 *
 * The id unions (`AlgorithmId`, `DeviceId`, `DeviceRef`, `AppId` and so on) are derived from the
 * catalog data rather than declared here, so the type system mirrors the
 * catalog exactly and a typo'd reference fails the build.
 */

// Shared vocabulary

export type DeviceKind = 'pump' | 'sensor'; // extensible later: 'cannula' | 'infusion-set'

/** Support of one device (or rig) under one algorithm. */
export type CompatStatus = 'yes' | 'partial' | 'planned' | 'no';

/** What the maker's side loses when a route is in use. */
export type CautionEffect =
	/** The maker's app cannot use the sensor or pump at the same time, or at all. */
	| 'maker-app'
	/** The alarms of the maker's app do not reach the person. */
	| 'maker-alarms'
	/** The maker's follower app or cloud gets no readings. */
	| 'maker-sharing';

/** Something that stops or changes for the person when a route is in use. */
export interface Caution {
	affects: readonly CautionEffect[];
	/** Neutral and short: what happens, not what to do about a dose. */
	text: string;
	sources: readonly Source[];
}

/** Where the AID app gets the readings from, or for a pump what it talks to. */
export type RouteOrigin =
	/** The AID app talks to the sensor, its transmitter or the pump itself. */
	| { from: 'device' }
	/**
	 * Another app on the same phone runs the sensor. `through` lists the apps in
	 * the order of the readings: the first one reads the sensor, the last one is
	 * the one that the AID app gets the readings from or listens beside.
	 */
	| { from: 'app'; through: readonly [AppId, ...AppId[]] }
	/** The readings come from a server, so this needs the internet. `through` names the app that fetches them, if one does. */
	| { from: 'server'; server: ServerTypeId; through?: readonly [AppId, ...AppId[]] };

/** Whether a route is in a release. Support that is only in development names its branch. */
export type RouteRelease =
	| {
			release: 'released';
			/** The first release that has it. Absent means not recorded here. */
			since?: string;
	  }
	| { release: 'development'; build: { branch: string; version: string } };

/** One way in which an AID app works with a device. */
export type CompatRoute = RouteOrigin &
	RouteRelease & {
		/** The person has to change the code of the released AID app for this. No release has it as it is. */
		customBuild?: boolean;
		note?: string;
		cautions?: readonly Caution[];
		/** They say that this app works with this device in this way. */
		sources: readonly Source[];
	};

/** A device's support under a single algorithm. */
export interface CompatEntry {
	/** Describes the released app only. Support that is only in development is 'planned' at most. */
	status: CompatStatus;
	/** Every recorded way to use the device, released or in development. Absent means not recorded here. */
	routes?: readonly CompatRoute[];
	/** Short, specific caveat, e.g. "Via xDrip+ with BLE streaming." */
	note?: string;
	/** Setup docs for this device by algorithm pairing. */
	link?: string;
}

/**
 * Compatibility keyed by Algorithm id. Partial; omitted algorithms read as "no".
 * The key type is `AlgorithmId` (derived from the algorithm catalog), so an
 * unknown algorithm key is a compile error. See catalog/algorithms.ts.
 */
export type Compat = Partial<Record<AlgorithmId, CompatEntry>>;

/** Free-form specifications, e.g. { Connectivity: 'Bluetooth LE', Wear: '14 days' }. */
export type Specs = Record<string, string>;

/** A citation backing a fact on a device or variant. */
export interface Source {
	label: string;
	url: string;
}

/** Attribution for a freely licensed image. CC BY and CC BY-SA need visible credit and a licence link. */
export interface ImageLicence {
	author: string;
	/** Short licence name, e.g. 'CC BY-SA 4.0'. */
	licence: string;
	licenceUrl: string;
	/** The image's file page, e.g. on Wikimedia Commons. */
	source: string;
}

// Apps, servers and accounts (global)

export type AppPlatform = 'iOS' | 'Android' | 'macOS' | 'Standalone display';

/** 'sensor' reads a sensor or its pump, or passes their readings on from another app, 'follower' reads a server, 'display' is a device of its own. */
export type AppRole = 'sensor' | 'follower' | 'display';

/** An app or a display that shows glucose. See catalog/apps.ts. */
export interface App {
	id: string; // narrowed to AppId once the catalog is declared
	name: string;
	maker: string;
	roles: readonly AppRole[];
	platforms: readonly AppPlatform[];
	/** The servers it can read glucose from. Absent for an app that only reads a sensor. */
	reads?: readonly ServerTypeId[];
	note?: string;
	sources: readonly Source[];
}

/** A kind of server that an app can read. See catalog/servers.ts. */
export interface ServerType {
	id: string; // narrowed to ServerTypeId once the catalog is declared
	name: string;
}

/** An account that a pump maker's app reports to. See catalog/cloud-accounts.ts. */
export interface CloudAccount {
	id: string; // narrowed to CloudAccountId once the catalog is declared
	name: string;
	operator: string;
	sources: readonly Source[];
}

/** An app that shows a sensor. The sources say that this app shows this sensor. */
export interface DeviceApp {
	app: AppId;
	note?: string;
	sources: readonly Source[];
}

/** An account that a pump reports to. The sources say that this pump reports to it. */
export interface DeviceCloudAccount {
	account: CloudAccountId;
	/** What sends the data, e.g. 'MiniMed Mobile app'. */
	via: string;
	note?: string;
	sources: readonly Source[];
}

/**
 * An AID app that is not a matrix column. It only names the pumps that it runs;
 * a pump that is not in the list is not one that the source names.
 * See catalog/other-aid-apps.ts.
 */
export interface OtherAidApp {
	id: string;
	name: string;
	platform: Algorithm['platform'];
	docs: string;
	pumps: readonly { pump: DeviceRef; note?: string }[];
	sources: readonly Source[];
}

// Catalog (global)

/** An open-source automated-insulin-delivery system, a matrix column. */
export interface Algorithm {
	id: string; // narrowed to AlgorithmId once the catalog is declared
	name: string;
	platform: 'iOS' | 'Android' | 'Linux';
	docs: string;
}

/**
 * The overridable facts a device carries, shared by a Device and its Variants.
 * A Variant is a partial override of its parent over exactly these fields;
 * view.ts merges variant over device over country, field by field.
 *
 * `Ext` is a consumer-specific extension payload (default: none). The shared
 * catalog leaves it unset; a downstream product fills it via view.ts.
 */
export interface DeviceProfile<Ext = unknown> {
	specs?: Specs;
	compat?: Compat;
	/** Commercial AID this profile enables, e.g. 'Control-IQ+', 'SmartGuard'. */
	commercialAid?: string;
	/** Sensor refs this profile integrates with (commercial AID). */
	pairsWith?: readonly string[];
	/** Sensors: the phone apps that show the readings. Absent means not known here, not that there is none. */
	apps?: readonly DeviceApp[];
	/** Pumps: the accounts the maker's app reports to. Absent means not known here, not that there is none. */
	cloudAccounts?: readonly DeviceCloudAccount[];
	blurb?: string;
	note?: string;
	/** Citations specific to this profile. */
	sources?: readonly Source[];
	/** Consumer-specific extension. Never set in the shared catalog. */
	ext?: Ext;
}

/**
 * A sub-model of a device. The unit that carries differences in specs and
 * open-source compatibility, whether by sensor pairing (Omnipod 5 with G6 vs
 * G7), firmware (Medtronic Veo 2.7A loopable vs 2.7B not), or region (Libre 2
 * European build vs the build sold elsewhere). Its profile fields are merged
 * over the parent device.
 */
export interface Variant<Ext = unknown> extends DeviceProfile<Ext> {
	/** Unique within the device: 'g7' | 'controliq-plus' | 'fw-old' | 'eu'. */
	id: string;
	/** Short qualifier shown alongside the device name, e.g. "with Dexcom G7". */
	name: string;
}

/** A product family in the global catalog. */
export interface Device<Ext = unknown> extends DeviceProfile<Ext> {
	/** Narrowed to DeviceId once the catalog is declared. */
	id: string;
	kind: DeviceKind;
	name: string;
	maker: string;
	/** Pumps: 'Tubed' | 'Tubeless patch'. */
	form?: string;
	/** Optional sub-models. Absent means the device is its own single variant. */
	variants?: readonly Variant<Ext>[];
	/** Import key for the product shot: a file basename in pump-images (no extension). */
	image?: string;
	/** Source/licence credit for the image, shown on hover. See pump-images/CREDITS.md. */
	imageCredit?: string;
	/** Set for freely licensed images. */
	imageLicence?: ImageLicence;
}

// Id unions, derived from the catalog data (see catalog/)

export type AlgorithmId = (typeof import('./catalog/algorithms').algorithms)[number]['id'];

export type AppId = (typeof import('./catalog/apps').apps)[number]['id'];

export type ServerTypeId = (typeof import('./catalog/servers').serverTypes)[number]['id'];

export type CloudAccountId = (typeof import('./catalog/cloud-accounts').cloudAccounts)[number]['id'];

/** Every device id in the catalog. */
export type DeviceId = (typeof import('./catalog/index').devices)[number]['id'];

/** A catalog reference: a device id, optionally suffixed with `:variantId`. */
export type DeviceRef = DeviceId | `${DeviceId}:${string}`;

// Country overlay (per-country)

/** Surfaces one catalog device (optionally pinned to a variant) in a country. */
export interface CountryListing {
	/** 'omnipod-5' or 'omnipod-5:g7', a device id optionally suffixed with :variantId. */
	ref: DeviceRef;
	availability: 'available' | 'limited' | 'unavailable';
	/** Local note, e.g. "TGA approved, subsidised pods". */
	availabilityNote?: string;
	/** If branded differently here. */
	localName?: string;
	/** Subsidy ids (into this country's subsidies). */
	subsidy?: readonly string[];
	/** Escape hatch: rare per-country compat override (e.g. app not released here). */
	compat?: Compat;
}

export interface OfficialBody {
	name: string;
	full: string;
	stance: 'supportive' | 'neutral' | 'cautious' | 'opposed';
	statement: string;
	/** Source URL. Official statements should be sourced. */
	source?: string;
	/** When the statement was published or last confirmed. */
	asOf?: string;
}

export interface Subsidy {
	id: string;
	name: string;
	via: string;
	eligibility: string;
	covers: string;
	note?: string;
	link?: string;
}

export interface CommunityGroup {
	name: string;
	platform: string;
	size?: string;
	blurb?: string;
	link: string;
}

export interface Country {
	code: string; // 'AU'
	name: string;
	status: 'live' | 'soon';
	lastReviewed: string;
	maintainer: string;
	intro: string;
	/** Pumps + sensors surfaced here (refs into the catalog). */
	listings: readonly CountryListing[];
	/** Optional subset of algorithm ids; default is all. */
	algorithms?: readonly AlgorithmId[];
	officialPosition: { summary: string; bodies: readonly OfficialBody[] };
	subsidies: readonly Subsidy[];
	/** Location-specific groups for this country. */
	groups: readonly CommunityGroup[];
}

// Assembled view model (what a page renders)

/** A catalog device + variant + country overlay, flattened for rendering. */
export interface ResolvedDevice<Ext = unknown> {
	/** Stable, unique per listing; equals the listing ref. */
	id: string;
	deviceId: DeviceId;
	variantId?: string;
	kind: DeviceKind;
	/** Display name (localName ?? device name). */
	name: string;
	/** Variant qualifier, when pinned, e.g. "with Dexcom G7". */
	variant?: string;
	maker: string;
	form?: string;
	blurb?: string;
	specs: Specs;
	/** Fully merged: device then variant then country override. */
	compat: Compat;
	commercialAid?: string;
	pairsWith?: readonly string[];
	apps?: readonly DeviceApp[];
	cloudAccounts?: readonly DeviceCloudAccount[];
	image?: string;
	imageCredit?: string;
	imageLicence?: ImageLicence;
	sources: Source[];
	availability: CountryListing['availability'];
	availabilityNote?: string;
	/** Consumer-attached facts, populated by view.ts when an enricher is given. */
	ext?: Ext;
}

export interface CountryRef {
	code: string;
	name: string;
	status: 'live' | 'soon';
}

export interface CountryView<Ext = unknown> {
	country: {
		code: string;
		name: string;
		lastReviewed: string;
		maintainer: string;
		intro: string;
	};
	/** All countries, for the switcher. */
	countries: CountryRef[];
	algorithms: Algorithm[];
	pumps: ResolvedDevice<Ext>[];
	sensors: ResolvedDevice<Ext>[];
	officialPosition: { summary: string; bodies: readonly OfficialBody[] };
	subsidies: readonly Subsidy[];
	/** Location-specific groups for this country. */
	groups: readonly CommunityGroup[];
	/** Global communities, shared across countries. */
	globalGroups: readonly CommunityGroup[];
}
