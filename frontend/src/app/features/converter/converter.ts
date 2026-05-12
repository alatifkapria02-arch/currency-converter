import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CurrencyService } from '../../services/currency';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-converter',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule,

    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressSpinnerModule,
  ],

  templateUrl: './converter.html',
  styleUrls: ['./converter.css'],
})
export class ConverterComponent implements OnInit {
hasResult = false;
 
  amount = 1;

  fromCurrency = 'USD';

  toCurrency = 'PKR';

  selectedDate: Date | null = null;

  convertedAmount: number | null = null;

  loading = false;

  currencies: string[] = [];

  history: any[] = [];

  constructor(
    private currencyService: CurrencyService,
      private cdr: ChangeDetectorRef
    
  ) {}

  ngOnInit(): void {

    this.loadCurrencies();

    this.loadHistory();
  }

  loadCurrencies(): void {

    this.currencyService.getCurrencies()
      .subscribe((response: any) => {

        this.currencies = Object.keys(response.data);

      });
  }

convertCurrency(): void {

  this.loading = true;
  this.convertedAmount = null;

  const from = this.fromCurrency;
  const to = this.toCurrency;
  const amount = Number(this.amount);
  const date = this.selectedDate;

  if (date) {

    const formattedDate = date.toISOString().split('T')[0];

    this.currencyService
      .historical(formattedDate, from, to)
      .subscribe({
        next: (res: any) => {

          const rate = res.data[formattedDate][to];

          this.finish(amount, from, to, rate, date);
        },
        error: () => this.loading = false
      });

  } else {

    this.currencyService
      .convert(from, to)
      .subscribe({
        next: (res: any) => {

          const rate = res.data[to];

          this.finish(amount, from, to, rate, null);
        },
        error: () => this.loading = false
      });
  }
}

finish(amount: number, from: string, to: string, rate: number, historicalDate: Date | null): void {

this.convertedAmount = amount * rate;
this.hasResult = true;
  this.loading = false;
this.cdr.detectChanges(); // 🔥 forces UI refresh
  this.history.unshift({
    amount,
    from,
    to,
    result: this.convertedAmount,
    date: new Date(),
    historicalDate
  });

  localStorage.setItem('currency-history', JSON.stringify(this.history));


}


  loadHistory(): void {

    const data =
      localStorage.getItem('currency-history');

    if (data) {
      this.history = JSON.parse(data);
    }
  }

swapCurrencies(): void {

  const from = this.fromCurrency;
  const to = this.toCurrency;

  this.fromCurrency = to;
  this.toCurrency = from;

  // force UI refresh
  this.convertedAmount = null;
}
}