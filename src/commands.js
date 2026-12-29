// The ids are the commands as PTZJoy knows them
export const MOVEMENTS = [
	{ id: 'Left', label: 'Left' },
	{ id: 'Right', label: 'Right' },
	{ id: 'Up', label: 'Up' },
	{ id: 'Down', label: 'Down' },
	{ id: 'UpLeft', label: 'Up Left' },
	{ id: 'UpRight', label: 'Up Right' },
	{ id: 'DownLeft', label: 'Down Left' },
	{ id: 'DownRight', label: 'Down Right' },
	{ id: 'Stop', label: 'Stop' },
	{ id: 'ZoomIn', label: 'Zoom In' },
	{ id: 'ZoomOut', label: 'Zoom Out' },
	{ id: 'ZoomStop', label: 'Zoom Stop' },
	{ id: 'FocusAuto', label: 'Focus Auto' },
	{ id: 'FocusNear', label: 'Focus Near' },
	{ id: 'FocusFar', label: 'Focus Far' },
	{ id: 'Home', label: 'Home' },
]

const numbered = (count, id, label) =>
	Array.from({ length: count }, (_, i) => ({ id: `${id}${i + 1}`, label: `${label} ${i + 1}` }))

export const PORTS = [
	{ id: 'PortUp', label: 'Port Up' },
	{ id: 'PortDown', label: 'Port Down' },
	...numbered(5, 'Port', 'Port'),
]

export const CAMERAS = [
	{ id: 'CamNumUp', label: 'Camera Number Up' },
	{ id: 'CamNumDown', label: 'Camera Number Down' },
	...numbered(8, 'Camera', 'Camera'),
]

export const PRESET_FUNCTIONS = [
	{ id: 'IntPresets', label: 'Use Internal Presets' },
	{ id: 'ExtPresets', label: 'Use External Presets' },
	{ id: 'SetPreset', label: 'Save Current Preset' },
]

export const OTHER_FUNCTIONS = [
	{ id: 'XJoyOn', label: 'Pan Only On (Disable Tilt Up/Down)' },
	{ id: 'XJoyOff', label: 'Pan Only Off (Enable Tilt Up/Down)' },
	{ id: 'SlowJoy1', label: 'Slow/Stretch 1' },
	{ id: 'SlowJoy2', label: 'Slow/Stretch 2' },
	{ id: 'SlowJoy3', label: 'Slow/Stretch 3' },
	{ id: 'SlowJoyOff', label: 'Slow/Stretch Off' },
]

export const PRESET_COUNT = 32
export const MACRO_COUNT = 16
