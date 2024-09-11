import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PaymentService } from 'src/app/service/payment.service';

@Component({
  selector: 'app-cancel-subscription-confirmation',
  templateUrl: './cancel-subscription-confirmation.component.html',
  styleUrls: ['./cancel-subscription-confirmation.component.scss']
})
export class CancelSubscriptionConfirmationComponent implements OnInit {

  cancelLoader:any = false;
  constructor(
    public dialogRef: MatDialogRef<CancelSubscriptionConfirmationComponent>,
    private paymentService :PaymentService,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) { }

  ngOnInit(): void {
    
  }

  cancelSubscription(){
    this.cancelLoader = true
    this.paymentService.cancelSubscription(this.data.customerId,this.data.subscriptionId).subscribe((res:any) =>{
      if(res.code == 200){
        this.cancelLoader = false
        this.dialogRef.close(true)
      }
    })

  }

}
