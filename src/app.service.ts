import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: 'ok',
      service: 'myself-backend-nestjs',
      timestamp: new Date().toISOString(),
    };
  }
}
