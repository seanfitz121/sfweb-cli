import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import type { ClientStatus } from '@/types';
import StatusBadge from './StatusBadge';

const STATUS_OPTIONS: ClientStatus[] = [
  'Lead',
  'Contacted', 
  'Proposal Sent',
  'In Progress',
  'On Hold',
  'Completed',
  'Lost'
];

interface StatusMenuProps {
  currentStatus: ClientStatus;
  onStatusChange: (newStatus: ClientStatus) => void;
  disabled?: boolean;
}

export default function StatusMenu({ currentStatus, onStatusChange, disabled }: StatusMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          className="h-auto p-0 hover:bg-transparent"
          disabled={disabled}
        >
          <StatusBadge status={currentStatus} />
          <ChevronDown className="ml-1 h-3 w-3" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {STATUS_OPTIONS.map((status) => (
          <DropdownMenuItem
            key={status}
            onClick={() => onStatusChange(status)}
            className={status === currentStatus ? 'bg-accent' : ''}
          >
            <StatusBadge status={status} />
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
