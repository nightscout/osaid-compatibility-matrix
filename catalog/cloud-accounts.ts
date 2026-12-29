import type { CloudAccount } from '../types';

/** The accounts that a pump maker's app reports to. Devices refer to these by id. */
export const cloudAccounts = [
	{
		id: 'glooko',
		name: 'Glooko',
		operator: 'Glooko',
		sources: [{ label: 'Insulet, Glooko', url: 'https://www.omnipod.com/current-podders/apps-software/glooko' }]
	},
	{
		id: 'tandem-source',
		name: 'Tandem Source',
		operator: 'Tandem',
		sources: [{ label: 'Tandem Source', url: 'https://www.tandemdiabetes.com/products/software-apps/tandem-source' }]
	},
	{
		id: 'carelink',
		name: 'CareLink Personal',
		operator: 'Medtronic',
		sources: [
			{
				label: 'MiniMed Mobile app user guide',
				url: 'https://www.minimed.com/content/dam/documents/en-us/MiniMed-Mobile-App-User-Guide.pdf'
			}
		]
	},
	{
		id: 'mylife-cloud',
		name: 'mylife Cloud',
		operator: 'Ypsomed',
		sources: [
			{
				label: 'mylife Cloud phase-out',
				url: 'https://www.mylife-diabetescare.com/en/products/therapy-management/mylife-digital/mylife-cloud-phase-out'
			}
		]
	},
	{
		id: 'tidepool',
		name: 'Tidepool',
		operator: 'Tidepool',
		sources: [{ label: 'twiist FAQ', url: 'https://www.twiist.com/faq' }]
	},
	{
		id: 'medtrum-easyview',
		name: 'EasyView',
		operator: 'Medtrum',
		sources: [{ label: 'Medtrum apps', url: 'https://www.medtrum.com/supports/application' }]
	}
] as const satisfies readonly CloudAccount[];
