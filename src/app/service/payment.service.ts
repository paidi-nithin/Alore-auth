import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BillingDetails } from '../model/billing';
import { Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  countries = [
    { name: 'Afghanistan', code: '+93' },
    { name: 'Albania', code: '+355' },
    { name: 'Algeria', code: '+213' },
    { name: 'Andorra', code: '+376' },
    { name: 'Angola', code: '+244' },
    { name: 'Antigua and Barbuda', code: '+1-268' },
    { name: 'Argentina', code: '+54' },
    { name: 'Armenia', code: '+374' },
    { name: 'Australia', code: '+61' },
    { name: 'Austria', code: '+43' },
    { name: 'Azerbaijan', code: '+994' },
    { name: 'The Bahamas', code: '+1-242' },
    { name: 'Bahrain', code: '+973' },
    { name: 'Bangladesh', code: '+880' },
    { name: 'Barbados', code: '+1-246' },
    { name: 'Belarus', code: '+375' },
    { name: 'Belgium', code: '+32' },
    { name: 'Belize', code: '+501' },
    { name: 'Benin', code: '+229' },
    { name: 'Bhutan', code: '+975' },
    { name: 'Bolivia', code: '+591' },
    { name: 'Bosnia and Herzegovina', code: '+387' },
    { name: 'Botswana', code: '+267' },
    { name: 'Brazil', code: '+55' },
    { name: 'Brunei', code: '+673' },
    { name: 'Bulgaria', code: '+359' },
    { name: 'Burkina Faso', code: '+226' },
    { name: 'Burundi', code: '+257' },
    { name: 'Cabo Verde', code: '+238' },
    { name: 'Cambodia', code: '+855' },
    { name: 'Cameroon', code: '+237' },
    { name: 'Canada', code: '+1' },
    { name: 'Central African Republic', code: '+236' },
    { name: 'Chad', code: '+235' },
    { name: 'Chile', code: '+56' },
    { name: 'China', code: '+86' },
    { name: 'Colombia', code: '+57' },
    { name: 'Comoros', code: '+269' },
    { name: 'Croatia', code: '+385' },
    { name: 'Cuba', code: '+53' },
    { name: 'Cyprus', code: '+357' },
    { name: 'Czech Republic', code: '+420' },
    { name: 'Denmark', code: '+45' },
    { name: 'Djibouti', code: '+253' },
    { name: 'Dominica', code: '+1-767' },
    { name: 'Dominican Republic', code: '+1-809, +1-829, +1-849' },
    { name: 'Ecuador', code: '+593' },
    { name: 'Egypt', code: '+20' },
    { name: 'El Salvador', code: '+503' },
    { name: 'Equatorial Guinea', code: '+240' },
    { name: 'Eritrea', code: '+291' },
    { name: 'Estonia', code: '+372' },
    { name: 'Eswatini', code: '+268' },
    { name: 'Ethiopia', code: '+251' },
    { name: 'Fiji', code: '+679' },
    { name: 'Finland', code: '+358' },
    { name: 'France', code: '+33' },
    { name: 'Gabon', code: '+241' },
    { name: 'The Gambia', code: '+220' },
    { name: 'Georgia', code: '+995' },
    { name: 'Germany', code: '+49' },
    { name: 'Ghana', code: '+233' },
    { name: 'Greece', code: '+30' },
    { name: 'Grenada', code: '+1-473' },
    { name: 'Guatemala', code: '+502' },
    { name: 'Guinea', code: '+224' },
    { name: 'Guinea-Bissau', code: '+245' },
    { name: 'Guyana', code: '+592' },
    { name: 'Haiti', code: '+509' },
    { name: 'Honduras', code: '+504' },
    { name: 'Hungary', code: '+36' },
    { name: 'Iceland', code: '+354' },
    { name: 'India', code: '+91' },
    { name: 'Indonesia', code: '+62' },
    { name: 'Iran', code: '+98' },
    { name: 'Iraq', code: '+964' },
    { name: 'Ireland', code: '+353' },
    { name: 'Israel', code: '+972' },
    { name: 'Italy', code: '+39' },
    { name: 'Jamaica', code: '+1-876' },
    { name: 'Japan', code: '+81' },
    { name: 'Jordan', code: '+962' },
    { name: 'Kazakhstan', code: '+7' },
    { name: 'Kenya', code: '+254' },
    { name: 'Kiribati', code: '+686' },
    { name: 'North Korea', code: '+850' },
    { name: 'South Korea', code: '+82' },
    { name: 'Kosovo', code: '+383' },
    { name: 'Kuwait', code: '+965' },
    { name: 'Kyrgyzstan', code: '+996' },
    { name: 'Laos', code: '+856' },
    { name: 'Latvia', code: '+371' },
    { name: 'Lebanon', code: '+961' },
    { name: 'Lesotho', code: '+266' },
    { name: 'Liberia', code: '+231' },
    { name: 'Libya', code: '+218' },
    { name: 'Liechtenstein', code: '+423' },
    { name: 'Lithuania', code: '+370' },
    { name: 'Luxembourg', code: '+352' },
    { name: 'Madagascar', code: '+261' },
    { name: 'Malawi', code: '+265' },
    { name: 'Malaysia', code: '+60' },
    { name: 'Maldives', code: '+960' },
    { name: 'Mali', code: '+223' },
    { name: 'Malta', code: '+356' },
    { name: 'Marshall Islands', code: '+692' },
    { name: 'Mauritania', code: '+222' },
    { name: 'Mauritius', code: '+230' },
    { name: 'Mexico', code: '+52' },
    { name: 'Monaco', code: '+377' },
    { name: 'Mongolia', code: '+976' },
    { name: 'Montenegro', code: '+382' },
    { name: 'Morocco', code: '+212' },
    { name: 'Mozambique', code: '+258' },
    { name: 'Myanmar (Burma)', code: '+95' },
    { name: 'Namibia', code: '+264' },
    { name: 'Nauru', code: '+674' },
    { name: 'Nepal', code: '+977' },
    { name: 'Netherlands', code: '+31' },
    { name: 'New Zealand', code: '+64' },
    { name: 'Nicaragua', code: '+505' },
    { name: 'Niger', code: '+227' },
    { name: 'Nigeria', code: '+234' },
    { name: 'North Macedonia', code: '+389' },
    { name: 'Norway', code: '+47' },
    { name: 'Oman', code: '+968' },
    { name: 'Pakistan', code: '+92' },
    { name: 'Palau', code: '+680' },
    { name: 'Panama', code: '+507' },
    { name: 'Papua New Guinea', code: '+675' },
    { name: 'Paraguay', code: '+595' },
    { name: 'Peru', code: '+51' },
    { name: 'Philippines', code: '+63' },
    { name: 'Poland', code: '+48' },
    { name: 'Portugal', code: '+351' },
    { name: 'Qatar', code: '+974' },
    { name: 'Romania', code: '+40' },
    { name: 'Russia', code: '+7' },
    { name: 'Rwanda', code: '+250' },
    { name: 'Saint Kitts and Nevis', code: '+1-869' },
    { name: 'Saint Lucia', code: '+1-758' },
    { name: 'Saint Vincent and the Grenadines', code: '+1-784' },
    { name: 'Samoa', code: '+685' },
    { name: 'San Marino', code: '+378' },
    { name: 'Sao Tome and Principe', code: '+239' },
    { name: 'Saudi Arabia', code: '+966' },
    { name: 'Senegal', code: '+221' },
    { name: 'Serbia', code: '+381' },
    { name: 'Seychelles', code: '+248' },
    { name: 'Sierra Leone', code: '+232' },
    { name: 'Singapore', code: '+65' },
    { name: 'Slovakia', code: '+421' },
    { name: 'Slovenia', code: '+386' },
    { name: 'Solomon Islands', code: '+677' },
    { name: 'Somalia', code: '+252' },
    { name: 'South Africa', code: '+27' },
    { name: 'Spain', code: '+34' },
    { name: 'Sri Lanka', code: '+94' },
    { name: 'Sudan', code: '+249' },
    { name: 'Suriname', code: '+597' },
    { name: 'Sweden', code: '+46' },
    { name: 'Switzerland', code: '+41' },
    { name: 'Syria', code: '+963' },
    { name: 'Taiwan', code: '+886' },
    { name: 'Tajikistan', code: '+992' },
    { name: 'Tanzania', code: '+255' },
    { name: 'Thailand', code: '+66' },
    { name: 'Togo', code: '+228' },
    { name: 'Tonga', code: '+676' },
    { name: 'Trinidad and Tobago', code: '+1-868' },
    { name: 'Tunisia', code: '+216' },
    { name: 'Turkey', code: '+90' },
    { name: 'Turkmenistan', code: '+993' },
    { name: 'Tuvalu', code: '+688' },
    { name: 'Uganda', code: '+256' },
    { name: 'Ukraine', code: '+380' },
    { name: 'United Arab Emirates', code: '+971' },
    { name: 'United Kingdom', code: '+44' },
    { name: 'United States', code: '+1' },
    { name: 'Uruguay', code: '+598' },
    { name: 'Uzbekistan', code: '+998' },
    { name: 'Vanuatu', code: '+678' },
    { name: 'Vatican City', code: '+379' },
    { name: 'Venezuela', code: '+58' },
    { name: 'Vietnam', code: '+84' },
    { name: 'Yemen', code: '+967' },
    { name: 'Zambia', code: '+260' },
    { name: 'Zimbabwe', code: '+263' }
  ];
  verifyStatus: any;
  private calluserplan = new Subject<void>();
  callingUserPlan$ = this.calluserplan.asObservable();
  private calluserSubscriptionInfo = new Subject<void>();
  callSubscriptionInfo$ = this.calluserSubscriptionInfo.asObservable();
  token2: any;


  constructor(private httpClient: HttpClient) { }


  callPlanMethod() {
    this.calluserplan.next();
  }

  callSubscriptionInfo(){
    this.calluserSubscriptionInfo.next()
  }

  getAllPlans() {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // console.log('token in getAllPlans: ',token);
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };

    return this.httpClient.get(`${environment.backendAPiURl}/planDetails/getAllPlans`, httpOptions);
  }


  getPlanDetailByType(type: number) {
    // const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // console.log('token in getPlanDetailByType: ',token);
    let usrToken = '';

    const token1 = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;

    if (localStorage.getItem('ssoStatus')) {
      // const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '')    
      this.verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '')
      this.token2 = btoa(this.verifyStatus.access_token || '{}');
    }

    // const token2 = btoa(verifyStatus.access_token || '{}');

    if (token1) {
      usrToken = token1
    }
    else {
      // usrToken = token2
      usrToken = this.token2
    }

    const httpOptions = {
      headers: new HttpHeaders().set(
        // 'Authorization','Bearer ' + token
        'Authorization', 'Bearer ' + usrToken
      )
    }

    let param = new HttpParams().set('type', type);
    return this.httpClient.get(`${environment.backendAPiURl}/planDetails/getByType?${param}`, httpOptions);
  }

  getplanByPlanId(planId:any) {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // console.log('token in getAllPlans: ',token);
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token
      ),
    };
    let param = new HttpParams().set('planId', planId);
    return this.httpClient.get(`${environment.backendAPiURl}/planDetails/getByType?${param}`, httpOptions);
  }

  saveBilling(data: any): Observable<any> {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // console.log('token in saveBilling: ',token);
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + token
      )
    };




    return this.httpClient.post(`${environment.backendAPiURl}/billing/save`, data, httpOptions);

  }

  saveBillingCardDetails(data: any): Observable<any> {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // console.log('token in saveBilling: ',token);
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + token
      )
    };
    return this.httpClient.post(`${environment.backendAPiURl}/card/save`, data, httpOptions);

  }

  retrivebillingAddress(){
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization', 'Bearer ' + token
      )
    }
    return this.httpClient.get(`${environment.backendAPiURl}/billing/retrieve`, httpOptions)

  }

  saveCoupon(data: any): Observable<any> {
    let usrToken = '';
    if (JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token) {
      usrToken = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token
    }
    else {
      const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '')
      const token2 = btoa(verifyStatus.access_token || '{}');
      usrToken = token2
    }

    const param = new HttpParams()
      .set('couponName', data.couponName)
      .set('planId', data.planId);
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + usrToken
      )
    };
    return this.httpClient.post(`${environment.backendAPiURl}/coupon/save?${param}`, {}, httpOptions);

  }

  saveCard(data: any): Observable<any> {
    // console.log('data in saveCard: ',data);
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + token
      )
    };
    const param = new HttpParams().set('customerId', data.customerId).set('cardToken', data.cardToken);
    return this.httpClient.post(`${environment.backendAPiURl}/payment/saveCard?${param}`, {}, httpOptions);

  }

  createPaymentIntent(data: any): Observable<any> {

    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + token
      )
    };
    let currencies = ['usd']
    const params = new HttpParams()
      .set('amount', (data.amount * 100).toString())
      .set('customerId', data.customerId);
    return this.httpClient.post(`${environment.backendAPiURl}/payment/createIntent?${params}`, {}, httpOptions);
  }

  getUserPlan(): Observable<any> {


    let usrToken = '';

    const token1 = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;

    if (localStorage.getItem('ssoStatus')) {
      // const verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '')    
      this.verifyStatus = JSON.parse(localStorage.getItem('ssoStatus') || '')
      this.token2 = btoa(this.verifyStatus.access_token || '{}');
    }

    // const token2 = btoa(verifyStatus.access_token || '{}');

    if (token1) {
      usrToken = token1
    }
    else {
      // usrToken = token2
      usrToken = this.token2
    }


    const httpOptions = {
      headers: new HttpHeaders().set(
        // 'Authorization','Bearer ' + token
        'Authorization', 'Bearer ' + usrToken
      )
    }
    return this.httpClient.get(`${environment.backendAPiURl}/planDetails/getUserPlan`, httpOptions)
  }

  RetriveCardData() {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders().set(
        // 'Authorization','Bearer ' + token
        'Authorization', 'Bearer ' + token
      )
    }
    return this.httpClient.post(`${environment.backendAPiURl}/card/retrieve`,{}, httpOptions)

  }

  retriveCoupon(){
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    // console.log('token in saveBilling: ',token);
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' + token
      )
    };
    return this.httpClient.get(`${environment.backendAPiURl}/coupon/retrieve`, httpOptions);

  }







  // billing details info

  getBillingHistory() {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders().set(
        // 'Authorization','Bearer ' + token
        'Authorization', 'Bearer ' + token
      )
    }
    return this.httpClient.get(`${environment.backendAPiURl}/payment/history`, httpOptions)

  }


  getSubscriptionInfo() {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders().set(
        // 'Authorization','Bearer ' + token
        'Authorization', 'Bearer ' + token
      )
    }
    return this.httpClient.get(`${environment.backendAPiURl}/subscription/retrieve`, httpOptions)

  }

  confirmIntent(payload: any) {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization', 'Bearer ' + token
      )
    }
    return this.httpClient.post(`${environment.backendAPiURl}/payment/confirmIntent`, payload, httpOptions)

  }


  cancelSubscription(customerrId: any, subscriptionId: any) {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization', 'Bearer ' + token
      )
    }
    return this.httpClient.post(`${environment.backendAPiURl}/subscription/cancel?customerId=${customerrId}&subscriptionId=${subscriptionId}`,{}, httpOptions)

  }


  deleteCouponCode(){
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders().set(
        'Authorization', 'Bearer ' + token
      )
    }
    return this.httpClient.post(`${environment.backendAPiURl}/coupon/remove`,{}, httpOptions)


  }


}

