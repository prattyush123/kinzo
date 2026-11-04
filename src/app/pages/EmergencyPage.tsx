import { AlertCircle, Phone, MapPin, Navigation, Clock, X, Shield, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BottomNavbar } from '../components/BottomNavbar';
import { FloatingAIChatbot } from '../components/FloatingAIChatbot';
import { useState } from 'react';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { EmergencyLiveChat } from '../components/EmergencyLiveChat';

interface EmergencyPageProps {
  onTabChange: (tab: string) => void;
}

type CallStatus = 'idle' | 'calling-mom' | 'calling-dad';
type SOSStatus = 'idle' | 'activated';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function EmergencyPage({ onTabChange }: EmergencyPageProps) {
  const [locationShared, setLocationShared] = useState(false);
  const [callStatus, setCallStatus] = useState<CallStatus>('idle');
  const [sosStatus, setSOSStatus] = useState<SOSStatus>('idle');
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  const emergencyContacts = [
    { name: 'Mom', phone: '+968 9123 4567', status: 'Available', avatar: '👩', id: 'mom', color: 'from-[#4CA1D9] to-[#3A86FF]' },
    { name: 'Dad', phone: '+968 9123 4568', status: 'Available', avatar: '👨', id: 'dad', color: 'from-[#88BCA1] to-[#6D9B81]' },
  ];

  const nearbyServices = [
    { name: 'Sultan Qaboos Hospital', distance: '2.3 km', time: '8 min', icon: '🏥', phone: '999', color: 'from-[#EF233C] to-[#D90429]' },
    { name: 'Salalah Health Clinic', distance: '1.5 km', time: '5 min', icon: '⚕️', phone: '+968 2320 0000', color: 'from-[#4CA1D9] to-[#3A86FF]' },
    { name: 'Royal Oman Police', distance: '3.1 km', time: '10 min', icon: '👮', phone: '9999', color: 'from-[#FFD166] to-[#FF9F1C]' },
  ];

  const handleSOSPress = async () => {
    setSOSStatus('activated');
    toast.error('🚨 Emergency alert activated! Your parents have been notified.');
    
    try {
      await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/sos/trigger`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({
          childName: 'David',
          location: { lat: 37.7749, lng: -122.4194 }
        })
      });
    } catch(e) {
      console.log('Emergency service unavailable');
    }

    setTimeout(() => {
      toast.success('📍 Live location shared successfully with parents');
      setLocationShared(true);
    }, 1500);

    setTimeout(() => {
      setSOSStatus('idle');
    }, 5000);
  };

  const handleCall = (contactId: string) => {
    setCallStatus(contactId === 'mom' ? 'calling-mom' : 'calling-dad');
    const contactName = contactId === 'mom' ? 'Mom' : 'Dad';
    toast.info(`📞 Calling ${contactName}...`);
  };

  const handleEndCall = () => {
    setCallStatus('idle');
    toast.info('Call ended');
  };

  const handleShareLocation = () => {
    setIsLoadingLocation(true);
    toast.info('📍 Fetching GPS location...');
    
    setTimeout(() => {
      setIsLoadingLocation(false);
      setLocationShared(true);
      toast.success('✅ Live location shared successfully!');
    }, 2000);
  };

  return (
    <>
      <Toaster position="top-center" richColors />
      <FloatingAIChatbot isEmergency={true} />
      
      <div className="min-h-screen bg-[#F8FAFC] pb-24 relative overflow-hidden">
        {/* Animated Warning Gradients */}
        <motion.div 
          animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] right-[-20%] w-[70vw] h-[70vw] bg-gradient-to-bl from-[#EF233C]/20 to-transparent rounded-full blur-3xl mix-blend-multiply" 
        />
        <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-gradient-to-tr from-[#FFD166]/20 to-transparent rounded-full blur-3xl opacity-60 mix-blend-multiply" />

        <div className="max-w-lg mx-auto relative z-10">
          {/* Interactive Header */}
          <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="relative overflow-hidden bg-white/60 backdrop-blur-xl border-b border-white/40 p-8 pb-10 rounded-b-[40px] shadow-lg mb-6 group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#EF233C]/5 via-[#FF6B6B]/5 to-transparent" />
            
            <div className="relative z-10 flex items-center gap-4 mb-4">
              <motion.div 
                whileHover={{ rotate: 15, scale: 1.1 }}
                className="bg-white p-3.5 rounded-2xl shadow-[0_8px_30px_rgba(239,35,60,0.2)] border border-red-50 relative"
              >
                <motion.div 
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-[#EF233C]/10 rounded-2xl"
                />
                <Shield className="w-8 h-8 text-[#EF233C] relative z-10" />
              </motion.div>
              <div>
                <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Safety Center</h1>
                <p className="text-sm font-medium text-slate-500 mt-0.5">We've got your back</p>
              </div>
            </div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-white/80 backdrop-blur-md rounded-[20px] p-4 border border-white shadow-sm flex items-center gap-3 relative overflow-hidden mb-3"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#88BCA1]" />
              <Shield className="w-5 h-5 text-[#88BCA1]" />
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-800">Current Zone: School</p>
                <p className="text-[11px] text-[#88BCA1] font-bold">Safe Zone Active</p>
              </div>
              <div className="w-2 h-2 bg-[#88BCA1] rounded-full animate-pulse"></div>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-white/80 backdrop-blur-md rounded-[20px] p-4 border border-white shadow-sm flex items-center gap-3 relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#EF233C]" />
              <Activity className="w-5 h-5 text-[#EF233C]" />
              <div>
                <p className="text-sm font-bold text-slate-800">Emergency Protocol Ready</p>
                <p className="text-[11px] text-slate-500 font-medium">Your live location is secure</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="px-6 pb-6 space-y-6"
          >
            {/* Interactive SOS Button Area */}
            <motion.div variants={itemVariants} className="mb-8">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleSOSPress}
                className={`w-full bg-gradient-to-br from-[#EF233C] to-[#D90429] text-white rounded-[32px] p-6 shadow-[0_15px_40px_rgba(239,35,60,0.4)] flex items-center justify-between relative overflow-hidden group ${
                  sosStatus === 'activated' ? 'animate-pulse' : ''
                }`}
              >
                <motion.div 
                  className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PC9zdmc+')] opacity-50 group-hover:opacity-100 transition-opacity"
                />
                
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-white/10 skew-x-12 translate-x-10 group-hover:-translate-x-full transition-transform duration-1000 ease-in-out" />
                
                <div className="flex items-center gap-4 relative z-10">
                  <div className="bg-white/20 p-3 rounded-full backdrop-blur-sm border border-white/20">
                    <AlertCircle className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="font-extrabold text-xl tracking-tight">Slide for SOS</p>
                    <p className="text-xs font-medium opacity-90 mt-1">
                      {sosStatus === 'activated' ? 'Transmitting Alert...' : 'Tap to alert parents immediately'}
                    </p>
                  </div>
                </div>
                <div className="text-4xl relative z-10 drop-shadow-md">🚨</div>
              </motion.button>
            </motion.div>

            {/* Emergency Live Chat - Shows when SOS is activated */}
            <AnimatePresence>
              {sosStatus === 'activated' && (
                <EmergencyLiveChat currentUserRole="child" />
              )}
            </AnimatePresence>

            {/* Trusted Contacts Grid */}
            <motion.div variants={itemVariants} className={sosStatus === 'activated' ? 'mt-8' : ''}>
              <h3 className="text-slate-800 font-extrabold tracking-tight mb-4 flex items-center gap-2 text-lg">
                <motion.div 
                  whileHover={{ rotate: 15 }}
                  className="bg-gradient-to-br from-[#4CA1D9] to-[#3A86FF] p-1.5 rounded-xl shadow-md"
                >
                  <Phone className="w-4 h-4 text-white" />
                </motion.div>
                Trusted Contacts
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {emergencyContacts.map((contact) => (
                  <motion.div
                    key={contact.id}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleCall(contact.id)}
                    className="bg-white/60 backdrop-blur-xl rounded-[28px] p-4 shadow-sm border border-white/80 cursor-pointer group relative overflow-hidden"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${contact.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                    <div className="text-4xl mb-3 bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm border border-slate-50 group-hover:scale-110 transition-transform">
                      {contact.avatar}
                    </div>
                    <h4 className="text-slate-800 font-extrabold">{contact.name}</h4>
                    <p className="text-[10px] font-bold text-[#88BCA1] mt-0.5 uppercase tracking-wider">{contact.status}</p>
                    <div className={`mt-4 bg-gradient-to-r ${contact.color} px-3 py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-md opacity-90 group-hover:opacity-100`}>
                      <Phone className="w-4 h-4 text-white fill-white" />
                      <span className="text-xs font-bold text-white uppercase tracking-wider">Call</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Interactive Location Sharing */}
            <motion.div variants={itemVariants}>
              <h3 className="text-slate-800 font-extrabold tracking-tight mb-4 flex items-center gap-2 text-lg">
                <motion.div 
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="bg-gradient-to-br from-[#FFD166] to-[#FF9F1C] p-1.5 rounded-xl shadow-md"
                >
                  <MapPin className="w-4 h-4 text-white" />
                </motion.div>
                Live Location
              </h3>
              <div className="bg-white/60 backdrop-blur-xl rounded-[32px] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-white/80">
                <div className="bg-slate-200 rounded-[24px] h-48 mb-5 relative overflow-hidden group">
                  {/* Dynamic Interactive Map Background */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80")' }}
                  >
                    <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]" />
                  </div>
                  
                  <div className="relative z-10 h-full flex flex-col items-center justify-center">
                    <motion.div
                      className="bg-gradient-to-br from-[#EF233C] to-[#D90429] w-14 h-14 rounded-full flex items-center justify-center shadow-lg border-4 border-white cursor-pointer"
                      animate={locationShared ? { scale: [1, 1.1, 1], boxShadow: ["0 0 0 0 rgba(239,35,60,0.4)", "0 0 0 15px rgba(239,35,60,0)"] } : {}}
                      whileHover={{ scale: 1.1 }}
                      transition={locationShared ? { duration: 2, repeat: Infinity } : {}}
                    >
                      <MapPin className="w-6 h-6 text-white" />
                    </motion.div>
                    <div className="mt-3 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full shadow-sm border border-white">
                      <p className="text-slate-800 font-bold text-sm">Al Hafa Street</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-2">
                    <div className="flex items-center gap-3">
                      <div className="bg-slate-100 p-2 rounded-xl">
                        <Navigation className="w-5 h-5 text-slate-500" />
                      </div>
                      <span className="text-sm font-extrabold text-slate-700">Location Broadcasting</span>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setLocationShared(!locationShared)}
                      className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                        locationShared ? 'bg-[#88BCA1]' : 'bg-slate-200'
                      }`}
                    >
                      <motion.div 
                        className="absolute top-1 bottom-1 w-6 bg-white rounded-full shadow-sm"
                        animate={{ left: locationShared ? 'calc(100% - 28px)' : '4px' }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    </motion.button>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleShareLocation}
                    disabled={isLoadingLocation}
                    className="w-full bg-slate-800 text-white py-4 rounded-2xl flex items-center justify-center gap-2 disabled:opacity-70 font-extrabold shadow-lg hover:shadow-xl transition-all"
                  >
                    {isLoadingLocation ? (
                      <>
                        <motion.div
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        />
                        <span>Connecting to GPS...</span>
                      </>
                    ) : (
                      <>
                        <MapPin className="w-5 h-5" />
                        <span>Send Exact Location Now</span>
                      </>
                    )}
                  </motion.button>

                  <AnimatePresence>
                    {locationShared && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="bg-[#88BCA1]/10 rounded-[20px] p-4 border border-[#88BCA1]/20"
                      >
                        <div className="flex items-center gap-3">
                          <motion.div 
                            animate={{ opacity: [1, 0.5, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-2 h-2 bg-[#88BCA1] rounded-full"
                          />
                          <span className="text-sm font-bold text-[#6D9B81]">Live location active & sharing</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* Nearby Safe Zones */}
            <motion.div variants={itemVariants}>
              <h3 className="text-slate-800 font-extrabold tracking-tight mb-4 flex items-center gap-2 text-lg">
                <div className="bg-gradient-to-br from-[#88BCA1] to-[#6D9B81] p-1.5 rounded-xl shadow-md">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                Nearby Safe Zones
              </h3>
              <div className="space-y-3">
                {nearbyServices.map((service, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="bg-white/60 backdrop-blur-xl rounded-[24px] p-4 shadow-sm border border-white/80 cursor-pointer flex items-center gap-4 group"
                  >
                    <div className={`text-2xl bg-gradient-to-br ${service.color} w-12 h-12 rounded-[20px] flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform`}>
                      {service.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-slate-800 font-bold">{service.name}</h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[11px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-lg flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {service.distance}
                        </span>
                        <span className="text-[11px] font-bold text-[#88BCA1] bg-[#88BCA1]/10 px-2 py-0.5 rounded-lg flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {service.time}
                        </span>
                      </div>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toast.info(`📞 Calling ${service.name}...`)}
                      className="bg-slate-50 p-3 rounded-xl border border-slate-100 group-hover:bg-[#4CA1D9] group-hover:text-white transition-colors"
                    >
                      <Phone className="w-5 h-5" />
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <BottomNavbar activeTab="emergency" onTabChange={onTabChange} />
        </div>
      </div>

      {/* Extreme Call Screen Overlay */}
      <AnimatePresence>
        {callStatus !== 'idle' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900 z-[100] flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Animated Call Background */}
            <motion.div 
              animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute inset-0 bg-gradient-to-br ${callStatus === 'calling-mom' ? 'from-[#4CA1D9]' : 'from-[#88BCA1]'} to-transparent rounded-full blur-[100px]`}
            />

            <motion.div
              initial={{ scale: 0, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0, y: 50 }}
              className="text-center relative z-10 w-full px-8"
            >
              <motion.div
                className={`w-32 h-32 rounded-[40px] bg-gradient-to-br ${callStatus === 'calling-mom' ? 'from-[#4CA1D9] to-[#3A86FF]' : 'from-[#88BCA1] to-[#6D9B81]'} flex items-center justify-center mx-auto mb-8 shadow-2xl border-4 border-white/20`}
                animate={{
                  scale: [1, 1.1, 1],
                  boxShadow: ["0 0 0 0 rgba(255,255,255,0.4)", "0 0 0 20px rgba(255,255,255,0)"]
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <div className="text-6xl drop-shadow-lg">
                  {callStatus === 'calling-mom' ? '👩' : '👨'}
                </div>
              </motion.div>
              
              <h2 className="text-white text-3xl font-extrabold mb-2 tracking-tight">
                Calling {callStatus === 'calling-mom' ? 'Mom' : 'Dad'}...
              </h2>
              <p className="text-white/60 font-bold tracking-widest text-sm mb-12">
                {callStatus === 'calling-mom' ? '+968 9123 4567' : '+968 9123 4568'}
              </p>
              
              <div className="flex items-center justify-center gap-4 mb-16">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-3 h-3 bg-white rounded-full"
                    animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleEndCall}
                className="bg-[#EF233C] text-white px-10 py-5 rounded-[24px] flex items-center justify-center gap-3 mx-auto shadow-[0_10px_30px_rgba(239,35,60,0.4)] font-extrabold tracking-wider w-full max-w-xs"
              >
                <div className="bg-white/20 p-2 rounded-full">
                  <X className="w-5 h-5" />
                </div>
                END CALL
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}