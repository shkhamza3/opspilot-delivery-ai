import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { HealthModule } from './health/health.module.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BusinessesModule } from './businesses/businesses.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // load .env, usable everywhere
    TypeOrmModule.forRootAsync({
      inject: [ConfigService], // give us the config reader
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: Number(config.get('DB_PORT')),
        username: config.get<string>('DB_USER'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME'),
        autoLoadEntities: true, // pick up entities we add later
        synchronize: false, // never auto-change tables; we'll use migrations
      }),
    }),
    HealthModule,
    BusinessesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
