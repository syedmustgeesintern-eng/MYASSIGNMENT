const Redis = require('ioredis');
const env = require('./env');

let redisClient = null;

if (env.redisUrl) {
  redisClient = new Redis(env.redisUrl, {
    maxRetriesPerRequest: 1,
    enableReadyCheck: true,
    lazyConnect: true
  });

  redisClient.on('error', () => {});
}

module.exports = redisClient;
