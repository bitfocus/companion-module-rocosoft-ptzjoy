import assert from 'node:assert/strict'
import { once } from 'node:events'
import net from 'node:net'
import { test } from 'node:test'
import { PtzJoy } from '../src/ptzjoy.js'
import { UpgradeScripts } from '../src/upgrades.js'

test('accepts an answer that is not valid HTTP, and sends the command once', async (t) => {
	const requests = []
	const server = net.createServer((socket) => {
		socket.on('error', () => {})
		socket.on('data', (data) => {
			requests.push(data.toString().split('\r\n')[0])
			socket.end('Command received')
		})
	})
	server.listen(0, '127.0.0.1')
	await once(server, 'listening')
	t.after(() => server.close())

	const statuses = []
	const device = new PtzJoy(
		{ host: '127.0.0.1', port: server.address().port },
		{ onStatus: (status) => statuses.push(status), onLog: () => {} },
	)
	await device.send('SetIntPreset=3')
	assert.deepEqual(requests, ['GET /PTZJoy=SetIntPreset=3 HTTP/1.1'])
	assert.deepEqual(statuses, ['ok', 'ok'])
})

test('the port becomes a number', () => {
	const upgrade = (config) => UpgradeScripts[0]({ currentConfig: {} }, { config }).updatedConfig
	assert.deepEqual(upgrade({ host: '10.0.0.1', port: '8080', debuglog: true }), { host: '10.0.0.1', port: 8080 })
	assert.equal(upgrade({ host: '10.0.0.1', port: 80 }), null)
})
