import { Component, OnInit, signal, ViewChild } from '@angular/core';
import { AccountDetails } from './components/account-details/account-details';
import { MOCK_ACCOUNTS, BankAccount } from './mock-data';
import { CardModule } from 'primeng/card';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { CustomCurrencyPipe } from './currencyPipe';

@Component({
  selector: 'app-root',
  imports: [AccountDetails, CardModule, CustomCurrencyPipe, ProgressSpinnerModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App implements OnInit {
  accounts: BankAccount[] = [];
  accountSelected = signal(false);

  @ViewChild(AccountDetails)
  accountDetails!: AccountDetails;

selectAccount(account: BankAccount) {
  this.accountDetails.setAccount(structuredClone(account));
  console.log('Selected account:', account);
  this.accountSelected.set(true);
}

  ngOnInit(): void {
    this.accounts = MOCK_ACCOUNTS;
    console.log(this.accounts);
  }
}
