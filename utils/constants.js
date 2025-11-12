const hostname = (typeof window !== 'undefined') ? window.location.hostname : ''
const isLocal = hostname === 'localhost' || hostname === '127.0.0.1'

export const safeBackend = isLocal
  ? 'http://localhost:8080'
  : 'https://35rsnrx7il.execute-api.us-east-1.amazonaws.com/prod'

export const monitorBackend = isLocal
  ? 'http://localhost:8000'
  : 'https://api-monitor.bytemasks.com'

export const safeFrontend = isLocal
  ? 'http://localhost:5173'
  : 'https://safe.bytemasks.com'

export const monitorFrontend = isLocal
  ? 'http://localhost:3000'
  : 'https://monitor.bytemasks.com'

export const bshFrontend = isLocal
  ? 'http://localhost:3001'
  : 'https://hub.bytemasks.com'

export const domain = isLocal ? 'localhost' : 'bytemasks.com'
export const safeWebSocket = (typeof window !== 'undefined' && window.location.hostname === 'localhost')
 ? 'ws://localhost:8080/ws'
 : 'wss://9rh5gfjmuj.execute-api.us-east-1.amazonaws.com/prod'
