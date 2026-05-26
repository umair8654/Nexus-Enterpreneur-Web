import React from 'react';
import { Badge } from '../ui/Badge';
import { DocumentChamberStatus } from '../../types/documentsChamber';

const statusConfig: Record<
  DocumentChamberStatus,
  { label: string; variant: 'gray' | 'warning' | 'success' }
> = {
  draft: { label: 'Draft', variant: 'gray' },
  in_review: { label: 'In Review', variant: 'warning' },
  signed: { label: 'Signed', variant: 'success' },
};

interface DocumentStatusBadgeProps {
  status: DocumentChamberStatus;
}

export const DocumentStatusBadge: React.FC<DocumentStatusBadgeProps> = ({ status }) => {
  const { label, variant } = statusConfig[status];
  return (
    <Badge variant={variant} size="sm">
      {label}
    </Badge>
  );
};
