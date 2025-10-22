export type ClientStatus = 
  | "Lead" 
  | "Contacted" 
  | "Proposal Sent" 
  | "In Progress" 
  | "On Hold" 
  | "Completed" 
  | "Lost";

export type Client = {
  id: string;            // uuid
  name: string;
  email?: string;
  phone?: string;
  business?: string;
  links?: string[];      // website(s), drive, figma, etc.
  github?: string;       // repo with client/demo files
  status: ClientStatus;
  notes?: string;
  createdAt: string;     // ISO
  updatedAt: string;     // ISO (any edit)
  statusUpdatedAt: string; // ISO (when status last changed)
};

export type ActivityLogEntry = {
  id: string;
  type: "create" | "update" | "status" | "delete";
  timestamp: string;
  meta: {
    clientId: string;
    clientName: string;
    oldStatus?: ClientStatus;
    newStatus?: ClientStatus;
    changes?: Partial<Client>;
  };
};

export type CreateClientPayload = Omit<Client, "id" | "createdAt" | "updatedAt" | "statusUpdatedAt">;

export type UpdateClientPayload = Partial<Client>;


