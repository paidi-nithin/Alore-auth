export interface IInviteduser {
    userId: string;
    companyId: string;
    permissionId: string;
    role: string;
    campaignId: string;
    firstName: string;
    lastName: any;
    emailId: string;
    isUserSelected: boolean;
}

export interface IUserList {
    id: number;
    userId: string;
    companyId: string;
    createdDate: number;
    updatedDate: number;
    deleted: number;
    firstName: string;
    lastName: string;
    userName: string;
    userEmailId: string;
    emailId: string;
    companyName: string;
    userPhoto: string;
    companyDomain: string;
    blocked: number;
    sourceId?: any;
    designation: string;
    phone: string;
    address: string;
    prospectStatus: string;
    city: string;
    state: string;
    country: string;
    pin: string;
    verified: number;
    verifyDate?: any;
    isUserSelected?: boolean;
    sharedWithMeList: any[];
    sharedEmailWithMeList: any[];
}
export interface IRemoveUserPayload{
    userId: string;
    campaignId: string;
}
