import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
@Catch()
export class HttpErrorFilter implements ExceptionFilter {
    // 2. NestJS automatically calls catch() whenever an unhandled error is thrown
    catch(exception: unknown, host: ArgumentsHost) {
        // 3. Extract the underlying HTTP request and response objects (Express/Fastify)
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        // 4. Determine the HTTP status code
        const status =
            exception instanceof HttpException
                ? exception.getStatus() // e.g., 400 Bad Request, 404 Not Found
                : HttpStatus.INTERNAL_SERVER_ERROR; // Fallback to 500 for unexpected crashes

        // 5. Extract a clean error message
        const message =
            exception instanceof HttpException
                ? exception.getResponse()
                : 'Internal server error';

        // 6. Send a standardized JSON payload back to the client
        response.status(status).json({
            statusCode: status,
            timestamp: new Date().toISOString(),
            path: request.url,
            error: message,
        });
    }




}