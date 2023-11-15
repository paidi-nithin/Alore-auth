// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: true,
  coreBackendUrl:'https://auth.alore.io:8443/auth',
  loginKey: 'kEdYkhmwhn6PprwOsxh5ggiYZquoCuai',
  stripe: {
    // publicKey: 'pk_test_51NqZuNSDASwkNcp93EBxTRegmtcyy76S040rF0OFVmKmOV8DJ76NWRfDQe148dnaH1HN9xBhSgR3Bx0BFQSHHU0i00rvzQRIf4',
    // publicKey: 'pk_test_51NqZuNSDASwkNcp93EBxTRegmtcyy76S040rF0OFVmKmOV8DJ76NWRfDQe148dnaH1HN9xBhSgR3Bx0BFQSHHU0i00rvzQRIf4'
    // publicKey: 'pk_test_ZAzvBzXQqiehRZqWP2oMl1UU00TZF7OcPV'
    publicKey: 'pk_live_ZTTQOkPlDjZhyokyzMJtRVoX00aQi5gXgV'
  }
  
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
