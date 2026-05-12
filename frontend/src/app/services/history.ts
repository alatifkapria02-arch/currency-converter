import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class HistoryService {
  private key = 'conversion-history';

  save(data: any) {
    const existing = this.get();

    existing.unshift(data);

    localStorage.setItem(this.key, JSON.stringify(existing));
  }

  get() {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }
}