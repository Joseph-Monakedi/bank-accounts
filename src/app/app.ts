import { Component, inject, OnInit, signal, ViewChild, InjectionToken } from '@angular/core';
import { AccountDetails } from './components/account-details/account-details';
import { MOCK_ACCOUNTS, BankAccount } from './mock-data';
import { CardModule } from 'primeng/card';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { CustomCurrencyPipe } from './currencyPipe';
import { UserService } from './services/user-service';
import { Networth } from './services/networth';
import { themeFactory } from '../theme.factory';
import { NgClass } from '@angular/common';

const APP_THEME = new InjectionToken<string>('APP_THEME');

@Component({
  selector: 'app-root',
  imports: [AccountDetails, CardModule, CustomCurrencyPipe, ProgressSpinnerModule, NgClass],
  providers: [
  {
    provide: APP_THEME,
    useFactory: themeFactory
  }
],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App implements OnInit {
  accounts= signal<BankAccount[]>([]);
  accountSelected = signal(false);
  userService = inject(UserService);
  networthService = inject(Networth);
  theme = inject(APP_THEME);

  @ViewChild(AccountDetails)
  accountDetails!: AccountDetails;

selectAccount(account: BankAccount) {
  this.accountDetails.setAccount(account);
  console.log('Selected account:', account);
  this.accountSelected.set(true);
}

  ngOnInit(): void {
    this.accounts.set(MOCK_ACCOUNTS);
    console.log(this.accounts);
  }
}
