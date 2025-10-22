import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import type { Client, ClientStatus, CreateClientPayload } from '@/types';
import { ClientsService } from '@/services/clients';
import { useToast } from '@/hooks/use-toast';

const STATUS_OPTIONS: ClientStatus[] = [
  'Lead',
  'Contacted', 
  'Proposal Sent',
  'In Progress',
  'On Hold',
  'Completed',
  'Lost'
];

interface ClientFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  client?: Client | null;
  onSave: () => void;
}

export default function ClientFormDialog({ open, onOpenChange, client, onSave }: ClientFormDialogProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState<CreateClientPayload>({
    name: '',
    email: '',
    phone: '',
    business: '',
    links: [],
    github: '',
    status: 'Lead',
    notes: ''
  });
  const [linksInput, setLinksInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (client) {
      setFormData({
        name: client.name,
        email: client.email || '',
        phone: client.phone || '',
        business: client.business || '',
        links: client.links || [],
        github: client.github || '',
        status: client.status,
        notes: client.notes || ''
      });
      setLinksInput((client.links || []).join(', '));
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        business: '',
        links: [],
        github: '',
        status: 'Lead',
        notes: ''
      });
      setLinksInput('');
    }
    setErrors({});
  }, [client, open]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (formData.github && !/^https?:\/\/.+/.test(formData.github)) {
      newErrors.github = 'GitHub URL must start with http:// or https://';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const parseLinks = (input: string): string[] => {
    return input
      .split(',')
      .map(link => link.trim())
      .filter(link => link.length > 0)
      .map(link => {
        // Add protocol if missing
        if (!link.startsWith('http://') && !link.startsWith('https://')) {
          return `https://${link}`;
        }
        return link;
      });
  };

  const validateLinks = (links: string[]): boolean => {
    const urlPattern = /^https?:\/\/.+/;
    return links.every(link => urlPattern.test(link));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const links = parseLinks(linksInput);
    if (links.length > 0 && !validateLinks(links)) {
      setErrors({ links: 'All links must be valid URLs' });
      return;
    }

    try {
      const payload = {
        ...formData,
        links: links.length > 0 ? links : undefined
      };

      if (client) {
        ClientsService.update(client.id, payload);
        toast({
          title: "Client updated",
          description: `${client.name} has been updated successfully.`,
        });
      } else {
        ClientsService.create(payload);
        toast({
          title: "Client created",
          description: `${payload.name} has been added to your pipeline.`,
        });
      }

      onSave();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save client. Please try again.",
        variant: "destructive",
      });
    }
  };

  const removeLink = (index: number) => {
    const links = parseLinks(linksInput);
    links.splice(index, 1);
    setLinksInput(links.join(', '));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {client ? 'Edit Client' : 'Add New Client'}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Client name"
              className={errors.name ? 'border-destructive' : ''}
            />
            {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="client@example.com"
              className={errors.email ? 'border-destructive' : ''}
            />
            {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+1 (555) 123-4567"
            />
          </div>

          {/* Business */}
          <div className="space-y-2">
            <Label htmlFor="business">Business</Label>
            <Input
              id="business"
              value={formData.business}
              onChange={(e) => setFormData({ ...formData, business: e.target.value })}
              placeholder="Company name"
            />
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="status">Status *</Label>
            <Select value={formData.status} onValueChange={(value: ClientStatus) => setFormData({ ...formData, status: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {STATUS_OPTIONS.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Links */}
          <div className="space-y-2">
            <Label htmlFor="links">Links</Label>
            <Input
              id="links"
              value={linksInput}
              onChange={(e) => setLinksInput(e.target.value)}
              placeholder="website.com, drive.google.com, figma.com"
            />
            <p className="text-xs text-muted-foreground">
              Separate multiple links with commas
            </p>
            {errors.links && <p className="text-sm text-destructive">{errors.links}</p>}
            
            {/* Display parsed links */}
            {parseLinks(linksInput).length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {parseLinks(linksInput).map((link, index) => (
                  <Badge key={index} variant="secondary" className="flex items-center space-x-1">
                    <span className="text-xs">{link}</span>
                    <button
                      type="button"
                      onClick={() => removeLink(index)}
                      className="ml-1 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* GitHub */}
          <div className="space-y-2">
            <Label htmlFor="github">GitHub Repository</Label>
            <Input
              id="github"
              value={formData.github}
              onChange={(e) => setFormData({ ...formData, github: e.target.value })}
              placeholder="https://github.com/username/repo"
              className={errors.github ? 'border-destructive' : ''}
            />
            {errors.github && <p className="text-sm text-destructive">{errors.github}</p>}
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Additional notes about this client..."
              rows={3}
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {client ? 'Update Client' : 'Create Client'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
