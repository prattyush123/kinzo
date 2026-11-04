import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, MapPin, Navigation, ShieldCheck, Battery, Activity } from "lucide-react";
import { toast } from "sonner";

export function LiveLocationPage({ onBack, childName = "Student" }: { onBack: () => void, childName?: string | null }) {
  const [isLive, setIsLive] = useState(true);
  const [coordinates, setCoordinates] = useState({ lat: 28.6139, lng: 77.2090 }); // Default New Delhi
  const [status, setStatus] = useState("In Transit - School Bus Route 4");

  useEffect(() => {
    let interval: any;
    if (isLive) {
      interval = setInterval(() => {
        setCoordinates(prev => ({
          lat: prev.lat + (Math.random() - 0.5) * 0.001,
          lng: prev.lng + (Math.random() - 0.5) * 0.001
        }));
      }, 5000); // Simulate movement every 5 seconds
    }
    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white px-4 py-3 shadow-sm flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="font-bold text-lg leading-tight">Live Safety Tracker</h1>
            <p className="text-xs text-muted-foreground">Continuous Coordinate Sync via Supabase</p>
          </div>
        </div>
        <Badge variant={isLive ? "default" : "secondary"} className={isLive ? "bg-green-500 hover:bg-green-600" : ""}>
          {isLive ? <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-white animate-pulse"></span> Tracking Active</span> : "Offline"}
        </Badge>
      </div>

      <div className="p-4 max-w-4xl mx-auto flex flex-col gap-4 mt-4">
        {/* Map Placeholder */}
        <Card className="overflow-hidden border-2 shadow-sm rounded-2xl relative">
          <div className="h-[400px] w-full bg-slate-200 relative overflow-hidden flex items-center justify-center">
            {/* Simulated Map Grid */}
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            
            {/* Simulated Pin */}
            <motion.div 
              className="absolute flex flex-col items-center z-10"
              animate={{ x: (coordinates.lng - 77.2090) * 10000, y: -(coordinates.lat - 28.6139) * 10000 }}
              transition={{ type: "spring", stiffness: 50, damping: 20 }}
            >
              <div className="bg-white px-3 py-1 rounded-full shadow-md text-xs font-bold mb-1 border-2 border-indigo-500 whitespace-nowrap">
                {childName}
              </div>
              <div className="relative">
                <MapPin className="w-8 h-8 text-indigo-600 fill-indigo-100" />
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-indigo-600 rounded-full animate-ping"></span>
              </div>
            </motion.div>
            
            {/* Safe Zones */}
            <div className="absolute top-20 left-20 w-40 h-40 border-4 border-green-500/30 rounded-full bg-green-500/10 flex items-center justify-center">
              <span className="text-xs font-bold text-green-700 bg-white/80 px-2 py-0.5 rounded-full">School Zone</span>
            </div>
            <div className="absolute bottom-20 right-20 w-32 h-32 border-4 border-blue-500/30 rounded-full bg-blue-500/10 flex items-center justify-center">
              <span className="text-xs font-bold text-blue-700 bg-white/80 px-2 py-0.5 rounded-full">Home Zone</span>
            </div>
          </div>
          
          <div className="absolute bottom-4 right-4 flex flex-col gap-2">
            <Button size="icon" variant="secondary" className="rounded-full shadow-md bg-white hover:bg-slate-100">
              <Navigation className="w-5 h-5 text-slate-700" />
            </Button>
          </div>
        </Card>

        {/* Status Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-none shadow-sm bg-gradient-to-br from-indigo-50 to-blue-50 md:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2 text-indigo-900">
                <Activity className="w-4 h-4" />
                Current Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-bold text-indigo-950 mb-1">{status}</div>
              <div className="text-sm text-indigo-700/80 mb-4 flex items-center gap-2">
                <span className="font-mono bg-white px-2 py-0.5 rounded text-xs border border-indigo-100">Lat: {coordinates.lat.toFixed(5)}</span>
                <span className="font-mono bg-white px-2 py-0.5 rounded text-xs border border-indigo-100">Lng: {coordinates.lng.toFixed(5)}</span>
                <span className="text-xs">Updated Just Now</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2 text-slate-700">
                <Battery className="w-4 h-4" />
                Device Telemetry
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Battery</span>
                <span className="text-sm font-bold text-green-600">84%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-4">
                <div className="bg-green-500 h-full w-[84%]"></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Network</span>
                <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">Strong (4G)</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
