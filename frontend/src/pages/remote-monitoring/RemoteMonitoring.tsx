import { useState } from 'react';
import { Monitor, Video, TrendingUp, Activity, Eye, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Link } from 'react-router-dom';

export default function RemoteMonitoring() {
  // Demo data for live site feeds
  const liveSiteData = [
    { id: '001', name: 'Memorial Hospital', status: 'Active', enrollment: 45, target: 50, lastUpdate: '2 min ago', alerts: 0 },
    { id: '002', name: 'City Medical Center', status: 'Active', enrollment: 38, target: 45, lastUpdate: '5 min ago', alerts: 2 },
    { id: '003', name: 'Regional Health', status: 'Active', enrollment: 52, target: 55, lastUpdate: '1 min ago', alerts: 0 },
    { id: '004', name: 'University Medical', status: 'Monitoring', enrollment: 41, target: 50, lastUpdate: '10 min ago', alerts: 1 },
    { id: '005', name: 'Coastal Healthcare', status: 'Active', enrollment: 48, target: 50, lastUpdate: '3 min ago', alerts: 0 },
  ];

  const virtualVisits = [
    { id: 'VV-001', site: 'Memorial Hospital', date: '2025-11-26 10:00', duration: '45 min', status: 'Completed', cra: 'Sarah Johnson' },
    { id: 'VV-002', site: 'City Medical Center', date: '2025-11-26 14:00', duration: '60 min', status: 'Scheduled', cra: 'Michael Chen' },
    { id: 'VV-003', site: 'Regional Health', date: '2025-11-25 15:30', duration: '50 min', status: 'Completed', cra: 'Emily Rodriguez' },
    { id: 'VV-004', site: 'University Medical', date: '2025-11-26 16:00', duration: '45 min', status: 'In Progress', cra: 'David Kim' },
  ];

  const performanceMetrics = [
    { site: 'Memorial', enrollment: 90, dataQuality: 95, compliance: 98, queries: 5 },
    { site: 'City Medical', enrollment: 84, dataQuality: 88, compliance: 92, queries: 12 },
    { site: 'Regional', enrollment: 95, dataQuality: 96, compliance: 97, queries: 3 },
    { site: 'University', enrollment: 82, dataQuality: 90, compliance: 94, queries: 8 },
    { site: 'Coastal', enrollment: 96, dataQuality: 97, compliance: 99, queries: 2 },
  ];

  const enrollmentTrend = Array.from({ length: 7 }, (_, i) => ({
    day: `Day ${i + 1}`,
    enrolled: Math.floor(Math.random() * 10) + 5,
    target: 10,
  }));

  const adverseEvents = [
    { severity: 'Mild', count: 12, color: '#22c55e' },
    { severity: 'Moderate', count: 5, color: '#eab308' },
    { severity: 'Severe', count: 2, color: '#ef4444' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-500';
      case 'Monitoring': return 'bg-yellow-500';
      case 'Completed': return 'bg-blue-500';
      case 'Scheduled': return 'bg-purple-500';
      case 'In Progress': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const stats = {
    activeSites: liveSiteData.filter(s => s.status === 'Active').length,
    totalEnrollment: liveSiteData.reduce((acc, s) => acc + s.enrollment, 0),
    virtualVisitsToday: virtualVisits.filter(v => v.date.includes('2025-11-26')).length,
    avgDataQuality: Math.round(performanceMetrics.reduce((acc, m) => acc + m.dataQuality, 0) / performanceMetrics.length),
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Remote Monitoring</h1>
        <p className="text-muted-foreground">Real-time site monitoring and virtual visit management</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Sites</CardTitle>
            <Monitor className="h-4 w-4 opacity-75" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.activeSites}</div>
            <p className="text-xs opacity-75 mt-1">Live monitoring</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Enrollment</CardTitle>
            <TrendingUp className="h-4 w-4 opacity-75" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalEnrollment}</div>
            <p className="text-xs opacity-75 mt-1">Across all sites</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Virtual Visits Today</CardTitle>
            <Video className="h-4 w-4 opacity-75" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.virtualVisitsToday}</div>
            <p className="text-xs opacity-75 mt-1">Scheduled & completed</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-cyan-500 to-cyan-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Avg Data Quality</CardTitle>
            <Activity className="h-4 w-4 opacity-75" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.avgDataQuality}%</div>
            <p className="text-xs opacity-75 mt-1">Across all sites</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="dashboard" className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">
            <Monitor className="h-4 w-4 mr-2" />
            Live Dashboard
          </TabsTrigger>
          <TabsTrigger value="virtual-visits">
            <Video className="h-4 w-4 mr-2" />
            Virtual Visits
          </TabsTrigger>
          <TabsTrigger value="performance">
            <TrendingUp className="h-4 w-4 mr-2" />
            Site Performance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Enrollment Trend (Last 7 Days)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={enrollmentTrend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="enrolled" stroke="#22c55e" strokeWidth={2} name="Enrolled" />
                    <Line type="monotone" dataKey="target" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" name="Target" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Adverse Events Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={adverseEvents}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ severity, count }) => `${severity}: ${count}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {adverseEvents.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Live Site Data Feeds</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {liveSiteData.map((site) => (
                  <Card key={site.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${site.status === 'Active' ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`} />
                            <Badge className={`${getStatusColor(site.status)} text-white`}>
                              {site.status}
                            </Badge>
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold">{site.name}</div>
                            <div className="text-sm text-muted-foreground">Site {site.id}</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold">{site.enrollment}/{site.target}</div>
                            <div className="text-xs text-muted-foreground">Enrollment</div>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Updated {site.lastUpdate}
                          </div>
                          {site.alerts > 0 && (
                            <Badge variant="destructive">{site.alerts} Alerts</Badge>
                          )}
                        </div>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="virtual-visits" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Virtual Visit Logs</CardTitle>
                <Button>
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Virtual Visit
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {virtualVisits.map((visit) => (
                  <Card key={visit.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 flex-1">
                          <Badge className={`${getStatusColor(visit.status)} text-white`}>
                            {visit.status}
                          </Badge>
                          <div className="flex-1">
                            <div className="font-semibold">{visit.site}</div>
                            <div className="text-sm text-muted-foreground">{visit.id}</div>
                          </div>
                          <div className="text-sm">
                            <div className="font-medium">{visit.date}</div>
                            <div className="text-muted-foreground">Duration: {visit.duration}</div>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            CRA: {visit.cra}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {visit.status === 'In Progress' && (
                            <Button size="sm">
                              <Video className="h-4 w-4 mr-2" />
                              Join Call
                            </Button>
                          )}
                          {visit.status === 'Completed' && (
                            <Button variant="outline" size="sm">View Notes</Button>
                          )}
                          {visit.status === 'Scheduled' && (
                            <Button variant="outline" size="sm">Edit</Button>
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

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Site Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={performanceMetrics}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="site" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="enrollment" fill="#8b5cf6" name="Enrollment %" />
                  <Bar dataKey="dataQuality" fill="#3b82f6" name="Data Quality %" />
                  <Bar dataKey="compliance" fill="#22c55e" name="Compliance %" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Detailed Performance Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {performanceMetrics.map((metric) => (
                  <Card key={metric.site} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="font-semibold">{metric.site}</div>
                        <div className="flex gap-6">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-purple-600">{metric.enrollment}%</div>
                            <div className="text-xs text-muted-foreground">Enrollment</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-600">{metric.dataQuality}%</div>
                            <div className="text-xs text-muted-foreground">Data Quality</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">{metric.compliance}%</div>
                            <div className="text-xs text-muted-foreground">Compliance</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-orange-600">{metric.queries}</div>
                            <div className="text-xs text-muted-foreground">Open Queries</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
