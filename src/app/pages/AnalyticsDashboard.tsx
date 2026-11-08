import { Badge } from "../components/ui/badge";
import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { ArrowLeft, BarChart3, TrendingUp, Users, Activity, Clock, Zap } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell
} from "recharts";

export function AnalyticsDashboard({ onBack }: { onBack: () => void }) {
  const engagementData = [
    { name: "Mon", active: 400, inactive: 240, amt: 2400 },
    { name: "Tue", active: 300, inactive: 139, amt: 2210 },
    { name: "Wed", active: 200, inactive: 980, amt: 2290 },
    { name: "Thu", active: 278, inactive: 390, amt: 2000 },
    { name: "Fri", active: 189, inactive: 480, amt: 2181 },
    { name: "Sat", active: 239, inactive: 380, amt: 2500 },
    { name: "Sun", active: 349, inactive: 430, amt: 2100 },
  ];

  const featureUsage = [
    { name: "AI Chat", value: 400 },
    { name: "Timetable", value: 300 },
    { name: "Study Room", value: 300 },
    { name: "Assignments", value: 200 },
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white px-4 py-3 shadow-sm flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="font-bold text-lg leading-tight">Platform Analytics</h1>
            <p className="text-xs text-muted-foreground">Enterprise Data Layer</p>
          </div>
        </div>
      </div>

      <div className="p-4 max-w-6xl mx-auto mt-4 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-none shadow-sm bg-gradient-to-br from-blue-50 to-indigo-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                  <Users className="w-6 h-6" />
                </div>
                <Badge variant="outline" className="bg-white/50 text-blue-700 border-blue-200">
                  +12% vs last week
                </Badge>
              </div>
              <h3 className="text-sm font-medium text-slate-500 mb-1">Active Users</h3>
              <div className="text-3xl font-bold text-slate-800">12,450</div>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-sm bg-gradient-to-br from-green-50 to-emerald-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-green-100 p-3 rounded-full text-green-600">
                  <Activity className="w-6 h-6" />
                </div>
                <Badge variant="outline" className="bg-white/50 text-green-700 border-green-200">
                  Stable
                </Badge>
              </div>
              <h3 className="text-sm font-medium text-slate-500 mb-1">Engagement Rate</h3>
              <div className="text-3xl font-bold text-slate-800">78%</div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-gradient-to-br from-orange-50 to-amber-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-orange-100 p-3 rounded-full text-orange-600">
                  <Clock className="w-6 h-6" />
                </div>
                <Badge variant="outline" className="bg-white/50 text-orange-700 border-orange-200">
                  +5% vs last week
                </Badge>
              </div>
              <h3 className="text-sm font-medium text-slate-500 mb-1">Avg. Session Time</h3>
              <div className="text-3xl font-bold text-slate-800">42m</div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-gradient-to-br from-purple-50 to-fuchsia-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-purple-100 p-3 rounded-full text-purple-600">
                  <Zap className="w-6 h-6" />
                </div>
                <Badge variant="outline" className="bg-white/50 text-purple-700 border-purple-200">
                  AI Metrics
                </Badge>
              </div>
              <h3 className="text-sm font-medium text-slate-500 mb-1">AI Interactions</h3>
              <div className="text-3xl font-bold text-slate-800">8.2k</div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="shadow-sm border-none">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-indigo-500" />
                Daily Active Engagement
              </CardTitle>
              <CardDescription>User activity breakdown over the last 7 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={engagementData}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Area type="monotone" dataKey="active" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorActive)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-none">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-500" />
                Feature Usage Distribution
              </CardTitle>
              <CardDescription>Most utilized modules across the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={featureUsage}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={110}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {featureUsage.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

