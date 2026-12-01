import React from 'react';
import {
  PlumbingWrench3D,
  MeterRecharge3D,
  MaidBroom3D,
  LiftRescue3D,
  CarpentryHammer3D,
  FlatHome3D,
  PrivacyShield3D,
  TicketSla3D,
  type Icon3DProps,
} from '../../components/3d/Module3DIcons';

export type TicketCategory =
  | 'plumbing'
  | 'electrical'
  | 'housekeeping'
  | 'lift'
  | 'carpentry'
  | 'civil'
  | 'security';

export type TicketScope = 'personal' | 'common';

export type TicketStatus =
  | 'open'
  | 'in_progress'
  | 'resolved'
  | 'auto_closed'
  | 'logged'
  | 'assigned'
  | 'pending_signoff';

export interface TicketActivityItem {
  id: string;
  actorName: string;
  actorRole: string;
  timestamp: string;
  message: string;
  commentNote?: string;
  type: 'status_change' | 'assignment' | 'comment';
  hasAttachment?: boolean;
  hasVoiceNote?: boolean;
}

export interface MaintenanceTicket {
  id: string;
  title: string;
  description: string;
  category: TicketCategory;
  categoryLabel: string;
  scope: TicketScope;
  unitOrArea: string;
  status: TicketStatus;
  priority?: 'standard' | 'emergency';
  slaHoursLeft?: number;
  slaTimeStr?: string;
  assigneeName?: string;
  technician?: {
    name: string;
    role: string;
    phone: string;
    rating: number;
    avatar: string;
    etaMinutes: number;
  };
  createdAt: string;
  createdBy: {
    name: string;
    unit: string;
    isMe?: boolean;
  };
  responsesCount: number;
  hasPhoto?: boolean;
  hasVoiceNote?: boolean;
  attachments?: string[];
  activityLog: TicketActivityItem[];
  photoUrl?: string;
}

export const TICKET_CATEGORIES: { id: TicketCategory; label: string; Icon3D: React.FC<Icon3DProps> }[] = [
  { id: 'plumbing', label: 'Plumbing', Icon3D: PlumbingWrench3D },
  { id: 'electrical', label: 'Electricity', Icon3D: MeterRecharge3D },
  { id: 'housekeeping', label: 'Housekeeping', Icon3D: MaidBroom3D },
  { id: 'lift', label: 'Lift & Elevator', Icon3D: LiftRescue3D },
  { id: 'carpentry', label: 'Carpentry', Icon3D: CarpentryHammer3D },
  { id: 'civil', label: 'Civil & Seepage', Icon3D: FlatHome3D },
  { id: 'security', label: 'Security & Gate', Icon3D: PrivacyShield3D },
];

export const TICKET_STATUS_META: Record<
  TicketStatus,
  { label: string; filterGroup: 'open' | 'in_progress' | 'resolved' | 'auto_closed'; badgeVariant: 'cobalt' | 'emerald' | 'amber' | 'neutral' }
> = {
  open: { label: 'Open', filterGroup: 'open', badgeVariant: 'amber' },
  logged: { label: 'Open', filterGroup: 'open', badgeVariant: 'amber' },
  assigned: { label: 'In Progress', filterGroup: 'in_progress', badgeVariant: 'cobalt' },
  in_progress: { label: 'In Progress', filterGroup: 'in_progress', badgeVariant: 'emerald' },
  pending_signoff: { label: 'Signoff Due', filterGroup: 'in_progress', badgeVariant: 'cobalt' },
  resolved: { label: 'Resolved', filterGroup: 'resolved', badgeVariant: 'cobalt' },
  auto_closed: { label: 'Auto Closed', filterGroup: 'auto_closed', badgeVariant: 'amber' },
};

export const STATUS_FILTER_OPTIONS = [
  { id: 'all', label: 'Status : All' },
  { id: 'open', label: 'Status : Open' },
  { id: 'in_progress', label: 'Status : In Progress' },
  { id: 'resolved', label: 'Status : Resolved' },
  { id: 'auto_closed', label: 'Status : Auto Closed' },
] as const;

export function getTicketCategoryIcon(category: TicketCategory): React.FC<Icon3DProps> {
  return TICKET_CATEGORIES.find((c) => c.id === category)?.Icon3D ?? TicketSla3D;
}

export function getTicketCategoryLabel(category: TicketCategory): string {
  return TICKET_CATEGORIES.find((c) => c.id === category)?.label ?? category;
}

const formatNowTicketTimestamp = (): string => {
  const now = new Date();
  const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  return `${time} | Today`;
};

