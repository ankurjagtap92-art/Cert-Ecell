export type CertificateType = 'participation' | 'volunteer';

export interface WhitelistEntry {
  id: string;
  email: string;
  type: CertificateType;
  defaultName?: string;
  departmentOrRole?: string;
  addedAt: string;
  claimed: boolean;
  claimedAt?: string;
  claimedName?: string;
  certificateNumber?: string;
}

export interface UserEligibility {
  email: string;
  isWhitelisted: boolean;
  eligibleTypes: CertificateType[];
  entries: WhitelistEntry[];
}

export interface IssuedCertificate {
  certificateId: string;
  email: string;
  recipientName: string;
  type: CertificateType;
  issuedAt: string;
  qrCodeValue: string;
  eventName: string;
  eventSubtitle: string;
  description: string;
}

export interface AdminStats {
  totalParticipationWhitelisted: number;
  totalVolunteerWhitelisted: number;
  claimedParticipation: number;
  claimedVolunteer: number;
}
