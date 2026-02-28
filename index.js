const express = require("express");
const { Client } = require("pg");

const app = express();
const port = 3000;

const client = new Client({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

client.connect()
  .then(() => console.log("DB Connected"))
  .catch(err => console.error("DB Error", err));

app.get("/", async (req, res) => {
  const result = await client.query("SELECT NOW()");
  res.send(`DB Time: ${result.rows[0].now}`);
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});