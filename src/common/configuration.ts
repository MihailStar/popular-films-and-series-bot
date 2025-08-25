import 'dotenv/config';
import { cleanEnv, num, port, str, url } from 'envalid';

export const configuration = cleanEnv(process.env, {
  NODE_ENV: str({ choices: ['development', 'production'] }),
  BOT_TOKEN: str(),
  BOT_ADMIN_ID: num(),
  BOT_WEBHOOK_URL: url({ devDefault: '' }),
  POSTGRES_URL: url(),
  SERVER_PORT: port(),
  POPULARS_URL: url(),
  RATINGS_URL: url(),
});
