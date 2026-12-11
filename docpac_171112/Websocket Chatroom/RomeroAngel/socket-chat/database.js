const Database = require('sqlite3');
console.log(Database);
//const db = new Database('./data/chat.db');
module.exports = db;

const db = new Database.require('./data/chat.db');