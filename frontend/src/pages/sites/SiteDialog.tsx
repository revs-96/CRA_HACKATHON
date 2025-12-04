import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { sitesApi } from '@/db/api';
import type { Site } from '@/types/types';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

interface SiteDialogProps {
  open: boolean;
  onClose: (refresh?: boolean) => void;
  site: Site | null;
}

export function SiteDialog({ open, onClose, site }: SiteDialogProps) {
  const { toast } = useToast();
  const form = useForm({
    defaultValues: {
      site_number: '',
      site_name: '',
      principal_investigator: '',
      address: '',
      city: '',
      state: '',
      country: '',
      phone: '',
      email: '',
      status: 'active' as 'active' | 'inactive' | 'pending',
      enrollment_target: 0,
      current_enrollment: 0,
    },
  });

  useEffect(() => {
    if (site) {
      form.reset({
        site_number: site.site_number,
        site_name: site.site_name,
        principal_investigator: site.principal_investigator || '',
        address: site.address || '',
        city: site.city || '',
        state: site.state || '',
        country: site.country || '',
        phone: site.phone || '',
        email: site.email || '',
        status: site.status,
        enrollment_target: site.enrollment_target,
        current_enrollment: site.current_enrollment,
      });
    } else {
      form.reset({
        site_number: '',
        site_name: '',
        principal_investigator: '',
        address: '',
        city: '',
        state: '',
        country: '',
        phone: '',
        email: '',
        status: 'active',
        enrollment_target: 0,
        current_enrollment: 0,
      });
    }
  }, [site, form]);

  const onSubmit = async (data: {
    site_number: string;
    site_name: string;
    principal_investigator: string;
    address: string;
    city: string;
    state: string;
    country: string;
    phone: string;
    email: string;
    status: 'active' | 'inactive' | 'pending';
    enrollment_target: number;
    current_enrollment: number;
  }) => {
    try {
      if (site) {
        await sitesApi.update(site.id, data);
        toast({
          title: 'Success',
          description: 'Site updated successfully',
        });
      } else {
        await sitesApi.create(data);
        toast({
          title: 'Success',
          description: 'Site created successfully',
        });
      }
      onClose(true);
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to save site',
        variant: 'destructive',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{site ? 'Edit Site' : 'Add New Site'}</DialogTitle>
          <DialogDescription>
            {site ? 'Update site information' : 'Enter details for the new clinical trial site'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="site_number"
                rules={{ required: 'Site number is required' }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Site Number *</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g., SITE-001" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="site_name"
              rules={{ required: 'Site name is required' }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Site Name *</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Enter site name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="principal_investigator"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Principal Investigator</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Enter PI name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Address</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Enter address" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="City" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="state"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>State</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="State" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Country</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Country" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Phone number" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input {...field} type="email" placeholder="Email address" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="enrollment_target"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Enrollment Target</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="number"
                        min="0"
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="current_enrollment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Enrollment</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="number"
                        min="0"
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => onClose()}>
                Cancel
              </Button>
              <Button type="submit">{site ? 'Update' : 'Create'} Site</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
