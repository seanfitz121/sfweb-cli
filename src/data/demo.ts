import type { Client } from '@/types';

export const DEMO_CLIENTS: Client[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@techstartup.com',
    phone: '+1 (555) 123-4567',
    business: 'TechStartup Inc.',
    links: ['https://techstartup.com', 'https://drive.google.com/drive/startup-docs'],
    github: 'https://github.com/techstartup/webapp',
    status: 'In Progress',
    notes: 'Building a SaaS platform for small businesses. Very responsive client.',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-20T14:22:00Z',
    statusUpdatedAt: '2024-01-20T14:22:00Z'
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael@ecommerce.com',
    phone: '+1 (555) 234-5678',
    business: 'E-Commerce Solutions',
    links: ['https://ecommerce-solutions.com', 'https://figma.com/design/ecommerce'],
    github: 'https://github.com/ecommerce-solutions/store',
    status: 'Proposal Sent',
    notes: 'Looking for a complete e-commerce platform redesign. Budget: $50k',
    createdAt: '2024-01-10T09:15:00Z',
    updatedAt: '2024-01-18T16:45:00Z',
    statusUpdatedAt: '2024-01-18T16:45:00Z'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    email: 'emily@nonprofit.org',
    phone: '+1 (555) 345-6789',
    business: 'Green Earth Foundation',
    links: ['https://greenearth.org'],
    status: 'Contacted',
    notes: 'Non-profit organization needing a donation platform. Very mission-driven.',
    createdAt: '2024-01-12T11:20:00Z',
    updatedAt: '2024-01-19T13:30:00Z',
    statusUpdatedAt: '2024-01-19T13:30:00Z'
  },
  {
    id: '4',
    name: 'David Kim',
    email: 'david@restaurant.com',
    phone: '+1 (555) 456-7890',
    business: 'Kim\'s Kitchen',
    links: ['https://kimskitchen.com', 'https://drive.google.com/drive/menu-designs'],
    status: 'Lead',
    notes: 'Local restaurant wanting online ordering system. Small budget but great potential.',
    createdAt: '2024-01-08T14:45:00Z',
    updatedAt: '2024-01-08T14:45:00Z',
    statusUpdatedAt: '2024-01-08T14:45:00Z'
  },
  {
    id: '5',
    name: 'Lisa Thompson',
    email: 'lisa@consulting.com',
    phone: '+1 (555) 567-8901',
    business: 'Thompson Consulting',
    links: ['https://thompsonconsulting.com'],
    github: 'https://github.com/thompson-consulting/client-portal',
    status: 'Completed',
    notes: 'Successfully delivered client portal. Great communication throughout project.',
    createdAt: '2023-12-20T08:30:00Z',
    updatedAt: '2024-01-05T10:15:00Z',
    statusUpdatedAt: '2024-01-05T10:15:00Z'
  },
  {
    id: '6',
    name: 'Robert Wilson',
    email: 'robert@manufacturing.com',
    phone: '+1 (555) 678-9012',
    business: 'Wilson Manufacturing',
    links: ['https://wilsonmanufacturing.com'],
    status: 'On Hold',
    notes: 'Project paused due to budget constraints. Will resume in Q2.',
    createdAt: '2024-01-05T12:00:00Z',
    updatedAt: '2024-01-15T09:30:00Z',
    statusUpdatedAt: '2024-01-15T09:30:00Z'
  },
  {
    id: '7',
    name: 'Jennifer Lee',
    email: 'jennifer@fitness.com',
    phone: '+1 (555) 789-0123',
    business: 'FitLife Studio',
    links: ['https://fitlifestudio.com', 'https://drive.google.com/drive/fitness-app'],
    github: 'https://github.com/fitlife-studio/mobile-app',
    status: 'In Progress',
    notes: 'Developing fitness tracking mobile app. Very detailed requirements.',
    createdAt: '2024-01-03T15:20:00Z',
    updatedAt: '2024-01-21T11:45:00Z',
    statusUpdatedAt: '2024-01-21T11:45:00Z'
  },
  {
    id: '8',
    name: 'Alex Martinez',
    email: 'alex@realestate.com',
    phone: '+1 (555) 890-1234',
    business: 'Martinez Real Estate',
    links: ['https://martinezrealestate.com'],
    status: 'Lost',
    notes: 'Client chose a different developer. Pricing was too high for their budget.',
    createdAt: '2023-12-28T16:10:00Z',
    updatedAt: '2024-01-10T14:20:00Z',
    statusUpdatedAt: '2024-01-10T14:20:00Z'
  }
];

export function seedDemoData() {
  const existingClients = JSON.parse(localStorage.getItem('sfweb-client-tracker') || '{}');
  
  if (!existingClients.clients || existingClients.clients.length === 0) {
    const demoData = {
      clients: DEMO_CLIENTS,
      activityLog: [
        {
          id: 'activity-1',
          type: 'create',
          timestamp: '2024-01-15T10:30:00Z',
          meta: {
            clientId: '1',
            clientName: 'Sarah Johnson'
          }
        },
        {
          id: 'activity-2',
          type: 'status',
          timestamp: '2024-01-20T14:22:00Z',
          meta: {
            clientId: '1',
            clientName: 'Sarah Johnson',
            oldStatus: 'Proposal Sent',
            newStatus: 'In Progress'
          }
        },
        {
          id: 'activity-3',
          type: 'create',
          timestamp: '2024-01-10T09:15:00Z',
          meta: {
            clientId: '2',
            clientName: 'Michael Chen'
          }
        }
      ],
      settings: {
        theme: 'light'
      }
    };
    
    localStorage.setItem('sfweb-client-tracker', JSON.stringify(demoData));
  }
}
