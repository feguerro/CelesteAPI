import { createApp } from './app.js';

const PORT = Number(process.env.PORT ?? 3000);
const { app } = createApp();

app.listen(PORT, () => {
  console.log(`Celeste Mountain API listening on http://localhost:${PORT}`);
  console.log(`Swagger UI available at http://localhost:${PORT}/docs`);
});
