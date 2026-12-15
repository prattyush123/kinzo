import {accountStore,write} from "../../auth/account";
import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Switch } from "../components/ui/switch";
import { ArrowLeft, Settings, Bus, BookOpen, CreditCard, Shield, Users, Server } from "lucide-react";
import { toast } from "sonner";

export function AdminPluginSettings({ onBack }: { onBack: () => void }) {
  const [plugins, setPlugins] = useState(()=>[
    { id: "transport", name: "Transport Tracking", icon: Bus, enabled: true, desc: "Live bus tracking and geofencing alerts for parents.", color: "blue" },
    { id: "library", name: "Library Management", icon: BookOpen, enabled: false, desc: "Digital catalog, issue tracking, and automated fine calculation.", color: "green" },
    { id: "fees", name: "Fee Management", icon: CreditCard, enabled: true, desc: "Online payment gateway integration and receipt generation.", color: "purple" },
    { id: "safety", name: "Advanced Safety", icon: Shield, enabled: true, desc: "SOS, live location, and device telemetry sync.", color: "red" },
    { id: "community", name: "Parent Community", icon: Users, enabled: false, desc: "Forums and peer-to-parent chat groups.", color: "orange" },
  ].map(p=>({...p,enabled:JSON.parse(accountStore.getItem("plugin-preferences")||"{}")[p.id]??p.enabled})));

  const togglePlugin = async (id:string) => {
    const next=plugins.map(p=>p.id===id?{...p,enabled:!p.enabled}:p);
    try{await write("plugin-preferences",JSON.stringify(Object.fromEntries(next.map(p=>[p.id,p.enabled]))));setPlugins(next);toast.success("Preferences saved")}
    catch{toast.error("Could not save preferences")}
  };
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white px-4 py-3 shadow-sm flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="font-bold text-lg leading-tight">School Configurations</h1>
            <p className="text-xs text-muted-foreground">Modular Plugin Architecture</p>
          </div>
        </div>
        <Badge variant="outline" className="bg-slate-100 flex items-center gap-1">
          <Server className="w-3 h-3" /> Sync Active
        </Badge>
      </div>

      <div className="p-4 max-w-4xl mx-auto mt-4 space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="bg-indigo-100 p-4 rounded-xl text-indigo-600 shrink-0">
            <Settings className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Feature Toggle System</h2>
            <p className="text-slate-500 text-sm">Choose the module preferences for this administrator account.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {plugins.map((plugin) => {
            const Icon = plugin.icon;
            return (
              <Card key={plugin.id} className={`border-l-4 ${plugin.enabled ? `border-l-${plugin.color}-500` : 'border-l-slate-300 opacity-70'} transition-all`}>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${plugin.enabled ? `bg-${plugin.color}-100 text-${plugin.color}-600` : 'bg-slate-100 text-slate-500'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <CardTitle className="text-base">{plugin.name}</CardTitle>
                    </div>
                    <Switch 
                      checked={plugin.enabled} 
                      onCheckedChange={() => togglePlugin(plugin.id)} 
                      className={`data-[state=checked]:bg-${plugin.color}-500`}
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm mt-1">{plugin.desc}</CardDescription>
                  <div className="mt-3 flex items-center gap-2 text-xs">
                    <span className="w-2 h-2 rounded-full bg-slate-300"></span>
                    <span className="text-slate-500 font-mono">DB Table: public.{plugin.id}_configs</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
