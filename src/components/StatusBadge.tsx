import { Badge } from '@/components/ui/badge';
import type { ClientStatus } from '@/types';

interface StatusBadgeProps {
  status: ClientStatus;
  className?: string;
}

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  const getStatusColor = (status: ClientStatus) => {
    const colors = {
      'Lead': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'Contacted': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'Proposal Sent': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'In Progress': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'On Hold': 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
      'Completed': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200',
      'Lost': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    };
    return colors[status];
  };

  return (
    <Badge className={`${getStatusColor(status)} ${className || ''}`}>
      {status}
    </Badge>
  );
}
