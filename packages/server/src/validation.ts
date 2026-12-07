import { ValidationPipe } from '@nestjs/common';

/** The global request validation, shared by main.ts and the test app. */
export const createValidationPipe = () =>
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  });
