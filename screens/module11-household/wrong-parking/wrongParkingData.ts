import { PARKING_IMAGE_ASSETS } from './WrongParking3DGraphics';

export interface ParkingBayPreset {
  id: string;
  label: string;
  shortLabel: string;
  zone: string;
  ownershipLabel: string;
  ownershipTone: 'emerald' | 'amber' | 'neutral';
  defaultIssueId: string;
}

export interface ViolationReasonChip {
  id: string;
  label: string;
  alertTemplate: string;
}

export interface DummyParkingPhotoPreset {
  id: string;
  title: string;
  caption: string;
  plateDetected: string;
  baySuggestedId: string;
  issueSuggestedId: string;
  suspectedOwnerUnit: string;
  imageUrl: string;
  tag: string;
}

export const PARKING_BAY_PRESETS: ParkingBayPreset[] = [
  {
    id: 'bay_b1_142',
    label: 'Basement 1 • Slot #B1-142',
    shortLabel: 'My Slot #B1-142',
    zone: 'Tower 2 Covered Resident Bay',
    ownershipLabel: 'Owned Bay',
    ownershipTone: 'emerald',
    defaultIssueId: 'issue_reserved',
  },
  {
    id: 'bay_2w_88',
    label: 'Basement 1 • Slot #2W-88',
    shortLabel: '2W Slot #2W-88',
    zone: 'Tower 2 Two-Wheeler Zone',
    ownershipLabel: 'Owned 2W',
    ownershipTone: 'emerald',
    defaultIssueId: 'issue_reserved',
  },
  {
    id: 'bay_driveway',
    label: 'Basement 1 • Exit Ramp Lane',
    shortLabel: 'Driveway / Ramp',
    zone: 'Common Driveway • Pillar T2-B1',
    ownershipLabel: 'No Parking Zone',
    ownershipTone: 'amber',
    defaultIssueId: 'issue_driveway',
  },
  {
    id: 'bay_ev',
    label: 'Basement 1 • EV Charger Bay 03',
    shortLabel: 'EV / Visitor Bay',
    zone: 'Shared EV Charging Zone',
    ownershipLabel: 'EV Shared',
    ownershipTone: 'neutral',
    defaultIssueId: 'issue_ev_misuse',
  },
];

export const VIOLATION_REASON_CHIPS: ViolationReasonChip[] = [
  {
    id: 'issue_reserved',
    label: 'In My Reserved Bay',
    alertTemplate: 'Unauthorized vehicle parked in reserved resident bay.',
  },
  {
    id: 'issue_driveway',
    label: 'Blocking Exit / Car',
    alertTemplate: 'Double-parked vehicle blocking residential driveway lane.',
  },
  {
    id: 'issue_ev_misuse',
    label: 'EV Bay Misuse',
    alertTemplate: 'Non-charging vehicle occupying shared EV charger slot.',
  },
  {
    id: 'issue_no_rfid',
    label: 'No RFID / Sticker',
    alertTemplate: 'Unregistered vehicle without society RFID tag inside deck.',
  },
];

export const DUMMY_EVIDENCE_PRESETS: DummyParkingPhotoPreset[] = [
  {
    id: 'evd_bay_142',
    title: 'Silver Hatchback in Slot #B1-142',
    caption: 'Bay line + rear plate clearly visible',
    plateDetected: 'KA-01-MJ-4921',
    baySuggestedId: 'bay_b1_142',
    issueSuggestedId: 'issue_reserved',
    suspectedOwnerUnit: 'Tower 4 • Flat 602 (Whitefield Registry)',
    imageUrl: PARKING_IMAGE_ASSETS.bayOccupied,
    tag: 'Bay Proof',
  },
  {
    id: 'evd_driveway',
    title: 'White SUV Blocking Ramp T2-B1',
    caption: 'Double-parked blocking exit lane',
    plateDetected: 'KA-03-HT-7712',
    baySuggestedId: 'bay_driveway',
    issueSuggestedId: 'issue_driveway',
    suspectedOwnerUnit: 'Visitor Pass • Tower 1 Guest',
    imageUrl: PARKING_IMAGE_ASSETS.drivewayBlocked,
    tag: 'Driveway',
  },
  {
    id: 'evd_ev_bay',
    title: 'Sedan Parked in Green EV Bay',
    caption: 'Occupying charger slot without plugging in',
    plateDetected: 'KA-05-NC-2094',
    baySuggestedId: 'bay_ev',
    issueSuggestedId: 'issue_ev_misuse',
    suspectedOwnerUnit: 'Tower 2 • Flat 904',
    imageUrl: PARKING_IMAGE_ASSETS.evBayMisuse,
    tag: 'EV Zone',
  },
];

export interface SubmittedParkingNotice {
  id: string;
  plateNumber: string;
  bayLabel: string;
  issueLabel: string;
  photoUrl: string;
  photoTitle: string;
  matchedOwnerUnit: string;
  createdAtLabel: string;
  guardEscalated: boolean;
  resolved: boolean;
}
