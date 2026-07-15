import app from "./app";
import config from "./config";
import { initDB } from "./db";

const PORT = config.port || 5000;

const main = () => {
  initDB();
  app.listen(PORT, () => {
    console.log(`DevPulse server listening on port ${PORT}`);
  });
};

main();
