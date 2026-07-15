import app from "./app";
import config from "./config";

const PORT = config.port || 5000;

const main = () => {
  app.listen(PORT, () => {
    console.log(`DevPulse server listening on port ${PORT}`);
  });
};

main();
