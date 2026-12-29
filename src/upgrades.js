import { DEFAULT_PORT } from './config.js'

// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: the port was text, and showing the commands in the log is up to the log level now
	(_context, { config }) => {
		const result = { updatedConfig: null, updatedActions: [], updatedFeedbacks: [] }
		if (config && (typeof config.port === 'string' || 'debuglog' in config)) {
			config.port = Number(config.port) || DEFAULT_PORT
			delete config.debuglog
			result.updatedConfig = config
		}
		return result
	},
]
