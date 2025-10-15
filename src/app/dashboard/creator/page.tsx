'use client';

import { useUser } from '@clerk/nextjs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users,
  DollarSign,
  TrendingUp,
  Clock,
  PlayCircle,
  Settings,
  BarChart3
} from "lucide-react";

export default function CreatorDashboard() {
  const { user } = useUser();

  // Mock data - in real app this would come from API
  const stats = {
    totalEarnings: 12450.00,
    activeClones: 3,
    adsGenerated: 247,
    pendingRoyalties: 2340.50,
  };

  const recentAds = [
    { id: 1, brand: 'Nike', campaign: 'Summer Collection', earnings: 450.00, status: 'live' },
    { id: 2, brand: 'Apple', campaign: 'iPhone 15', earnings: 890.00, status: 'live' },
    { id: 3, brand: 'Coca-Cola', campaign: 'Share Happiness', earnings: 320.00, status: 'pending' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.firstName || 'Creator'}! 👋
          </h1>
          <p className="text-gray-600">
            Your AI clones are generating content and earning royalties
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalEarnings.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +20.1% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Clones</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeClones}</div>
              <p className="text-xs text-muted-foreground">
                Generating content
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Ads Generated</CardTitle>
              <PlayCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.adsGenerated}</div>
              <p className="text-xs text-muted-foreground">
                This month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Royalties</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.pendingRoyalties.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                To be paid out
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Ads */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Campaign Earnings</CardTitle>
                <CardDescription>
                  Your AI clones in action across different brands
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentAds.map((ad) => (
                    <div key={ad.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">{ad.brand}</h3>
                        <p className="text-sm text-gray-600">{ad.campaign}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">${ad.earnings.toFixed(2)}</div>
                        <Badge variant={ad.status === 'live' ? 'default' : 'secondary'}>
                          {ad.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All Campaigns
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full" variant="outline">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
                <Button className="w-full" variant="outline">
                  <Settings className="h-4 w-4 mr-2" />
                  Clone Settings
                </Button>
                <Button className="w-full" variant="outline">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Performance Report
                </Button>
                <Button className="w-full">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Request Payout
                </Button>
              </CardContent>
            </Card>

            {/* Clone Status */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>AI Clone Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Training Progress</span>
                    <Badge variant="default">Ready</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Voice Model</span>
                    <Badge variant="default">Active</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Personality AI</span>
                    <Badge variant="default">Learning</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
