import { Component, signal } from '@angular/core';
import { SimulateTransactionsDirective } from '../../simulate-transactions.directive';
import { CustomCurrencyPipe } from '../../currencyPipe';
import { CardModule } from 'primeng/card';
import { BankAccount } from '../../mock-data';

@Component({
  selector: 'app-account-details',
  imports: [SimulateTransactionsDirective, CustomCurrencyPipe, CardModule],
  template: `
    @if (account()) {
      <p-card
        [appSimulateTransactions]="account()"
        (transactionProcessed)="onTransactionProcessed()"
        class="shadow-2xl"
      >
        <ng-template pTemplate="title"> Account Details </ng-template>

        <ng-template pTemplate="content">
          <div class="space-y-4">
            <div>
              <p class="text-sm text-gray-400">Account Number</p>
              <p class="text-lg font-medium">
                {{ account().accountNumber }}
              </p>
            </div>

            <div>
              <p class="text-sm text-gray-400">Balance</p>
              <p [class]="'text-lg font-medium ' + (account().balance >= 0 ? 'text-green-500' : 'text-red-500')">
                {{ account().balance | customCurrency: account().currency }}
              </p>
            </div>

            <div>
              <p class="text-sm text-gray-400 mb-2">Transaction History</p>
              @for (
                transaction of account().transactions.slice(0, visibleCount()).reverse();
                track $index
              ) {
                <div class="flex justify-between text-sm py-1">
                  @switch(transaction.type){
                    @case('credit') {
                      <span class="text-green-400">
                        + {{ transaction.amount | customCurrency: account().currency }}
                      </span>
                    }
                    @case ('debit') {
                      <span class="text-red-400">
                        - {{ transaction.amount | customCurrency: account().currency }}
                      </span>
                    }
                  }
                  <span class="text-gray-500">{{ transaction.description }}</span>

                  <span>{{ transaction.type }}</span>
                </div>
              }
            </div>
          </div>
        </ng-template>
      </p-card>
    }
  `,
  styles: [``],
})
export class AccountDetails {
  account = signal<any | null>(null);
  visibleCount = signal(0);

  setAccount(account: BankAccount) {
    this.visibleCount.set(0);
    this.account.set(account);
    console.log('Account set in AccountDetails:', account);
  }

  onTransactionProcessed() {
    this.visibleCount.update((count) => count + 1);
  }

  formatCurrency(amount: number, currency: string): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  }
}
