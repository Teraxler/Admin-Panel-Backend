const sql = require("mssql");
const app = require("./app.js");
const dotenv = require("dotenv");
const port = 3000;

// load
dotenv.config();

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  server: process.env.DB_SERVER,
  driver: "msnodesqlv8",
  options: {
    trustedConnection: true,
    encrypt: false,
    trustServerCertificate: true,
  },
  port: Number(process.env.DB_PORT),
};

const appPool = new sql.ConnectionPool(config);

appPool
  .connect()
  .then((pool) => {
    console.log("✅ Connected to Database!");
    app.locals.db = pool;

    app.listen(port, () => {
      console.log(`Example app listening on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("error:", error);
    console.error("error:", JSON.stringify(error, null, 2));
  });
