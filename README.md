# SFWeb Client Tracker

A modern, responsive client management application built with React, TypeScript, and shadcn/ui. Track your client pipeline, manage statuses, and stay on top of stale clients with this comprehensive client tracker.

## Features

### 🎯 Core Functionality
- **Client CRUD Operations**: Create, read, update, and delete clients
- **Status Management**: Track client progress through customizable statuses
- **Search & Filtering**: Find clients quickly with advanced search and filtering
- **Sorting**: Sort clients by name, business, status, or last status change
- **Activity Logging**: Automatic tracking of all client changes

### 📊 Dashboard
- **Overview Cards**: Total clients, active pipeline, stale clients, and new clients this week
- **Stale Client Alerts**: Automatic detection of clients with no status changes in 7+ days
- **Recent Activity**: Timeline of recent client changes and updates
- **Quick Actions**: Fast access to common tasks

### 🔧 Advanced Features
- **Export/Import**: Export data to JSON or import from existing files
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Local Storage**: All data persists locally in your browser
- **Nudge Templates**: Quick email and message templates for stale clients

### 🎨 UI/UX
- **Modern Design**: Clean, professional interface using shadcn/ui components
- **Accessibility**: Proper ARIA labels, keyboard navigation, and focus states
- **Toast Notifications**: User feedback for all actions
- **Confirmation Dialogs**: Safe deletion with confirmation prompts

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v3
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Storage**: localStorage (easily swappable for backend)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sfweb-client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

### Adding Clients
1. Click "Add Client" on the Clients page or Dashboard
2. Fill in the required fields (Name and Status)
3. Add optional information like email, phone, business, links, GitHub repo, and notes
4. Click "Create Client"

### Managing Client Status
- **Quick Status Change**: Click the status badge in the table to change status
- **Status Options**: Lead, Contacted, Proposal Sent, In Progress, On Hold, Completed, Lost
- **Automatic Tracking**: Status changes are automatically logged with timestamps

### Searching and Filtering
- **Search**: Use the search bar to find clients by name, business, email, phone, or notes
- **Filter by Status**: Use the status dropdown to filter clients by specific statuses
- **Sort**: Sort by name, business, status, or last status change (ascending/descending)

### Dashboard Overview
- **Stats Cards**: View key metrics at a glance
- **Stale Clients**: See clients that haven't been updated in 7+ days
- **Recent Activity**: Track all recent changes and updates

### Export/Import Data
- **Export**: Click "Export" to download all client data as JSON
- **Import**: Click "Import" to upload and merge JSON data
- **Backup**: Use export/import to backup and restore your data

## Data Model

### Client Object
```typescript
type Client = {
  id: string;                    // UUID
  name: string;                  // Required
  email?: string;                // Optional
  phone?: string;                // Optional
  business?: string;             // Optional
  links?: string[];             // Array of URLs
  github?: string;              // GitHub repository URL
  status: ClientStatus;         // Required
  notes?: string;               // Optional
  createdAt: string;            // ISO timestamp
  updatedAt: string;            // ISO timestamp
  statusUpdatedAt: string;      // ISO timestamp
};
```

### Client Status Options
- **Lead**: Initial contact, potential client
- **Contacted**: First communication established
- **Proposal Sent**: Proposal or quote delivered
- **In Progress**: Active project work
- **On Hold**: Project paused temporarily
- **Completed**: Project finished successfully
- **Lost**: Client chose another provider or project cancelled

## LocalStorage Structure

The application stores data in localStorage under the key `sfweb-client-tracker`:

```json
{
  "clients": [...],
  "activityLog": [...],
  "settings": {
    "theme": "light" | "dark"
  }
}
```

## Switching to a Backend

The application is designed to easily swap the localStorage service for a backend API. To switch:

1. **Create API Service**: Replace `src/services/clients.ts` with API calls
2. **Update Storage Service**: Modify `src/lib/storage.ts` to use API endpoints
3. **Add Authentication**: Implement user authentication as needed
4. **Environment Variables**: Add API URLs and keys

### Example API Integration
```typescript
// Replace localStorage calls with API calls
export class ClientsService {
  static async getAll(): Promise<Client[]> {
    const response = await fetch('/api/clients');
    return response.json();
  }
  
  static async create(payload: CreateClientPayload): Promise<Client> {
    const response = await fetch('/api/clients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return response.json();
  }
}
```

## Demo Data

The application comes with 8 sample clients to demonstrate functionality:
- Various statuses and business types
- Different contact information and links
- Realistic project scenarios
- Activity log entries

## Development

### Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── Layout.tsx       # Main layout component
│   ├── ClientFormDialog.tsx
│   ├── ClientsTable.tsx
│   └── ...
├── pages/               # Page components
│   ├── Dashboard.tsx
│   └── Clients.tsx
├── services/            # Business logic
│   └── clients.ts       # Client CRUD operations
├── lib/                 # Utilities
│   ├── storage.ts      # localStorage wrapper
│   └── utils.ts        # Helper functions
├── types/               # TypeScript definitions
│   └── index.ts
└── data/                # Demo data
    └── demo.ts
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or issues, please open a GitHub issue or contact the development team.

---

**SFWeb Client Tracker** - Keep your client pipeline organized and never miss a follow-up again! 🚀