export function createTicketFromForm(input: {
  scope: TicketScope;
  category: TicketCategory;
  location: string;
  title: string;
  description: string;
  priority: 'standard' | 'emergency';
  hasPhoto: boolean;
  hasVoiceNote: boolean;
  attachments?: string[];
}): MaintenanceTicket {
  const idNum = Math.floor(455100 + Math.random() * 4800);
  return {
    id: `LR-${idNum}`,
    title: input.title,
    description: input.description,
    category: input.category,
    categoryLabel: getTicketCategoryLabel(input.category),
    scope: input.scope,
    unitOrArea: input.location,
    status: 'open',
    priority: input.priority,
    slaHoursLeft: input.priority === 'emergency' ? 2 : 24,
    slaTimeStr: input.priority === 'emergency' ? '2h 00m Priority SLA' : '24h 00m Standard SLA',
    assigneeName: 'NA',
    createdAt: formatNowTicketTimestamp(),
    createdBy: { name: 'Suriya K', unit: input.location, isMe: true },
    responsesCount: 0,
    hasPhoto: input.hasPhoto,
    hasVoiceNote: input.hasVoiceNote,
    attachments: input.attachments ?? [],
    activityLog: [],
  };
}

export function appendTicketCommentRecord(
  tickets: MaintenanceTicket[],
  ticketId: string,
  commentText: string,
  options?: { hasAttachment?: boolean; hasVoiceNote?: boolean }
): MaintenanceTicket[] {
  const timestamp = formatNowTicketTimestamp();
  return tickets.map((t) => {
    if (t.id !== ticketId) return t;
    const entry: TicketActivityItem = {
      id: `act_${Date.now()}`,
      actorName: 'Suriya K',
      actorRole: `(${t.unitOrArea})`,
      timestamp,
      message: commentText,
      type: 'comment',
      hasAttachment: options?.hasAttachment,
      hasVoiceNote: options?.hasVoiceNote,
    };
    return {
      ...t,
      responsesCount: t.responsesCount + 1,
      activityLog: [...(t.activityLog ?? []), entry],
    };
  });
}

export function updateTicketStatusRecord(
  tickets: MaintenanceTicket[],
  ticketId: string,
  nextStatus: TicketStatus,
  note: string,
  commentNote?: string
): MaintenanceTicket[] {
  const timestamp = formatNowTicketTimestamp();
  return tickets.map((t) => {
    if (t.id !== ticketId) return t;
    const entry: TicketActivityItem = {
      id: `act_${Date.now()}`,
      actorName: 'LA Residentia Helpdesk',
      actorRole: '(Resident Action)',
      timestamp,
      message: note,
      commentNote,
      type: 'status_change',
    };
    return {
      ...t,
      status: nextStatus,
      responsesCount: t.responsesCount + 1,
      activityLog: [...(t.activityLog ?? []), entry],
    };
  });
}

export const TICKET_LOCATIONS = [
  'Flat 1204 • Tower 2',
  'TOWER-10-G003',
  'TOWER-29-101',
  'TOWER-20-1101',
  'Tower 2 • 12th Floor Lobby',
  'Clubhouse Level 1',
  'Basement B1 Parking',
];

