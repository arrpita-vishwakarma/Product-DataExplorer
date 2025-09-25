import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service.ts';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, PrismaService], //  added PrismaService
})
export class AppModule {}
