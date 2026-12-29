import type { ServerType } from '../types';

/**
 * The kinds of server that a follower or display app reads glucose from. A
 * maker's cloud is one entry whichever of its apps feeds it. 'nightscout' is
 * the Nightscout API, so it covers every server that answers it.
 */
export const serverTypes = [
	{ id: 'nightscout', name: 'Nightscout' },
	{ id: 'dexcom', name: 'Dexcom (Share)' },
	{ id: 'libre', name: 'FreeStyle Libre (LibreLinkUp)' },
	{ id: 'carelink', name: 'Medtronic CareLink' },
	{ id: 'eversense', name: 'Eversense' },
	{ id: 'medtrum', name: 'Medtrum EasyView' },
	{ id: 'twiist', name: 'twiist' }
] as const satisfies readonly ServerType[];
