"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Globe,
  TrendingUp,
  Thermometer,
  Droplets,
  Activity,
  Calendar,
  BarChart3,
  LineChart,
  PieChart,
  Download,
  Filter,
  RefreshCw,
} from "lucide-react";
import { TemperatureChart } from "@/components/temperature-chart";
import { SalinityDepthChart } from "@/components/salinity-depth-chart";
import { FloatDistributionMap } from "@/components/float-distribution-map";
import { RecentFloatsTable } from "@/components/recent-floats-table";

import { OceanMetricsCards } from "@/components/ocean-metrics-card";
import { RegionalAnalysis } from "@/components/regional-floats-table";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
      {/* Header */}
      <div className="bg-white border-b border-emerald-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Ocean Data Dashboard
              </h1>
              <p className="text-gray-600 mt-1">
                Real-time ARGO float monitoring and analysis
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh Data
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Metrics Overview */}
        <OceanMetricsCards />

        {/* Main Dashboard Tabs */}
        <Tabs defaultValue="overview" className="mt-8">
          <TabsList className="grid w-full grid-cols-4 bg-white border border-emerald-100">
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700"
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="profiles"
              className="data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700"
            >
              <LineChart className="h-4 w-4 mr-2" />
              Profiles
            </TabsTrigger>
            <TabsTrigger
              value="regional"
              className="data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700"
            >
              <Globe className="h-4 w-4 mr-2" />
              Regional
            </TabsTrigger>
            <TabsTrigger
              value="analysis"
              className="data-[state=active]:bg-emerald-50 data-[state=active]:text-emerald-700"
            >
              <PieChart className="h-4 w-4 mr-2" />
              Analysis
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Global Float Distribution */}
              <div className="lg:col-span-2">
                <FloatDistributionMap />
              </div>

              {/* Recent Activity */}
              <div className="space-y-6">
                <Card className="border-emerald-100">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-emerald-900">
                      <Activity className="h-5 w-5" />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-lg">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-emerald-900">
                            New Profile Data
                          </p>
                          <p className="text-xs text-emerald-700">
                            Float 4902916 - North Atlantic
                          </p>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          2m ago
                        </Badge>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-blue-900">
                            Temperature Anomaly
                          </p>
                          <p className="text-xs text-blue-700">
                            Pacific Ocean - +2.1°C
                          </p>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          15m ago
                        </Badge>
                      </div>

                      <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-purple-900">
                            BGC Data Update
                          </p>
                          <p className="text-xs text-purple-700">
                            Indian Ocean - 45 floats
                          </p>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          1h ago
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-orange-100">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-orange-900">
                      <Calendar className="h-5 w-5" />
                      Data Coverage
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Today</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-emerald-200 rounded-full">
                            <div className="w-12 h-2 bg-emerald-500 rounded-full"></div>
                          </div>
                          <span className="text-xs text-gray-500">75%</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">This Week</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-blue-200 rounded-full">
                            <div className="w-14 h-2 bg-blue-500 rounded-full"></div>
                          </div>
                          <span className="text-xs text-gray-500">88%</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">
                          This Month
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-purple-200 rounded-full">
                            <div className="w-15 h-2 bg-purple-500 rounded-full"></div>
                          </div>
                          <span className="text-xs text-gray-500">94%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Recent Floats Table */}
            <div className="mt-6">
              <RecentFloatsTable />
            </div>
          </TabsContent>

          <TabsContent value="profiles" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <TemperatureChart />
              <SalinityDepthChart />
            </div>
          </TabsContent>

          <TabsContent value="regional" className="mt-6">
            <RegionalAnalysis />
          </TabsContent>

          <TabsContent value="analysis" className="mt-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-emerald-100">
                <CardHeader>
                  <CardTitle className="text-emerald-900">
                    Data Quality Analysis
                  </CardTitle>
                  <CardDescription>
                    Assessment of ARGO float data reliability
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Excellent Quality</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-gray-200 rounded-full">
                          <div className="w-20 h-2 bg-green-500 rounded-full"></div>
                        </div>
                        <span className="text-xs text-gray-500">83%</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm">Good Quality</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-gray-200 rounded-full">
                          <div className="w-4 h-2 bg-yellow-500 rounded-full"></div>
                        </div>
                        <span className="text-xs text-gray-500">15%</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-sm">Needs Review</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-gray-200 rounded-full">
                          <div className="w-1 h-2 bg-red-500 rounded-full"></div>
                        </div>
                        <span className="text-xs text-gray-500">2%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-blue-100">
                <CardHeader>
                  <CardTitle className="text-blue-900">
                    Measurement Types
                  </CardTitle>
                  <CardDescription>
                    Distribution of oceanographic parameters
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Thermometer className="h-4 w-4 text-red-500" />
                        <span className="text-sm">Temperature</span>
                      </div>
                      <span className="text-sm font-medium">100%</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Droplets className="h-4 w-4 text-blue-500" />
                        <span className="text-sm">Salinity</span>
                      </div>
                      <span className="text-sm font-medium">98%</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-green-500" />
                        <span className="text-sm">BGC Parameters</span>
                      </div>
                      <span className="text-sm font-medium">45%</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-purple-500" />
                        <span className="text-sm">Pressure</span>
                      </div>
                      <span className="text-sm font-medium">100%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
