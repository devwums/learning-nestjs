import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getHealth(): {status: number, message: string} {
    return {
      status: 200,
      message: "System up and running"
    }
  }
}
