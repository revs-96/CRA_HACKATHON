import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, MapPin, Phone, Mail } from 'lucide-react';
import { sitesApi } from '@/db/api';
import type { Site } from '@/types/types';
import { SiteDialog } from './SiteDialog';
import { Skeleton } from '@/components/ui/skeleton';

export default function Sites() {
  const [sites, setSites] = useState<Site[]>([]);
  const [filteredSites, setFilteredSites] = useState<Site[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedSite, setSelectedSite] = useState<Site | null>(null);

  const fetchSites = async () => {
    try {
      const data = await sitesApi.getAll();
      setSites(data);
      setFilteredSites(data);
    } catch (error) {
      console.error('Error fetching sites:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSites();
  }, []);

  useEffect(() => {
    const filtered = sites.filter(
      (site) =>
        site.site_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        site.site_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        site.city?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredSites(filtered);
  }, [searchTerm, sites]);

  const handleAddSite = () => {
    setSelectedSite(null);
    setDialogOpen(true);
  };

  const handleEditSite = (site: Site) => {
    setSelectedSite(site);
    setDialogOpen(true);
  };

  const handleDialogClose = (refresh?: boolean) => {
    setDialogOpen(false);
    setSelectedSite(null);
    if (refresh) {
      fetchSites();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'default';
      case 'inactive':
        return 'secondary';
      case 'pending':
        return 'outline';
      default:
        return 'default';
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Skeleton className="h-8 w-32" />
            <Skeleton className="mt-2 h-4 w-64" />
          </div>
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-full" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Clinical Trial Sites</h1>
          <p className="text-muted-foreground">Manage and monitor all trial sites</p>
        </div>
        <Button onClick={handleAddSite}>
          <Plus className="mr-2 h-4 w-4" />
          Add Site
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search sites by name, number, or city..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredSites.map((site) => (
          <Card
            key={site.id}
            className="cursor-pointer transition-shadow hover:shadow-md"
            onClick={() => handleEditSite(site)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg">{site.site_name}</CardTitle>
                  <p className="text-sm text-muted-foreground">Site #{site.site_number}</p>
                </div>
                <Badge variant={getStatusColor(site.status)}>{site.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {site.principal_investigator && (
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">PI:</span>
                  <span className="text-muted-foreground">{site.principal_investigator}</span>
                </div>
              )}
              {site.city && site.country && (
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {site.city}, {site.country}
                  </span>
                </div>
              )}
              {site.phone && (
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{site.phone}</span>
                </div>
              )}
              {site.email && (
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{site.email}</span>
                </div>
              )}
              <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                <div className="text-sm">
                  <span className="font-medium">Enrollment:</span>
                  <span className="ml-2 text-muted-foreground">
                    {site.current_enrollment} / {site.enrollment_target}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredSites.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <MapPin className="h-12 w-12 text-muted-foreground" />
            <p className="mt-4 text-lg font-medium">No sites found</p>
            <p className="text-sm text-muted-foreground">
              {searchTerm ? 'Try adjusting your search' : 'Get started by adding a new site'}
            </p>
          </CardContent>
        </Card>
      )}

      <SiteDialog open={dialogOpen} onClose={handleDialogClose} site={selectedSite} />
    </div>
  );
}
