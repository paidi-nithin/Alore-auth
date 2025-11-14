// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: true,
  coreBackendUrl:'https://auth.alore.io:8443/auth',
  loginKey: 'kEdYkhmwhn6PprwOsxh5ggiYZquoCuai',
  scrapperURl:'camp-test.alore.io',
  // backendAPiURl:'https://camp-test.alore.io:9092',
  backendAPiURl:'https://auth.alore.io:9090',

  stripe: {
    publicKey: 'YOUR_STRIPE_PUBLIC_KEY',
    Testkey: 'YOUR_STRIPE_TEST_KEY',
    skKey:'YOUR_STRIPE_SECRET_KEY'

  },
  validCoupons: ['dfy2023', 'btt2023', 'masteroaug','tan30d'],
  discount: '20%' 


  
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.

// see there is compnent f the section is under developement to show 