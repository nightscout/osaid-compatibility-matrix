import type { OtherAidApp } from '../types';

/**
 * AID apps that are not matrix columns, with the pumps that they run. They are
 * not in catalog/algorithms.ts, because there a device without an entry reads
 * as "no" and nobody has reviewed every device for them.
 */
export const otherAidApps = [
	{
		id: 'iaps',
		name: 'iAPS',
		platform: 'iOS',
		docs: 'https://iaps.readthedocs.io/en/latest/',
		pumps: [
			{ pump: 'omnipod-eros' },
			{ pump: 'omnipod-dash' },
			{ pump: 'omnipod-5' },
			{ pump: 'medtrum-nano' },
			{ pump: 'dana-i' },
			{ pump: 'dana-rs', note: 'Firmware 3 only.' },
			{ pump: 'medtronic-paradigm:fw-old', note: 'The source lists the models and their firmware.' }
		],
		sources: [
			{
				label: 'iAPS 8.3.92 README, compatible devices',
				url: 'https://github.com/Artificial-Pancreas/iAPS/blob/486f85b271333dbd53685bc36aeed8b7a04d1c43/README.md#compatible-devices'
			}
		]
	}
] as const satisfies readonly OtherAidApp[];
