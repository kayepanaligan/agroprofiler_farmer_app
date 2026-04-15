import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Text } from '@/components/ui/text';

type StatusType =
  | 'eligible'
  | 'pending'
  | 'distributed'
  | 'completed'
  | 'submitted'
  | 'verified'
  | 'resolved'
  | 'active'
  | 'inactive'
  | 'growing'
  | 'harvested'
  | string;

interface StatusBadgeProps {
  status: StatusType;
}

type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'outline';

function getVariantAndLabel(s: string): { variant: BadgeVariant; label: string } {
  const lower = s.toLowerCase();

  if (lower === 'eligible')
    return { variant: 'secondary', label: 'Eligible' };

  if (['pending', 'submitted'].includes(lower))
    return { variant: 'outline', label: s.charAt(0).toUpperCase() + s.slice(1) };

  if (['distributed', 'verified', 'active', 'growing'].includes(lower))
    return { variant: 'secondary', label: s.charAt(0).toUpperCase() + s.slice(1) };

  if (['completed', 'resolved', 'harvested'].includes(lower))
    return { variant: 'default', label: s.charAt(0).toUpperCase() + s.slice(1) };

  if (lower.includes('harvest'))
    return { variant: 'default', label: s };

  if (['inactive'].includes(lower))
    return { variant: 'destructive', label: s.charAt(0).toUpperCase() + s.slice(1) };

  // Fallback for crop stages
  return { variant: 'secondary', label: s };
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const { variant, label } = getVariantAndLabel(status);
  return (
    <Badge variant={variant}>
      <Text>{label}</Text>
    </Badge>
  );
}
