import { combineRgb } from '@companion-module/base'
import { CAMERAS, MACRO_COUNT, MOVEMENTS, PORTS, PRESET_COUNT, PRESET_FUNCTIONS } from './commands.js'

export function getPresets() {
	const presets = {}
	const structure = []
	const addSection = (id, name, items) => {
		structure.push({ id, name, definitions: items.map((item) => `${id}_${item.id}`) })
		for (const { id: itemId, label, text = label, size = 18, actionId, options } of items)
			presets[`${id}_${itemId}`] = {
				type: 'simple',
				name: label,
				style: { text, size, color: combineRgb(255, 255, 255), bgcolor: combineRgb(0, 0, 0) },
				steps: [{ down: [{ actionId, options }], up: [] }],
				feedbacks: [],
			}
	}
	const choose = (choices, actionId, option, size) =>
		choices.map(({ id, label }) => ({ id, label, size, actionId, options: { [option]: id } }))
	const numbered = (count, label, actionId) =>
		Array.from({ length: count }, (_, i) => ({
			id: i + 1,
			label: `${label} ${i + 1}`,
			text: `${label}\n${i + 1}`,
			actionId,
			options: { presetNumber: i + 1 },
		}))
	const onOff = (label, actionId, on, off) => [
		{ id: 'on', label: `${label} On`, text: `${label}\nOn`, actionId, options: { [actionId]: on } },
		{ id: 'off', label: `${label} Off`, text: `${label}\nOff`, actionId, options: { [actionId]: off } },
	]

	addSection('movement', 'Basic Movement', choose(MOVEMENTS, 'movement', 'moveAction'))
	addSection('port', 'Port Management', choose(PORTS, 'portManagement', 'portAction'))
	addSection('camera', 'Camera Management', choose(CAMERAS, 'cameraManagement', 'cameraAction', 14))
	addSection('presets', 'Preset Management', choose(PRESET_FUNCTIONS, 'presetManagement', 'presetAction'))
	addSection('preset', 'Load Preset', numbered(PRESET_COUNT, 'Preset', 'getPreset'))
	addSection('macro', 'Run Macro', numbered(MACRO_COUNT, 'Macro', 'getMacro'))
	addSection('tally', 'Tally', onOff('Tally', 'tally', 'TallyOn', 'TallyOff'))
	addSection('power', 'Camera Power', onOff('Power', 'power', 'CamOn', 'CamOff'))
	return { structure, presets }
}