export const SAMPLE_TICKETS: MaintenanceTicket[] = [
  {
    id: 'LR-454165',
    title: 'Garbage collection pending in tower corridor',
    description:
      'It has been 3 days, and no housekeeping staff has come to collect the garbage kept near the service lobby despite morning alerts.',
    category: 'housekeeping',
    categoryLabel: 'Housekeeping',
    scope: 'personal',
    unitOrArea: 'TOWER-10-G003',
    status: 'in_progress',
    priority: 'standard',
    slaHoursLeft: 1.5,
    slaTimeStr: '1h 30m SLA remaining',
    assigneeName: 'Anil',
    technician: {
      name: 'Anil Kumar',
      role: 'Housekeeping Supervisor',
      phone: '9845123940',
      rating: 4.8,
      avatar: 'AK',
      etaMinutes: 14,
    },
    createdAt: "08:04 PM | 23 Nov'26",
    createdBy: { name: 'Vinay', unit: 'TOWER-10-G003', isMe: true },
    responsesCount: 2,
    hasVoiceNote: true,
    activityLog: [
      {
        id: 'act_4165_1',
        actorName: 'LA Residentia Helpdesk',
        actorRole: '(Helpdesk Manager)',
        timestamp: "08:15 PM | 23 Nov'26",
        message: "Ticket's State has been changed from Open to In Progress",
        type: 'status_change',
      },
      {
        id: 'act_4165_2',
        actorName: 'LA Residentia Helpdesk',
        actorRole: '(Helpdesk Manager)',
        timestamp: "08:18 PM | 23 Nov'26",
        message: "Ticket's Assignee has been set to Anil",
        type: 'assignment',
      },
    ],
  },
  {
    id: 'LR-453959',
    title: 'Water leakage in bathroom',
    description: 'Water leakage in bathroom near flush inlet valve and washbasin angle cock.',
    category: 'plumbing',
    categoryLabel: 'Plumbing',
    scope: 'personal',
    unitOrArea: 'TOWER-10-G003',
    status: 'resolved',
    priority: 'standard',
    assigneeName: 'NA',
    createdAt: "10:44 AM | 15 Nov'26",
    createdBy: { name: 'Akhilesh Kumar', unit: 'TOWER-10-G003', isMe: true },
    responsesCount: 2,
    activityLog: [
      {
        id: 'act_3959_1',
        actorName: 'LA Residentia Helpdesk',
        actorRole: '(Helpdesk Manager)',
        timestamp: "05:10 PM | 15 Nov'26",
        message: "Ticket's State has been changed from Open to In Progress",
        type: 'status_change',
      },
      {
        id: 'act_3959_2',
        actorName: 'LA Residentia Helpdesk',
        actorRole: '(Helpdesk Manager)',
        timestamp: "01:29 PM | 30 Nov'26",
        message: "Ticket's State has been changed from In Progress to Resolved",
        commentNote: 'HOPE THIS COMPLAINTS IS RESOLVED IF NOT KINDLY REOPEN THIS COMPLAINTS',
        type: 'status_change',
      },
    ],
  },
  {
    id: 'LR-453337',
    title: 'Electric plug not working',
    description: 'Electric plug not working in utility area after voltage fluctuation.',
    category: 'electrical',
    categoryLabel: 'Electricity',
    scope: 'personal',
    unitOrArea: 'TOWER-10-G003',
    status: 'auto_closed',
    priority: 'standard',
    assigneeName: 'NA',
    createdAt: "12:53 PM | 26 Oct'26",
    createdBy: { name: 'Akhilesh Kumar', unit: 'TOWER-10-G003', isMe: true },
    responsesCount: 5,
    activityLog: [
      {
        id: 'act_3337_1',
        actorName: 'LA Residentia Helpdesk',
        actorRole: '(Helpdesk Manager)',
        timestamp: "01:01 PM | 26 Oct'26",
        message: "Ticket's State has been changed from Open to In Progress",
        type: 'status_change',
      },
      {
        id: 'act_3337_2',
        actorName: 'Akhilesh Kumar',
        actorRole: '(TOWER-10-G003)',
        timestamp: "07:48 AM | 6 Nov'26",
        message: 'Hi please send electrician',
        type: 'comment',
      },
      {
        id: 'act_3337_3',
        actorName: 'Akhilesh Kumar',
        actorRole: '(TOWER-10-G003)',
        timestamp: "05:20 PM | 10 Nov'26",
        message: 'Hi pls send electrician',
        type: 'comment',
      },
      {
        id: 'act_3337_4',
        actorName: 'LA Residentia Helpdesk',
        actorRole: '(Helpdesk Manager)',
        timestamp: "03:07 PM | 16 Nov'26",
        message: "Ticket's State has been changed from In Progress to Resolved",
        commentNote: 'Resolved',
        type: 'status_change',
      },
      {
        id: 'act_3337_5',
        actorName: 'System Audit',
        actorRole: '(Auto Workflow)',
        timestamp: "12:01 PM | 20 Nov'26",
        message: "Ticket's State has been changed from Resolved to Auto Closed",
        type: 'status_change',
      },
    ],
  },
  {
    id: 'LR-454274',
    title: 'Need urgently — corridor power surge',
    description: 'Need urgently — Tower 29 corridor MCB tripping repeatedly on first floor.',
    category: 'electrical',
    categoryLabel: 'Electricity',
    scope: 'common',
    unitOrArea: 'TOWER-29-101',
    status: 'resolved',
    priority: 'emergency',
    assigneeName: 'Dheeraj Kumar',
    technician: {
      name: 'Dheeraj Kumar',
      role: 'Senior Electrician',
      phone: '9820194821',
      rating: 4.9,
      avatar: 'DK',
      etaMinutes: 10,
    },
    createdAt: "11:04 AM | 28 Nov'26",
    createdBy: { name: 'Vanshika Tyagi', unit: 'TOWER-29-101', isMe: false },
    responsesCount: 3,
    activityLog: [
      {
        id: 'act_4274_1',
        actorName: 'LA Residentia Helpdesk',
        actorRole: '(Helpdesk Manager)',
        timestamp: "11:46 AM | 28 Nov'26",
        message: "Ticket's State has been changed from Open to In Progress",
        type: 'status_change',
      },
      {
        id: 'act_4274_2',
        actorName: 'LA Residentia Helpdesk',
        actorRole: '(Helpdesk Manager)',
        timestamp: "11:47 AM | 28 Nov'26",
        message: "Ticket's Assignee has been set to Dheeraj Kumar",
        type: 'assignment',
      },
      {
        id: 'act_4274_3',
        actorName: 'LA Residentia Helpdesk',
        actorRole: '(Helpdesk Manager)',
        timestamp: "05:21 PM | 1 Dec'26",
        message: "Ticket's State has been changed from In Progress to Resolved",
        commentNote: 'Hope the issue has been resolved if not resolved kindly re-open the complaint',
        type: 'status_change',
      },
    ],
  },
  {
    id: 'LR-454347',
    title: 'Plumbing line check in Tower 20',
    description: 'Plumbing riser valve dripping in Tower 20 common shaft.',
    category: 'plumbing',
    categoryLabel: 'Plumbing',
    scope: 'common',
    unitOrArea: 'TOWER-20-1101',
    status: 'open',
    priority: 'standard',
    slaHoursLeft: 23.5,
    slaTimeStr: '23h 30m SLA remaining',
    assigneeName: 'NA',
    createdAt: "12:34 PM | 1 Dec'26",
    createdBy: { name: 'Kunal Srivastava', unit: 'TOWER-20-1101', isMe: false },
    responsesCount: 0,
    activityLog: [],
  },
  {
    id: 'LR-454095',
    title: 'Water tank is overflowing. kindly Switch off the Motor',
    description: 'Water tank is overflowing. Kindly switch off the motor immediately to avoid terrace slippage.',
    category: 'plumbing',
    categoryLabel: 'Plumbing',
    scope: 'common',
    unitOrArea: 'TOWER-22',
    status: 'resolved',
    priority: 'emergency',
    assigneeName: 'Ratan Lal',
    createdAt: "02:08 PM | 21 Nov'26",
    createdBy: { name: 'Shyam Saxena', unit: 'TOWER-22', isMe: false },
    responsesCount: 2,
    activityLog: [
      {
        id: 'act_4095_1',
        actorName: 'LA Residentia Helpdesk',
        actorRole: '(Helpdesk Manager)',
        timestamp: "02:14 PM | 21 Nov'26",
        message: "Ticket's State has been changed from Open to In Progress",
        type: 'status_change',
      },
      {
        id: 'act_4095_2',
        actorName: 'LA Residentia Helpdesk',
        actorRole: '(Helpdesk Manager)',
        timestamp: "02:35 PM | 21 Nov'26",
        message: "Ticket's State has been changed from In Progress to Resolved",
        commentNote: 'Motor float valve replaced and tank overflow stopped.',
        type: 'status_change',
      },
    ],
  },
  {
    id: 'TKT-4921',
    title: 'Master Bathroom Geyser Not Heating',
    description: 'Master bathroom storage geyser pilot light turns on but water stays cold after 15 mins.',
    category: 'electrical',
    categoryLabel: 'Electricity',
    scope: 'personal',
    unitOrArea: 'Flat 1204 • Tower 2',
    status: 'in_progress',
    priority: 'standard',
    slaHoursLeft: 1.5,
    slaTimeStr: '1h 30m SLA remaining',
    assigneeName: 'Kishore Verma',
    technician: {
      name: 'Kishore Verma',
      role: 'Certified Electrician',
      phone: '9845123940',
      rating: 4.9,
      avatar: 'KV',
      etaMinutes: 12,
    },
    createdAt: "09:30 AM | 1 Dec'26",
    createdBy: { name: 'Suriya K', unit: 'Flat 1204 • Tower 2', isMe: true },
    responsesCount: 2,
    hasVoiceNote: true,
    activityLog: [
      {
        id: 'act_4921_1',
        actorName: 'LA Residentia Helpdesk',
        actorRole: '(Helpdesk Manager)',
        timestamp: "09:42 AM | 1 Dec'26",
        message: "Ticket's State has been changed from Open to In Progress",
        type: 'status_change',
      },
      {
        id: 'act_4921_2',
        actorName: 'LA Residentia Helpdesk',
        actorRole: '(Helpdesk Manager)',
        timestamp: "09:45 AM | 1 Dec'26",
        message: "Ticket's Assignee has been set to Kishore Verma",
        type: 'assignment',
      },
    ],
  },
];
