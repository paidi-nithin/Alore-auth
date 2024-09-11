export interface IUserData {
    isMenuOpen: boolean;
    firstName: string;
    lastName: string;
    emailId: string;
    userId: string;
    companyId: string;
    profile?: any;
    blocked: number;
    verified: number;
    delete: number;
    role: any;
    createdDate: string;
    status:any;
    userStatus:any;
    lastLogin:any;
    inviteStatus:any
//   isMenuOpen: boolean = false;

}

export interface Users {
    id: number;
    userId: string;
    companyId: string;
    createDate: Date;
    updatedDate: Date;
    isDeleted: number;
    firstName: string;
    lastName: string;
    emailId: string;
    password?: any;
    companyName: string;
    companyDomain: string;
    addedDate: Date;
    verifiedDate?: any;
    isVerified: number;
    isBlocked: number;
    sourceUrl: number;
    signupVia: number;
    profilePicture?: any;
    onBoarding: number;
}

export interface IApprovalData {
    users: Users;
    approvalId: string;
    date: Date;
}

export interface IInvitationData {
    firstName: string;
    lastName: string;
    emailId: string;
    userId: string;
    companyId: string;
    profile?: any;
    blocked: number;
    verified: number;
    delete: number;
    role: number;
    createdDate: string;
}

