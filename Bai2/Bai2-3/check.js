const loggerFromApp1 = require('./app1');
const loggerFromApp2 = require('./app2');
const loggerFromApp3 = require('./app3');

// In ra initCount cuối cùng để chứng minh cơ chế CJS module cache
console.log(`\nGiá trị initCount cuối cùng: ${loggerFromApp1.initCount}`);