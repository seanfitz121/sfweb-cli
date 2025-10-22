import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, Users, TrendingUp, Clock, Plus } from 'lucide-react';
import { ClientsService } from '@/services/clients';
import type { Client, ActivityLogEntry } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import ClientFormDialog from '@/components/ClientFormDialog';

export default function Dashboard() {
  const [staleClients, setStaleClients] = useState<Client[]>([]);
  const [recentActivity, setRecentActivity] = useState<ActivityLogEntry[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [stats, setStats] = useState({
    totalClients: 0,
    activePipeline: 0,
    staleClients: 0,
    newThisWeek: 0
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const allClients = ClientsService.getAll();
    const stale = ClientsService.getStaleClients();
    const activity = ClientsService.getRecentActivity(10);
    
    setStaleClients(stale);
    setRecentActivity(activity);
    
    setStats({
      totalClients: allClients.length,
      activePipeline: ClientsService.getActivePipelineClients().length,
      staleClients: stale.length,
      newThisWeek: ClientsService.getNewClientsThisWeek().length
    });
  };

  const handleQuickAdd = () => {
    setIsDialogOpen(true);
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
  };

  const handleDialogSave = () => {
    loadData(); // Refresh the data after adding a client
    handleDialogClose();
  };

  const getStatusColor = (status: string) => {
    const colors = {
      'Lead': 'bg-blue-100 text-blue-800',
      'Contacted': 'bg-yellow-100 text-yellow-800',
      'Proposal Sent': 'bg-purple-100 text-purple-800',
      'In Progress': 'bg-green-100 text-green-800',
      'On Hold': 'bg-gray-100 text-gray-800',
      'Completed': 'bg-emerald-100 text-emerald-800',
      'Lost': 'bg-red-100 text-red-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getDaysStale = (statusUpdatedAt: string) => {
    const days = Math.floor((Date.now() - new Date(statusUpdatedAt).getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your client pipeline</p>
        </div>
        <Button className="flex items-center space-x-2" onClick={handleQuickAdd}>
          <Plus className="h-4 w-4" />
          <span>Quick Add Client</span>
        </Button>
      </div>

      {/* Stale Clients Alert */}
      {staleClients.length > 0 && (
        <Alert className="border-destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            You have {staleClients.length} clients with no status change in over 7 days.
          </AlertDescription>
        </Alert>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalClients}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Pipeline</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activePipeline}</div>
            <p className="text-xs text-muted-foreground">
              Lead, Contacted, Proposal Sent, In Progress
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stale Clients</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.staleClients}</div>
            <p className="text-xs text-muted-foreground">
              No status change in 7+ days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New This Week</CardTitle>
            <Plus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.newThisWeek}</div>
            <p className="text-xs text-muted-foreground">
              Created in the last 7 days
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stale Clients */}
        <Card>
          <CardHeader>
            <CardTitle>Stale Clients</CardTitle>
          </CardHeader>
          <CardContent>
            {staleClients.length === 0 ? (
              <p className="text-muted-foreground text-sm">No stale clients found.</p>
            ) : (
              <div className="space-y-3">
                {staleClients.slice(0, 5).map((client) => (
                  <div key={client.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{client.name}</span>
                        <Badge className={getStatusColor(client.status)}>
                          {client.status}
                        </Badge>
                      </div>
                      {client.business && (
                        <p className="text-sm text-muted-foreground">{client.business}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-destructive">
                        {getDaysStale(client.statusUpdatedAt)}d
                      </div>
                      <Button variant="ghost" size="sm" className="text-xs">
                        Nudge
                      </Button>
                    </div>
                  </div>
                ))}
                {staleClients.length > 5 && (
                  <p className="text-sm text-muted-foreground text-center">
                    And {staleClients.length - 5} more...
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {recentActivity.length === 0 ? (
              <p className="text-muted-foreground text-sm">No recent activity.</p>
            ) : (
              <div className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="text-sm">
                        {activity.type === 'create' && (
                          <span>Created client <strong>{activity.meta.clientName}</strong></span>
                        )}
                        {activity.type === 'update' && (
                          <span>Updated client <strong>{activity.meta.clientName}</strong></span>
                        )}
                        {activity.type === 'status' && (
                          <span>
                            Changed status <strong>{activity.meta.oldStatus}</strong> → <strong>{activity.meta.newStatus}</strong> for <strong>{activity.meta.clientName}</strong>
                          </span>
                        )}
                        {activity.type === 'delete' && (
                          <span>Deleted client <strong>{activity.meta.clientName}</strong></span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Client Form Dialog */}
      <ClientFormDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        client={null}
        onSave={handleDialogSave}
      />
    </div>
  );
}
