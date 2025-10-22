import { v4 as uuidv4 } from 'uuid';
import type { Client, CreateClientPayload, UpdateClientPayload, ActivityLogEntry, ClientStatus } from '@/types';
import { StorageService } from '@/lib/storage';

export class ClientsService {
  private static generateId(): string {
    return uuidv4();
  }

  private static getCurrentTimestamp(): string {
    return new Date().toISOString();
  }

  private static addActivityLog(entry: Omit<ActivityLogEntry, 'id'>): void {
    const activityLog = StorageService.getActivityLog();
    const newEntry: ActivityLogEntry = {
      ...entry,
      id: this.generateId()
    };
    activityLog.unshift(newEntry); // Add to beginning for recent first
    // Keep only last 100 entries
    if (activityLog.length > 100) {
      activityLog.splice(100);
    }
    StorageService.setActivityLog(activityLog);
  }

  static getAll(): Client[] {
    return StorageService.getClients();
  }

  static getById(id: string): Client | undefined {
    const clients = this.getAll();
    return clients.find(client => client.id === id);
  }

  static create(payload: CreateClientPayload): Client {
    const now = this.getCurrentTimestamp();
    const newClient: Client = {
      ...payload,
      id: this.generateId(),
      createdAt: now,
      updatedAt: now,
      statusUpdatedAt: now
    };

    const clients = this.getAll();
    clients.push(newClient);
    StorageService.setClients(clients);

    // Add activity log
    this.addActivityLog({
      type: 'create',
      timestamp: now,
      meta: {
        clientId: newClient.id,
        clientName: newClient.name
      }
    });

    return newClient;
  }

  static update(id: string, patch: UpdateClientPayload): Client {
    const clients = this.getAll();
    const clientIndex = clients.findIndex(client => client.id === id);
    
    if (clientIndex === -1) {
      throw new Error(`Client with id ${id} not found`);
    }

    const oldClient = { ...clients[clientIndex] };
    const now = this.getCurrentTimestamp();
    
    // Check if status changed
    const statusChanged = patch.status && patch.status !== oldClient.status;
    
    const updatedClient: Client = {
      ...oldClient,
      ...patch,
      updatedAt: now,
      statusUpdatedAt: statusChanged ? now : oldClient.statusUpdatedAt
    };

    clients[clientIndex] = updatedClient;
    StorageService.setClients(clients);

    // Add activity log
    this.addActivityLog({
      type: statusChanged ? 'status' : 'update',
      timestamp: now,
      meta: {
        clientId: id,
        clientName: updatedClient.name,
        oldStatus: statusChanged ? oldClient.status : undefined,
        newStatus: statusChanged ? patch.status : undefined,
        changes: patch
      }
    });

    return updatedClient;
  }

  static remove(id: string): void {
    const clients = this.getAll();
    const clientIndex = clients.findIndex(client => client.id === id);
    
    if (clientIndex === -1) {
      throw new Error(`Client with id ${id} not found`);
    }

    const client = clients[clientIndex];
    clients.splice(clientIndex, 1);
    StorageService.setClients(clients);

    // Add activity log
    this.addActivityLog({
      type: 'delete',
      timestamp: this.getCurrentTimestamp(),
      meta: {
        clientId: id,
        clientName: client.name
      }
    });
  }

  static updateStatus(id: string, newStatus: ClientStatus): Client {
    return this.update(id, { status: newStatus });
  }

  static getActivityLog(): ActivityLogEntry[] {
    return StorageService.getActivityLog();
  }

  static getRecentActivity(limit: number = 10): ActivityLogEntry[] {
    const activityLog = this.getActivityLog();
    return activityLog.slice(0, limit);
  }

  static exportJSON(): string {
    return StorageService.exportData();
  }

  static importJSON(json: string, merge: boolean = false): void {
    StorageService.importData(json, merge);
  }

  static getStaleClients(daysThreshold: number = 7): Client[] {
    const clients = this.getAll();
    const thresholdDate = new Date();
    thresholdDate.setDate(thresholdDate.getDate() - daysThreshold);
    
    return clients.filter(client => {
      const statusUpdatedDate = new Date(client.statusUpdatedAt);
      return statusUpdatedDate < thresholdDate;
    });
  }

  static getClientsByStatus(status: ClientStatus): Client[] {
    return this.getAll().filter(client => client.status === status);
  }

  static getActivePipelineClients(): Client[] {
    const activeStatuses: ClientStatus[] = ['Lead', 'Contacted', 'Proposal Sent', 'In Progress'];
    return this.getAll().filter(client => activeStatuses.includes(client.status));
  }

  static getNewClientsThisWeek(): Client[] {
    const clients = this.getAll();
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    return clients.filter(client => {
      const createdAt = new Date(client.createdAt);
      return createdAt >= oneWeekAgo;
    });
  }

  static searchClients(query: string): Client[] {
    const clients = this.getAll();
    const lowercaseQuery = query.toLowerCase();
    
    return clients.filter(client => {
      const searchableFields = [
        client.name,
        client.email,
        client.phone,
        client.business,
        client.github,
        client.notes,
        ...(client.links || [])
      ].filter(Boolean);
      
      return searchableFields.some(field => 
        field && field.toLowerCase().includes(lowercaseQuery)
      );
    });
  }
}
