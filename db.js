const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',         // update if using another MySQL user
  password: '1234',         // your password here
  database: 'college'   // use your DB name
});

db.connect((err) => {
  if (err) {
    console.error('DB connection failed:', err);
  } else {
    console.log('MySQL connected');
  }
});

module.exports = db;
