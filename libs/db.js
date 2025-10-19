import mysql2 from 'mysql2/promise';

const connectionPool = await mysql2.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Hamam@3415',
  database: 'new_database',
  connectionLimit: 3,
});

export default connectionPool;
