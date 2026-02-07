import { Injectable } from '@angular/core';
import { PaymentAds } from 'app/shared/models/payments.interface';
import { AbstractFirestoreService } from 'app/shared/services/abstracts/AbstractFirestoreService';
import { AuthService } from 'app/shared/services/auth.service';
import { BehaviorSubject } from 'rxjs';


@Injectable()
export class PaymentsService extends AbstractFirestoreService<PaymentAds> {

  onUserChanged$: BehaviorSubject<PaymentAds> = new BehaviorSubject<PaymentAds>(null);

    override COLLECTION = 'payments';

    constructor(authService: AuthService) {
        super(authService);
  }

    private _list: PaymentAds;

    set list(value: PaymentAds) {
        this._list = value;
        this.onUserChanged$.next(value);
    }

//     // This will save the token to Firebase, triggering the cloud function
// processPayment(token: any, amount) {
//     const payment={token,amount};
//     return this.db.list(`/payments/${this.userId}`).push(payment)
//   }
  
}