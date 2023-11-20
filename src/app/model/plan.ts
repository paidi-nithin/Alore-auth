export interface PlanDetails {
    id: number,
    userId: string,
    companyId: string,
    createDate: string,
    updatedDate: string,
    isDeleted: number,
    planId: string,
    planName: string,
    yearlyPrice: string,
    monthlyPrice: string,
    noOfUsers: number,
    noOfMailSending: number,
    deleted: number,
    validaty: string,
    planType: number,
    warmupDailyLimit: number,
    warmupMaxLimit: number
}