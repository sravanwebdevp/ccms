import { UserProfile } from '../types/auth';

export const DEMO_USERS: Record<string, UserProfile & { passwordHash: string }> = {
  citizen: {
    id: 'USR-CIT-1001',
    name: 'Sri S. Ramakrishna Sharma',
    role: 'citizen',
    mobile: '9848022334',
    email: 'ramakrishna.sharma@gmail.com',
    zone: 'Zone 4 - Gajuwaka',
    wardNo: 62,
    passwordHash: 'citizen123'
  },
  officer: {
    id: 'USR-OFF-2004',
    name: 'Sri M. Ramesh Babu',
    role: 'officer',
    empCode: 'GVMC-OFF-402',
    designation: 'Assistant Executive Engineer (AEE)',
    department: 'Water Supply & Sanitation',
    zone: 'Zone 4 - Gajuwaka',
    wardNo: 62,
    mobile: '9440188220',
    email: 'aee.water.gvmc@ap.gov.in',
    passwordHash: 'officer123'
  },
  supervisor: {
    id: 'USR-SUP-3002',
    name: 'Smt. K. Anjanadevi',
    role: 'supervisor',
    empCode: 'GVMC-SUP-101',
    designation: 'Superintending Engineer / Zonal Supervisor',
    department: 'Engineering & Public Health',
    zone: 'Zone 4 - Gajuwaka',
    mobile: '9440188100',
    email: 'se.zone4.gvmc@ap.gov.in',
    passwordHash: 'super123'
  },
  commissioner: {
    id: 'USR-COMM-001',
    name: 'Sri K. Venkata Rao, IAS',
    role: 'commissioner',
    empCode: 'GVMC-COMM-001',
    designation: 'Municipal Commissioner',
    department: 'Executive Head, GVMC',
    zone: 'All Zones (1-8)',
    mobile: '0891-2565123',
    email: 'commissioner.gvmc@ap.gov.in',
    passwordHash: 'comm123'
  }
};
