const NodeCache = require('node-cache');

// 60-second TTL cache
const cache = new NodeCache({ stdTTL: 60 });

module.exports = cache;
