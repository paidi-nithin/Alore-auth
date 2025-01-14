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
    publicKey: 'pk_live_ZTTQOkPlDjZhyokyzMJtRVoX00aQi5gXgV',
    Testkey: 'pk_test_ZAzvBzXQqiehRZqWP2oMl1UU00TZF7OcPV',
    skKey:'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'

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