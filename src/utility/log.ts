import { appendFileSync } from 'node:fs';
import { EOL } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const LOG_PATH = '../../error.log';

export function log(errorOrErrorDescription: unknown): void {
  /** `__filename` */
  const filePath = fileURLToPath(import.meta.url);
  /** `__dirname` */
  const directoryPath = dirname(filePath);

  const logMessage =
    errorOrErrorDescription instanceof Error
      ? `${
          errorOrErrorDescription.stack ?? errorOrErrorDescription.toString()
        }}`
      : String(errorOrErrorDescription);
  const logDate = new Date().toISOString();

  appendFileSync(
    join(directoryPath, LOG_PATH),
    `${logMessage}${EOL}${logDate}${EOL}`,
  );
}
