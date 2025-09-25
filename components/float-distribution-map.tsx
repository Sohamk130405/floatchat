"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, MapPin, Waves } from "lucide-react";

// Mock data for float distribution
const mockFloatRegions = [
  {
    region: "North Atlantic",
    count: 847,
    color: "bg-emerald-500",
    percentage: 22,
  },
  {
    region: "Pacific Ocean",
    count: 1234,
    color: "bg-blue-500",
    percentage: 32,
  },
  {
    region: "Indian Ocean",
    count: 623,
    color: "bg-purple-500",
    percentage: 16,
  },
  {
    region: "Southern Ocean",
    count: 789,
    color: "bg-cyan-500",
    percentage: 20,
  },
  {
    region: "Arctic Ocean",
    count: 354,
    color: "bg-orange-500",
    percentage: 10,
  },
];

const mockRecentDeployments = [
  {
    id: "4902916",
    lat: 45.2,
    lng: -125.3,
    region: "North Pacific",
    status: "Active",
    days: 2,
  },
  {
    id: "4902917",
    lat: -23.5,
    lng: 67.8,
    region: "Indian Ocean",
    status: "Active",
    days: 5,
  },
  {
    id: "4902918",
    lat: 12.1,
    lng: -45.7,
    region: "South Atlantic",
    status: "Transmitting",
    days: 1,
  },
  {
    id: "4902919",
    lat: -67.2,
    lng: 142.5,
    region: "Southern Ocean",
    status: "Active",
    days: 8,
  },
];

export function FloatDistributionMap() {
  return (
    <Card className="border-emerald-100">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-emerald-900">
          <Globe className="h-5 w-5" />
          Global Float Distribution
        </CardTitle>
        <CardDescription>
          Real-time ARGO float locations worldwide
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Mock World Map Visualization */}
        <div className="relative bg-gradient-to-br from-blue-100 to-emerald-100 rounded-xl p-6 mb-6">
          <div className="aspect-video flex items-center justify-center">
            <div className="text-center">
              <Waves className="h-16 w-16 text-emerald-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Interactive World Map
              </h4>
              <p className="text-gray-600 text-sm mb-4">
                3,847 active floats globally
              </p>

              {/* Mock float indicators */}
              <div className="flex justify-center gap-4 flex-wrap">
                {mockFloatRegions.map((region, index) => (
                  <div key={region.region} className="flex items-center gap-2">
                    <div
                      className={`w-3 h-3 rounded-full ${region.color}`}
                    ></div>
                    <span className="text-xs text-gray-600">
                      {region.region}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Regional Distribution */}
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900 mb-3">
            Regional Distribution
          </h4>
          {mockFloatRegions.map((region) => (
            <div
              key={region.region}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded-full ${region.color}`}></div>
                <span className="font-medium text-gray-900">
                  {region.region}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-900">
                    {region.count.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500">
                    {region.percentage}% of total
                  </div>
                </div>
                <div className="w-16 h-2 bg-gray-200 rounded-full">
                  <div
                    className={`h-2 rounded-full ${region.color}`}
                    style={{ width: `${region.percentage * 4}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Deployments */}
        <div className="mt-6">
          <h4 className="font-semibold text-gray-900 mb-3">
            Recent Deployments
          </h4>
          <div className="space-y-2">
            {mockRecentDeployments.map((float) => (
              <div
                key={float.id}
                className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-emerald-600" />
                  <div>
                    <span className="text-sm font-medium text-gray-900">
                      Float {float.id}
                    </span>
                    <div className="text-xs text-gray-500">
                      {float.lat}°, {float.lng}°
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {float.status}
                  </Badge>
                  <span className="text-xs text-gray-500">
                    {float.days}d ago
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
