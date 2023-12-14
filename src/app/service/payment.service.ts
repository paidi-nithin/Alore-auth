import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BillingDetails } from '../model/billing';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  verifyStatus:any;
  token2:any;

  constructor(private httpClient: HttpClient) { }

  getAllPlans(){
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // console.log('token in getAllPlans: ',token);
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get('https://auth.alore.io:9090/planDetails/getAllPlans', httpOptions);
  }

  getPlanDetailByType(type:number){
    // const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // console.log('token in getPlanDetailByType: ',token);
    let usrToken = '';

    const token1 = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;

    if(localStorage.getItem('ssoStatus')){
      // const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '')    
      this.verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '')  
      this.token2  =  btoa(this.verifyStatus.access_token || '{}');  
    }
    
    // const token2 = btoa(verifyStatus.access_token || '{}');
   
    if(token1){
      usrToken = token1
    }
    else{
      // usrToken = token2
      usrToken = this.token2
    }

    const httpOptions = {
      headers: new HttpHeaders().set(
        // 'Authorization','Bearer ' + token
        'Authorization','Bearer ' + usrToken
        )
    }

    let param = new HttpParams().set('type',type);
    return this.httpClient.get(`https://auth.alore.io:9090/planDetails/getByType?${param}`,httpOptions);
  }

  saveBilling(data: any): Observable<any>{
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // console.log('token in saveBilling: ',token);
    const httpOptions = {
      headers : new HttpHeaders().set(
        'Authorization',
        'Bearer ' + token
      )
    };

   

    const payload = {     
      firstName: data.firstName,
      lastName: "",
      email: "",
      transactionId: "",
      address: data.address,
      countryCode: "",
      postalCode: data.postalCode,
      city: data.city,
      country: data.country,
      state: "",
      tokenId: data.tokenId,
      cardId: data.cardId,
      brand: data.brand,
      cvc_check: data.cvc_check,
      exp_Month: data.exp_Month,
      exp_Year: data.exp_Year,
      funding: data.funding,
      last4Digit: data.last4Digit,
      clientIp: data.clientIp,
      couponName: data.couponName,
      phoneNumber: data.phoneNumber,
      planId: data.planId,
      transactionAmount: data.transactionAmount
    };
    
    return this.httpClient.post('https://auth.alore.io:9090/billing/save', payload, httpOptions);

  }

  saveCoupon(data:any): Observable<any>{
    // const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // const token = btoa(localStorage.getItem('responseAccessToken') || '{}');
    let usrToken = '';

    // const token1 = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // const verifyStatus =  JSON.parse(localStorage.getItem('ssoStatus') || '')
    // const token2 = btoa(verifyStatus.access_token || '{}');
    if(JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token){
      usrToken = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    }
    else{
      const verifyStatus =  JSON.parse(localStorage.getItem('ssoStatus') || '')
      const token2 = btoa(verifyStatus.access_token || '{}');
      usrToken = token2
    }
  
    // console.log('token in saveCoupon: ',token);
    const param = new HttpParams()
    .set('couponName', data.couponName)
    .set('planId', data.planId);
    const httpOptions = {
      headers : new HttpHeaders().set(
        'Authorization',
        // 'Bearer ' + token
        'Bearer ' + usrToken
      )
    };
    return this.httpClient.post(`https://auth.alore.io:9090/coupon/save?${param}`,{}, httpOptions);
    
  }

  saveCard(data:any):Observable<any>{
    // console.log('data in saveCard: ',data);
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + token
      )
    };
    const param = new HttpParams().set('customerId', data.customerId).set('cardToken', data.cardToken);
    return this.httpClient.post(`https://auth.alore.io:9090/payment/saveCard?${param}`,{},httpOptions);
    
  }

 createPaymentIntent(data:any):Observable<any>{
  // console.log('data in createPaymentIntent: ',data);
  // console.log('type of amount: ',typeof data.amount);
  // console.log('card in cardPaymentIntent: ',data.card._componentName );
  const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + token
      )
    };
    let currencies = ['usd']
  const param = new HttpParams().set('amount', data.amount*100);
  // const param = new HttpParams().set('amount', 10*100);
  return this.httpClient.post(`https://auth.alore.io:9090/payment/createIntent?${param}`,{},httpOptions);
 }

 getUserPlan():Observable<any>{
  // let token = ''
  // const token1 = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
  // const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '')
  // const token2 = btoa(verifyStatus.access_token || '{}');


  // if(token1){
  //   token = token1
  // }
  // else{
  //   token = token2
  // }

  let usrToken = '';

  const token1 = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;

  if(localStorage.getItem('ssoStatus')){
    // const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '')    
    this.verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '')  
    this.token2  =  btoa(this.verifyStatus.access_token || '{}');  
  }
  
  // const token2 = btoa(verifyStatus.access_token || '{}');
 
  if(token1){
    usrToken = token1
  }
  else{
    // usrToken = token2
    usrToken = this.token2
  }


  const httpOptions = {
    headers: new HttpHeaders().set(
      // 'Authorization','Bearer ' + token
      'Authorization','Bearer ' + usrToken
      )
  }
  return this.httpClient.get('https://auth.alore.io:9090/planDetails/getUserPlan', httpOptions)
 }


}

