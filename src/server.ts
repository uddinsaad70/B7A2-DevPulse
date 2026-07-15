import app from "./app";

const PORT = process.env.PORT || 3000;

const main = () => {
  app.listen(PORT, () => {
    console.log(`DevPulse server listening on port ${PORT}`);
  });
};

main();
