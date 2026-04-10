import {
  Directive,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnDestroy,
  OnChanges,
  SimpleChanges
} from '@angular/core';

@Directive({
  selector: '[appSimulateTransactions]'
})
export class SimulateTransactionsDirective
  implements OnInit, OnDestroy, OnChanges {

  @Input('appSimulateTransactions') account: any;
  @Output() transactionProcessed = new EventEmitter<void>();

  private index = 0;
  private timeoutId: any;

  ngOnInit() {
    this.startIfValid();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['account']) {
      this.resetAndRestart();
    }
  }

  startIfValid() {
    if (!this.account || !this.account.transactions?.length) return;
    this.startReplay();
  }

  resetAndRestart() {

    clearTimeout(this.timeoutId);

    if (!this.account || !this.account.transactions?.length) return;

    this.index = 0;


    this.startReplay();
  }

  startReplay() {
    if (this.index >= this.account.transactions.length - 1 ) return;

    const delay = this.getRandomDelay();

    this.timeoutId = setTimeout(() => {
      const transaction = this.account.transactions[this.index];

      //change balance
      if (transaction.type === 'credit') {
        this.account.balance += transaction.amount;
      } else {
        this.account.balance -= transaction.amount;
      }

      this.index++;
      //emit event to notify parent component to update the view
      this.transactionProcessed.emit();

      // recursively call to process the next transaction
      this.startReplay();

    }, delay);
  }

  getRandomDelay(): number {
    // Simulate a randomdelay between 500ms and 4000ms
    return Math.floor(Math.random() * (3500)) + 500;
  }

  ngOnDestroy() {
    clearTimeout(this.timeoutId);
  }
}