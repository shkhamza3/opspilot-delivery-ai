import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get() // handles GET /health
  check() {
    return { status: 'ok' };
  }
}
