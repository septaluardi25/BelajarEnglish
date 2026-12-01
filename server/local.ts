import 'dotenv/config';
import app from './app.js';

const parsedPort = Number(process.env.PORT);
const PORT =
  Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535
    ? parsedPort
    : 3001;

app.listen(PORT, () => {
  console.log(`[API] Server berjalan di http://localhost:${PORT}`);
});
