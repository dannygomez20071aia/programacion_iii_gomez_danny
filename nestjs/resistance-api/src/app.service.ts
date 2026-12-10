import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Danny Gomez!';
  }
  getHealth(): any {
    return {
      service: 'resistance-api',
      autor: 'Danny Gomez',
      version: '0.0.1',
    };
  }

}
