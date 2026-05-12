import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class CurrencyService {
  private apiKey: string;
  private baseUrl = 'https://api.freecurrencyapi.com/v1';

  constructor(
    private httpService: HttpService,
    private configService: ConfigService,
  ) {
    this.apiKey = '4E0VK7BnkdeUuh1vegAt808v2IUjzUR6lxcvBMT2'
  }

  async getCurrencies() {
    const url = `${this.baseUrl}/currencies?apikey=${this.apiKey}`;

    const response = await firstValueFrom(
      this.httpService.get(url),
    );

    return response.data;
  }

  async convert(base: string, target: string) {
    const url = `${this.baseUrl}/latest?apikey=${this.apiKey}&base_currency=${base}&currencies=${target}`;

    const response = await firstValueFrom(
      this.httpService.get(url),
    );

    return response.data;
  }

  async historical(date: string, base: string, target: string) {
    const url = `${this.baseUrl}/historical?apikey=${this.apiKey}&date=${date}&base_currency=${base}&currencies=${target}`;

    const response = await firstValueFrom(
      this.httpService.get(url),
    );

    return response.data;
  }
}