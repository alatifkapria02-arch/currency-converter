import { Controller, Get, Query } from '@nestjs/common';
import { CurrencyService } from './currency.service';

@Controller('currency')
export class CurrencyController {
  constructor(private readonly currencyService: CurrencyService) {}

  @Get('currencies')
  getCurrencies() {
    return this.currencyService.getCurrencies();
  }

  @Get('convert')
  convert(
    @Query('base') base: string,
    @Query('target') target: string,
  ) {
    return this.currencyService.convert(base, target);
  }

  @Get('historical')
  historical(
    @Query('date') date: string,
    @Query('base') base: string,
    @Query('target') target: string,
  ) {
    return this.currencyService.historical(date, base, target);
  }
}