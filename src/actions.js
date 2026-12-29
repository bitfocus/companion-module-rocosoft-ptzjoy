import { CAMERAS, MACRO_COUNT, MOVEMENTS, OTHER_FUNCTIONS, PORTS, PRESET_COUNT, PRESET_FUNCTIONS } from './commands.js'

const SAVE_COMMANDS = {
	Active: (number) => `ReSetPreset${number}`,
	Int: (number) => `SetIntPreset=${number}`,
	Ext: (number) => `SetExtPreset=${number}`,
}

export function getActions(instance) {
	const dropdown = (id, label, choices, initial) => ({ type: 'dropdown', id, label, default: initial, choices })
	const number = (label, max) => ({ type: 'number', id: 'presetNumber', label, default: 1, min: 1, max })
	const choose = (name, option) => ({
		name,
		options: [option],
		callback: ({ options }) => instance.device?.send(options[option.id]),
	})

	return {
		movement: choose('Basic Movement', dropdown('moveAction', 'Action', MOVEMENTS, 'Home')),
		portManagement: choose('Port Management', dropdown('portAction', 'Action', PORTS, 'Port1')),
		cameraManagement: choose('Camera Management', dropdown('cameraAction', 'Action', CAMERAS, 'Camera1')),
		presetManagement: choose('Preset Management', dropdown('presetAction', 'Action', PRESET_FUNCTIONS, 'SetPreset')),
		getPreset: {
			name: 'Load Preset',
			options: [number('Preset Number', PRESET_COUNT)],
			callback: ({ options }) => instance.device?.send(`Preset${options.presetNumber}`),
		},
		setPreset: {
			name: 'Save Preset',
			options: [
				{
					...dropdown(
						'setPresetType',
						'Preset Type',
						[
							{ id: 'Active', label: 'Type in use' },
							{ id: 'Int', label: 'Internal' },
							{ id: 'Ext', label: 'External' },
						],
						'Active',
					),
					description: 'Internal and External do nothing in some versions of PTZJoy',
				},
				number('Preset Number', PRESET_COUNT),
			],
			callback: ({ options }) => instance.device?.send(SAVE_COMMANDS[options.setPresetType](options.presetNumber)),
		},
		getMacro: {
			name: 'Run Macro',
			options: [number('Macro Number', MACRO_COUNT)],
			callback: ({ options }) => instance.device?.send(`RunMacro${options.presetNumber}`),
		},
		tally: choose(
			'Tally',
			dropdown(
				'tally',
				'Tally',
				[
					{ id: 'TallyOn', label: 'On' },
					{ id: 'TallyOff', label: 'Off' },
				],
				'TallyOn',
			),
		),
		power: choose(
			'Camera Power',
			dropdown(
				'power',
				'Power',
				[
					{ id: 'CamOn', label: 'On' },
					{ id: 'CamOff', label: 'Off' },
				],
				'CamOn',
			),
		),
		utils: choose('Other Functions', dropdown('utils', 'Function', OTHER_FUNCTIONS, 'XJoyOn')),
	}
}
