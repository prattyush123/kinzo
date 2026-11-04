import { ArrowLeft, Wifi, WifiOff, Shield, Clock, Ban, Play, Pause, Users, AlertTriangle, Check, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { ParentBottomNavbar } from '../components/ParentBottomNavbar';
import { networkDevices, blockedWebsites, screenTimeData } from '../data/davidData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Switch } from '../components/ui/switch';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';
import { Progress } from '../components/ui/progress';

interface ParentScreenTimePageProps {
  onTabChange: (tab: string) => void;
  onBack: () => void;
}

export function ParentScreenTimePage({ onTabChange, onBack }: ParentScreenTimePageProps) {
  const [devices, setDevices] = useState(networkDevices);
  const [studyModeActive, setStudyModeActive] = useState(false);
  const [familyModeActive, setFamilyModeActive] = useState(false);
  const [showFamilyModeDialog, setShowFamilyModeDialog] = useState(false);
  const [familyModeTimer, setFamilyModeTimer] = useState(60); // minutes

  const toggleDeviceInternet = (deviceId: string) => {
    setDevices(devices.map(device => {
      if (device.id === deviceId) {
        const newStatus = !device.internetEnabled;
        toast.success(
          newStatus 
            ? `✅ Internet enabled for ${device.name}`
            : `🚫 Internet blocked for ${device.name}`
        );
        return { ...device, internetEnabled: newStatus };
      }
      return device;
    }));
  };

  const handleStudyModeToggle = () => {
    const newStatus = !studyModeActive;
    setStudyModeActive(newStatus);
    if (newStatus) {
      toast.success('📚 Study Mode Activated! Entertainment apps blocked on David\'s devices.');
    } else {
      toast.info('✅ Study Mode Ended! All apps accessible now.');
    }
  };

  const handleFamilyModeActivate = () => {
    setFamilyModeActive(true);
    setShowFamilyModeDialog(false);
    
    // Block internet on all David's devices
    setDevices(devices.map(device => {
      if (device.owner === 'David') {
        return { ...device, internetEnabled: false, status: 'offline' };
      }
      return device;
    }));

    toast.success(`👨‍👩‍👦 Family Mode Active! Internet paused for ${familyModeTimer} minutes.`);

    // Auto-end after timer
    setTimeout(() => {
      handleFamilyModeEnd();
    }, familyModeTimer * 60 * 1000);
  };

  const handleFamilyModeEnd = () => {
    setFamilyModeActive(false);
    setDevices(devices.map(device => {
      if (device.owner === 'David') {
        return { ...device, internetEnabled: true, status: 'online' };
      }
      return device;
    }));
    toast.info('✅ Family Mode Ended! Internet access restored.');
  };

  const handleBlockWebsite = (url: string) => {
    toast.success(`🚫 ${url} has been blocked`);
  };

  const davidDevices = devices.filter(d => d.owner === 'David');
  const otherDevices = devices.filter(d => d.owner !== 'David');
  const onlineDevices = devices.filter(d => d.status === 'online').length;

  return (
    <>
      <Toaster position="top-center" richColors />
      <div className="min-h-screen bg-gradient-to-br from-[#F0F9FF] via-[#F0FDF4] to-[#FFFBEB] pb-24">
        <div className="max-w-lg mx-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#FFD97D] to-[#FF6B6B] p-6">
            <div className="flex items-center gap-3 mb-4">
              <button
                onClick={onBack}
                className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-all"
              >
                <ArrowLeft className="w-5 h-5 text-white" />
              </button>
              <div className="flex-1">
                <h1 className="text-white">Network & Digital Safety</h1>
                <p className="text-white/90 text-sm mt-1">Device Management & Controls</p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white/20 backdrop-blur-sm rounded-[16px] p-3 text-white text-center">
                <Wifi className="w-5 h-5 mx-auto mb-1" />
                <p className="text-xl">{onlineDevices}</p>
                <p className="text-xs mt-1 opacity-90">Online</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-[16px] p-3 text-white text-center">
                <Shield className="w-5 h-5 mx-auto mb-1" />
                <p className="text-xl">{blockedWebsites.length}</p>
                <p className="text-xs mt-1 opacity-90">Blocked Sites</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-[16px] p-3 text-white text-center">
                <Clock className="w-5 h-5 mx-auto mb-1" />
                <p className="text-xl">{Math.floor(screenTimeData.total / 60)}h</p>
                <p className="text-xs mt-1 opacity-90">Today</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-5">
            {/* Control Modes */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#5EB8F5]" />
                Quick Controls
              </h3>

              <div className="space-y-3">
                {/* Study Mode */}
                <div className={`p-4 rounded-xl border-2 transition-all ${
                  studyModeActive 
                    ? 'bg-[#5EB8F5]/10 border-[#5EB8F5]' 
                    : 'bg-gray-50 border-gray-200'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${
                        studyModeActive ? 'bg-[#5EB8F5]' : 'bg-gray-300'
                      }`}>
                        <Clock className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-800">Smart Study Mode</p>
                        <p className="text-xs text-gray-500">
                          {studyModeActive ? 'Active - Entertainment blocked' : 'Inactive'}
                        </p>
                      </div>
                    </div>
                    <Switch checked={studyModeActive} onCheckedChange={handleStudyModeToggle} />
                  </div>
                  {studyModeActive && (
                    <div className="mt-3 pt-3 border-t border-[#5EB8F5]/20">
                      <p className="text-xs text-gray-600">
                        📚 YouTube, TikTok, Instagram, Games blocked during study hours
                      </p>
                    </div>
                  )}
                </div>

                {/* Family Mode */}
                <div className={`p-4 rounded-xl border-2 transition-all ${
                  familyModeActive 
                    ? 'bg-[#A8E6CF]/10 border-[#A8E6CF]' 
                    : 'bg-gray-50 border-gray-200'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${
                        familyModeActive ? 'bg-[#A8E6CF]' : 'bg-gray-300'
                      }`}>
                        <Users className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-800">Family Mode</p>
                        <p className="text-xs text-gray-500">
                          {familyModeActive ? 'Active - All devices paused' : 'One-click disconnect all'}
                        </p>
                      </div>
                    </div>
                    {familyModeActive ? (
                      <button
                        onClick={handleFamilyModeEnd}
                        className="bg-[#FF6B6B] text-white px-3 py-1 rounded-lg text-xs"
                      >
                        End
                      </button>
                    ) : (
                      <button
                        onClick={() => setShowFamilyModeDialog(true)}
                        className="bg-[#A8E6CF] text-white px-3 py-1 rounded-lg text-xs"
                      >
                        Activate
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* David's Devices */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-4 flex items-center gap-2">
                <Wifi className="w-5 h-5 text-[#5EB8F5]" />
                David's Devices
              </h3>

              <div className="space-y-3">
                {davidDevices.map((device) => (
                  <div key={device.id} className="p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                        device.internetEnabled ? 'bg-gradient-to-br from-[#5EB8F5] to-[#A8E6CF]' : 'bg-gray-300'
                      }`}>
                        {device.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-sm text-gray-800">{device.name}</p>
                          <div className={`w-2 h-2 rounded-full ${
                            device.status === 'online' && device.internetEnabled ? 'bg-[#A8E6CF]' : 'bg-gray-400'
                          }`} />
                        </div>
                        <p className="text-xs text-gray-500">{device.lastActivity}</p>
                      </div>
                      <Switch 
                        checked={device.internetEnabled} 
                        onCheckedChange={() => toggleDeviceInternet(device.id)} 
                      />
                    </div>

                    {/* Device Details */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-white p-2 rounded-lg">
                        <p className="text-gray-500">Today's Usage</p>
                        <p className="text-gray-800 mt-1">{Math.floor(device.dailyUsage / 60)}h {device.dailyUsage % 60}m</p>
                      </div>
                      <div className="bg-white p-2 rounded-lg">
                        <p className="text-gray-500">Blocked Apps</p>
                        <p className="text-gray-800 mt-1">{device.blockedApps.length} apps</p>
                      </div>
                    </div>

                    {/* Blocked Apps */}
                    {device.blockedApps.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-gray-200">
                        <div className="flex flex-wrap gap-1">
                          {device.blockedApps.map((app, idx) => (
                            <span key={idx} className="bg-[#FF6B6B] text-white text-xs px-2 py-1 rounded-full">
                              {app}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Other Devices */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-4 flex items-center gap-2">
                <Wifi className="w-5 h-5 text-gray-400" />
                Other Devices
              </h3>

              <div className="space-y-2">
                {otherDevices.map((device) => (
                  <div key={device.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl bg-gray-200">
                      {device.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-800">{device.name}</p>
                      <p className="text-xs text-gray-500">{device.owner} • {device.lastActivity}</p>
                    </div>
                    <div className={`w-2 h-2 rounded-full ${
                      device.status === 'online' ? 'bg-[#A8E6CF]' : 'bg-gray-400'
                    }`} />
                  </div>
                ))}
              </div>
            </div>

            {/* Screen Time Limits */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#FFD97D]" />
                Screen Time Limits
              </h3>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-gray-700">Daily Total</p>
                    <p className="text-sm text-gray-800">
                      {Math.floor(screenTimeData.total / 60)}h {screenTimeData.total % 60}m / {Math.floor(screenTimeData.limit / 60)}h
                    </p>
                  </div>
                  <Progress value={(screenTimeData.total / screenTimeData.limit) * 100} className="mb-2" />
                  <p className="text-xs text-gray-500">
                    {screenTimeData.limit - screenTimeData.total > 0 
                      ? `${Math.floor((screenTimeData.limit - screenTimeData.total) / 60)}h ${(screenTimeData.limit - screenTimeData.total) % 60}m remaining`
                      : 'Limit exceeded!'
                    }
                  </p>
                </div>

                {/* Per-App Usage */}
                <div>
                  <p className="text-sm text-gray-700 mb-3">Per-App Usage Today</p>
                  <div className="space-y-2">
                    {screenTimeData.apps.slice(0, 4).map((app, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-lg bg-gradient-to-br ${app.color}`}>
                          {app.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-gray-700">{app.name}</span>
                            <span className="text-xs text-gray-600">{app.time}</span>
                          </div>
                          <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className={`h-full bg-gradient-to-r ${app.color}`}
                              style={{ width: `${(parseInt(app.time.split('h')[0]) * 60 + parseInt(app.time.split('h ')[1]?.split('m')[0] || '0')) / screenTimeData.total * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Alert Setting */}
                <div className="p-3 bg-[#FFD97D]/10 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#FFD97D]" />
                    <p className="text-xs text-gray-700">Alert at 80% of limit</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>

            {/* Blocked Websites */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-4 flex items-center gap-2">
                <Ban className="w-5 h-5 text-[#FF6B6B]" />
                Unsafe Website Blocking
              </h3>

              <div className="mb-3 p-3 bg-gradient-to-br from-[#5EB8F5]/10 to-[#A8E6CF]/10 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <Shield className="w-4 h-4 text-[#5EB8F5]" />
                  <p className="text-xs text-gray-700">AI Content Filter Active</p>
                </div>
                <p className="text-xs text-gray-500">1000+ harmful sites automatically blocked</p>
              </div>

              <div className="space-y-2">
                {blockedWebsites.map((site, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex-1">
                      <p className="text-sm text-gray-800">{site.url}</p>
                      <p className="text-xs text-gray-500 capitalize">{site.category.replace('-', ' ')}</p>
                    </div>
                    <div className="bg-[#FF6B6B] text-white px-2 py-1 rounded-lg text-xs flex items-center gap-1">
                      <X className="w-3 h-3" />
                      Blocked
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-3 bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] text-white py-3 rounded-xl text-sm">
                + Add Website to Block List
              </button>
            </div>

            {/* Activity Chart */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-4">Weekly Activity</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={screenTimeData.weeklyTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="study" stackId="a" fill="#5EB8F5" />
                    <Bar dataKey="leisure" stackId="a" fill="#A8E6CF" />
                    <Bar dataKey="social" stackId="a" fill="#FFD97D" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Warning Attempts */}
            <div className="bg-gradient-to-br from-[#FF6B6B]/10 to-[#FF6B6B]/5 rounded-[20px] p-5">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-[#FF6B6B] mt-0.5" />
                <div className="flex-1">
                  <h4 className="text-gray-800 mb-2">Recent Unsafe Website Attempts</h4>
                  <div className="space-y-2">
                    <div className="bg-white p-2 rounded-lg">
                      <p className="text-xs text-gray-700">tiktok.com • Blocked</p>
                      <p className="text-xs text-gray-500">30 minutes ago</p>
                    </div>
                    <div className="bg-white p-2 rounded-lg">
                      <p className="text-xs text-gray-700">inappropriate-site.com • Blocked</p>
                      <p className="text-xs text-gray-500">2 hours ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Navigation */}
          <ParentBottomNavbar activeTab="parent-screentime" onTabChange={onTabChange} />
        </div>
      </div>

      {/* Family Mode Dialog */}
      {showFamilyModeDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-[20px] p-6 max-w-sm w-full"
          >
            <div className="text-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#A8E6CF] to-[#5EB8F5] rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-gray-800 mb-2">Activate Family Mode?</h3>
              <p className="text-sm text-gray-600">
                This will disconnect internet on all of David's devices.
              </p>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-700 mb-2">Duration</p>
              <div className="grid grid-cols-3 gap-2">
                {[30, 60, 120].map((mins) => (
                  <button
                    key={mins}
                    onClick={() => setFamilyModeTimer(mins)}
                    className={`p-3 rounded-xl text-sm transition-all ${
                      familyModeTimer === mins
                        ? 'bg-[#A8E6CF] text-white'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {mins < 60 ? `${mins}m` : `${mins / 60}h`}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowFamilyModeDialog(false)}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleFamilyModeActivate}
                className="flex-1 bg-gradient-to-r from-[#A8E6CF] to-[#5EB8F5] text-white py-3 rounded-xl"
              >
                Activate
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
