import http, { type Server } from 'http';
import ipRangeCheck from 'ip-range-check';
import type Bot from 'node-telegram-bot-api';
import requestIp from 'request-ip';
import { StatusCode } from './common/status-code.js';
import { isObject } from './utility/is-object.js';

/** @tutorial https://core.telegram.org/bots/webhooks#the-short-version */
const TELEGRAM_SUBNETS = ['91.108.4.0/22', '149.154.160.0/20'];
const MEGABYTE_IN_BYTES = 1024 * 1024;
const MAX_BODY_SIZE = MEGABYTE_IN_BYTES;

export function createServer(
  updateHandler: (update: Bot.Update) => void,
): Server {
  return http.createServer((request, response) => {
    if (request.url === '/bot' && request.method === 'POST') {
      const clientIp = requestIp.getClientIp(request);

      if (clientIp === null || !ipRangeCheck(clientIp, TELEGRAM_SUBNETS)) {
        response.statusCode = StatusCode.FORBIDDEN;
        response.end();

        return;
      }

      let body = '';
      let bodySize = 0;

      request
        .on('data', (chunk: Buffer | string) => {
          bodySize += chunk.length;

          if (bodySize > MAX_BODY_SIZE) {
            response.statusCode = StatusCode.PAYLOAD_TOO_LARGE;
            response.end();

            request.destroy();

            return;
          }

          body += chunk.toString();
        })
        .on('end', () => {
          try {
            const payload = JSON.parse(body) as Bot.Update;

            if (!isObject(payload) || typeof payload.update_id !== 'number') {
              const payloadError = new Error('Payload is not valid');
              payloadError.name = 'PayloadError';
              throw payloadError;
            }

            updateHandler(payload);

            response.statusCode = StatusCode.OK;
            response.end();
          } catch {
            response.statusCode = StatusCode.BAD_REQUEST;
            response.end();
          }
        });

      return;
    }

    response.statusCode = StatusCode.NOT_FOUND;
    response.end();
  });
}
