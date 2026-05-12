import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CurrencyService {
  private http = inject(HttpClient);

  private api = 'http://localhost:3000/currency';

  getCurrencies() {
    return this.http.get(`${this.api}/currencies`);
  }

  convert(base: string, target: string) {
    return this.http.get(
      `${this.api}/convert?base=${base}&target=${target}`
    );
  }

  historical(date: string, base: string, target: string) {
    return this.http.get(
      `${this.api}/historical?date=${date}&base=${base}&target=${target}`
    );
  }
}