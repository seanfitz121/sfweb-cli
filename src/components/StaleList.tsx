import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Mail, MessageSquare } from 'lucide-react';
import type { Client } from '@/types';
import StatusBadge from './StatusBadge';

interface StaleListProps {
  clients: Client[];
}

export default function StaleList({ clients }: StaleListProps) {
  const getDaysStale = (statusUpdatedAt: string) => {
    const days = Math.floor((Date.now() - new Date(statusUpdatedAt).getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  const handleNudge = (client: Client, type: 'email' | 'message') => {
    let content = '';
    
    if (type === 'email') {
      content = `Subject: Follow-up on ${client.business || 'your project'}\n\nHi ${client.name},\n\nI hope this email finds you well. I wanted to follow up on our previous conversation regarding ${client.business || 'your project'}. I'm checking in to see if you have any questions or if there's anything I can help you with at this time.\n\nPlease let me know if you'd like to schedule a call or if you need any additional information.\n\nBest regards`;
    } else {
      content = `Hi ${client.name}! 👋 Hope you're doing well. Just checking in about ${client.business || 'your project'}. Any questions or updates? Let me know if you'd like to chat! 😊`;
    }
    
    navigator.clipboard.writeText(content);
    // You could add a toast notification here
  };

  if (clients.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Stale Clients</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">No stale clients found.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Stale Clients</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {clients.slice(0, 5).map((client) => (
            <div key={client.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <span className="font-medium">{client.name}</span>
                  <StatusBadge status={client.status} />
                </div>
                {client.business && (
                  <p className="text-sm text-muted-foreground">{client.business}</p>
                )}
              </div>
              <div className="flex items-center space-x-2">
                <div className="text-right">
                  <div className="text-sm font-medium text-destructive">
                    {getDaysStale(client.statusUpdatedAt)}d
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="text-xs">
                        Nudge
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => handleNudge(client, 'email')}>
                        <Mail className="mr-2 h-4 w-4" />
                        Email Template
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleNudge(client, 'message')}>
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Message Template
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </div>
          ))}
          {clients.length > 5 && (
            <p className="text-sm text-muted-foreground text-center">
              And {clients.length - 5} more...
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
