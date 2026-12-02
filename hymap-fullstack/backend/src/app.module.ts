import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module.js';
import { CustomersModule } from './customers/customers.module.js';

@Module({
  imports: [PrismaModule, CustomersModule],
})
export class AppModule {}