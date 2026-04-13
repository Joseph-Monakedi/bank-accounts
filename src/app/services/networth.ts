import { Injectable } from '@angular/core';
import { BankAccount } from '../mock-data';

@Injectable({
  providedIn: 'root',
})
export class Networth {
  conversionRates: { [key: string]: number } = {
    USD: 1,
    JPY: 0.009,
    ZAR: 0.065,
  };

calculateNetWorth(accounts: BankAccount[]): number {
  return accounts.reduce((total, account) => {
    const rate = this.conversionRates[account.currency] || 1;
    return total + (account.balance * rate);
  }, 0);
}
}
