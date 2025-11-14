export const environment = {
  production: true,
  coreBackendUrl:'https://auth.alore.io:8443',
  loginKey: 'kEdYkhmwhn6PprwOsxh5ggiYZquoCuai',
  scrapperURl:'camp-test.alore.io',
  // backendAPiURl:'https://camp-test.alore.io:9092',
  backendAPiURl:'https://auth.alore.io:9090',
  stripe: {
    publicKey: 'YOUR_STRIPE_PUBLIC_KEY',
    Testkey: 'YOUR_STRIPE_TEST_KEY',
    skKey:'YOUR_STRIPE_SECRET_KEY'

  },
  validCoupons: ['dfy2023', 'btt2023', 'masteroaug','tan30d'], // with out charging anything
  discount: '20%' ,
};
