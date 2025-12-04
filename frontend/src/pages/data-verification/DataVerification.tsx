import { useState } from 'react';
import { CheckCircle2, AlertTriangle, Clock, TrendingUp, Search, Filter, FileCheck, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { demoVerifications, type Verification } from '@/data/demoData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

export default function DataVerification() {
  const [verifications] = useState<Verification[]>(demoVerifications);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredVerifications = verifications.filter(verification => {
    const matchesSearch = verification.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      verification.siteName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      verification.dataPoint.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || verification.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Verified': return 'bg-green-500';
      case 'Discrepancy': return 'bg-red-500';
      case 'Pending': return 'bg-yellow-500';
      case 'Resolved': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const stats = {
    total: verifications.length,
    verified: verifications.filter(v => v.status === 'Verified').length,
    discrepancies: verifications.filter(v => v.status === 'Discrepancy').length,
    pending: verifications.filter(v => v.status === 'Pending').length,
    resolved: verifications.filter(v => v.status === 'Resolved').length,
  };

  const verificationRate = ((stats.verified + stats.resolved) / stats.total * 100).toFixed(1);
  const automationRate = 80; // 80% automated as per requirements

  const statusData = [
    { name: 'Verified', value: stats.verified, color: '#22c55e' },
    { name: 'Discrepancy', value: stats.discrepancies, color: '#ef4444' },
    { name: 'Pending', value: stats.pending, color: '#eab308' },
    { name: 'Resolved', value: stats.resolved, color: '#3b82f6' },
  ];

  const bySite = Object.entries(
    verifications.reduce((acc, v) => {
      acc[v.siteName] = (acc[v.siteName] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([name, value]) => ({ name: name.split(' ')[0], value })).slice(0, 6);

  const trendData = Array.from({ length: 7 }, (_, i) => ({
    day: `Day ${i + 1}`,
    verified: Math.floor(Math.random() * 10) + 5,
    discrepancies: Math.floor(Math.random() * 3),
  }));

  // Discrepancy tracker data
  const discrepancies = verifications.filter(v => v.status === 'Discrepancy' || v.status === 'Resolved');
  
  // Audit trail data
  const auditTrail = verifications.slice(0, 10).map(v => ({
    ...v,
    action: v.status === 'Verified' ? 'Verified' : v.status === 'Discrepancy' ? 'Flagged' : v.status === 'Resolved' ? 'Resolved' : 'Pending Review',
    timestamp: new Date(v.verifiedDate).toLocaleString(),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Automated Source Data Verification (SDV)</h1>
        <p className="text-muted-foreground">AI-powered verification with {automationRate}% automation rate</p>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Verified</CardTitle>
            <CheckCircle2 className="h-4 w-4 opacity-75" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.verified}</div>
            <p className="text-xs opacity-75 mt-1">{verificationRate}% completion rate</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Discrepancies</CardTitle>
            <AlertTriangle className="h-4 w-4 opacity-75" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.discrepancies}</div>
            <p className="text-xs opacity-75 mt-1">Require attention</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 opacity-75" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.pending}</div>
            <p className="text-xs opacity-75 mt-1">Awaiting verification</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Resolved</CardTitle>
            <TrendingUp className="h-4 w-4 opacity-75" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.resolved}</div>
            <p className="text-xs opacity-75 mt-1">Issues fixed</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Automation</CardTitle>
            <FileCheck className="h-4 w-4 opacity-75" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{automationRate}%</div>
            <p className="text-xs opacity-75 mt-1">AI-powered SDV</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="dashboard" className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">
            <FileCheck className="h-4 w-4 mr-2" />
            SDV Dashboard
          </TabsTrigger>
          <TabsTrigger value="discrepancies">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Discrepancy Tracker
          </TabsTrigger>
          <TabsTrigger value="audit">
            <Shield className="h-4 w-4 mr-2" />
            Audit Trail
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Verification Status Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Verification Trend (Last 7 Days)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="verified" stroke="#22c55e" strokeWidth={2} name="Verified" />
                    <Line type="monotone" dataKey="discrepancies" stroke="#ef4444" strokeWidth={2} name="Discrepancies" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Verifications by Site</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={bySite}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Verification Records</CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search records..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8 w-64"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-40">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="Verified">Verified</SelectItem>
                      <SelectItem value="Discrepancy">Discrepancy</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                      <SelectItem value="Resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {filteredVerifications.slice(0, 15).map((verification) => (
                  <div key={verification.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4 flex-1">
                      <Badge className={`${getStatusColor(verification.status)} text-white`}>
                        {verification.status}
                      </Badge>
                      <div className="flex-1">
                        <div className="font-medium">{verification.patientId}</div>
                        <div className="text-sm text-muted-foreground">{verification.dataPoint}</div>
                      </div>
                      <div className="text-sm text-muted-foreground">{verification.siteName}</div>
                      <div className="text-sm text-muted-foreground">{verification.verifiedBy}</div>
                      <div className="text-sm text-muted-foreground">{new Date(verification.verifiedDate).toLocaleDateString()}</div>
                    </div>
                    <Button variant="outline" size="sm">Review</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="discrepancies" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Discrepancy Tracker - Resolution Workflow</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {discrepancies.map((disc) => (
                  <Card key={disc.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2">
                            <Badge className={`${getStatusColor(disc.status)} text-white`}>
                              {disc.status}
                            </Badge>
                            <span className="font-semibold">{disc.patientId}</span>
                            <span className="text-sm text-muted-foreground">• {disc.siteName}</span>
                          </div>
                          <div className="text-sm">
                            <strong>Data Point:</strong> {disc.dataPoint}
                          </div>
                          {disc.discrepancyType && (
                            <div className="p-2 bg-red-50 border border-red-200 rounded text-sm">
                              <strong className="text-red-700">Discrepancy Type:</strong> {disc.discrepancyType}
                            </div>
                          )}
                          <div className="text-sm text-muted-foreground">
                            Verified by {disc.verifiedBy} on {new Date(disc.verifiedDate).toLocaleDateString()}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {disc.status === 'Discrepancy' && (
                            <>
                              <Button variant="outline" size="sm">Investigate</Button>
                              <Button size="sm">Resolve</Button>
                            </>
                          )}
                          {disc.status === 'Resolved' && (
                            <Button variant="outline" size="sm">View Resolution</Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Audit Trail</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {auditTrail.map((entry) => (
                  <div key={entry.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-2 h-2 rounded-full bg-blue-500" />
                      <div className="flex-1">
                        <div className="font-medium">{entry.action}</div>
                        <div className="text-sm text-muted-foreground">
                          {entry.patientId} - {entry.dataPoint}
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">{entry.siteName}</div>
                      <div className="text-sm text-muted-foreground">{entry.verifiedBy}</div>
                      <div className="text-sm text-muted-foreground">{entry.timestamp}</div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Shield className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
