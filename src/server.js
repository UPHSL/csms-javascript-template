import { createApp } from "./app.js";

const host = "127.0.0.1";
const port = 3000;

const app = createApp();

app.listen(port, host, () => {
  console.log(`CSMS Express starter running at http://${host}:${port}`);
});