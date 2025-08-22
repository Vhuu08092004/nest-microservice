import { Module } from '@nestjs/common';

import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'NATS_SERVICE',
        transport: Transport.NATS, // NATS transport
        options: {
          servers: ['nats://nats:4222'], // NATS server URL
        },
      },
    ]),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
