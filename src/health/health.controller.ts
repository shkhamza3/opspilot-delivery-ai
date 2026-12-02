import { Controller, Get } from '@nestjs/common';
import { DataSource } from 'typeorm';              // 1. the database connection type

@Controller('health')
export class HealthController {
  constructor(private readonly dataSource: DataSource) {}   // 2. NestJS gives us the connection

  @Get()                                           // handles GET /health
  async check() {                                  // 3. async, because the query takes time
    try {
      await this.dataSource.query('SELECT 1');     // 4. smallest possible question to the db
      return { status: 'ok', db: 'up' };           //    it answered → db is up
    } catch {
      return { status: 'ok', db: 'down' };         // 5. it threw an error → db is down
    }
  }
}