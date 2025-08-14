import { createClient } from 'redis'

const client = createClient({
  username: process.env.REDIS_USERNAME || 'default',
  password: process.env.REDIS_PASSWORD,
  socket: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379')
  }
})

client.on('error', (err) => console.log('Redis Client Error', err))

let isConnected = false

export const connectRedis = async () => {
  if (!isConnected) {
    try {
      await client.connect()
      isConnected = true
      console.log('Redis connected successfully')
    } catch (error) {
      console.error('Redis connection failed:', error)
    }
  }
  return client
}

export const getRedisClient = () => client

export default client