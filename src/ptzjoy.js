import { InstanceStatus } from '@companion-module/base'

const TIMEOUT = 5000

export class PtzJoy {
	#base
	#events
	#abort = new AbortController()

	/**
	 * @param {{ host: string, port: number }} options
	 * @param {{ onStatus: Function, onLog: Function }} events
	 */
	constructor({ host, port }, events) {
		this.#events = events
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the PTZJoy computer')
			return
		}
		this.#base = `http://${host.includes(':') ? `[${host}]` : host}:${port}/PTZJoy=`
		events.onStatus(InstanceStatus.Ok)
	}

	destroy() {
		this.#abort.abort()
	}

	async send(command) {
		if (!this.#base) return
		this.#events.onLog('debug', `Sending: ${command}`)
		try {
			const response = await fetch(this.#base + command, {
				signal: AbortSignal.any([this.#abort.signal, AbortSignal.timeout(TIMEOUT)]),
			})
			await response.arrayBuffer()
			this.#events.onStatus(InstanceStatus.Ok)
			if (!response.ok) this.#events.onLog('error', `PTZJoy refused ${command}: HTTP ${response.status}`)
		} catch (err) {
			if (this.#abort.signal.aborted) return
			// PTZJoy runs the command, but its answer is not valid HTTP
			if (err.cause?.name === 'HTTPParserError') {
				this.#events.onStatus(InstanceStatus.Ok)
				return
			}
			const reason = err.name === 'TimeoutError' ? 'PTZJoy does not answer' : err.cause?.message || err.message
			this.#events.onStatus(InstanceStatus.ConnectionFailure, reason)
			this.#events.onLog('error', `Command failed: ${reason}`)
		}
	}
}
