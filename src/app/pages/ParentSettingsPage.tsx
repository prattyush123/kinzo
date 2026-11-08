import { accountStore } from "../../auth/account";
import { ArrowLeft, User, Mail, Phone, MapPin, Heart, AlertCircle, Save, Edit2, UserPlus, Shield, Bell, LogOut, Loader2, Link as LinkIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { ParentBottomNavbar } from '../components/ParentBottomNavbar';
import { parentProfile, childProfile, davidProfile, learningData } from '../data/davidData';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Input } from '../components/ui/input';
import { toast } from 'sonner';
import { Toaster } from '../components/ui/sonner';
import { projectId, publicAnonKey } from "../utils/supabase/info";

interface ParentSettingsPageProps {
  onTabChange: (tab: string) => void;
  onBack: () => void;
  onLogout: () => void;
}

export function ParentSettingsPage({ onTabChange, onBack, onLogout }: ParentSettingsPageProps) {
  const [editingParent, setEditingParent] = useState(false);
  const [editingChild, setEditingChild] = useState(false);

  const [parentData, setParentData] = useState(parentProfile);
  const [childData, setChildData] = useState(childProfile);
  const [isLinking, setIsLinking] = useState(false);
  const [inviteCode, setInviteCode] = useState("");

  useEffect(() => {
    const fetchLinkedChild = async () => {
      try {
        const storedUser = accountStore.getItem("kinzo_current_user");
        if (!storedUser) return;
        const user = JSON.parse(storedUser);
        if (!user.id) return;
        
        const kvApi = async (key: string) => {
          try {
            const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
              method: "POST",
              headers: { "Content-Type": "application/json", Authorization: `Bearer ${publicAnonKey}` },
              body: JSON.stringify({ action: 'get', key }),
            });
            if (res.ok) {
              return res.json();
            }
            return { value: null };
          } catch (e) {
            return { value: null };
          }
        };

        const parentRes = await kvApi(`connection_parent:${user.id}`);
        if (parentRes.value && Array.isArray(parentRes.value) && parentRes.value.length > 0) {
          const childId = parentRes.value[0];
          const childRes = await kvApi(`child_profile:${childId}`);
          if (childRes.value) {
            setChildData(prev => ({
              ...prev,
              name: childRes.value.name || prev.name,
              grade: childRes.value.grade || prev.grade,
            }));
          }
        }
      } catch (err) {
        console.log("Using default settings data");
      }
    };
    fetchLinkedChild();
  }, []);

  const handleLinkChild = async () => {
    if (!inviteCode || inviteCode.length < 6) {
      toast.error("Please enter a valid 6-character code.");
      return;
    }

    setIsLinking(true);
    try {
      const storedUser = accountStore.getItem("kinzo_current_user");
      if (!storedUser) throw new Error("No user");
      const user = JSON.parse(storedUser);
      if (!user.id) throw new Error("No user ID");

      const code = inviteCode.trim().toUpperCase();

      const kvApi = async (action: 'get' | 'set', key: string, value?: any) => {
        try {
          const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${publicAnonKey}` },
            body: JSON.stringify({ action, key, value }),
          });
          if (res.ok) {
            return res.json();
          }
          return { value: null };
        } catch (e) {
          throw new Error("Service unavailable");
        }
      };

      const data = await kvApi('get', `child_code:${code}`);
      const childId = data.value;

      if (!childId) {
        toast.error("Invalid invite code. Please check and try again.");
        setIsLinking(false);
        return;
      }

      await kvApi('set', `connection_child:${childId}`, user.id);

      const parentData = await kvApi('get', `connection_parent:${user.id}`);
      const children = parentData.value || [];
      if (!children.includes(childId)) {
        children.push(childId);
        await kvApi('set', `connection_parent:${user.id}`, children);
      }

      toast.success("Successfully linked to child account!");
      setInviteCode("");

      // Refresh child data
      const childProfileData = await kvApi('get', `child_profile:${childId}`);
      if (childProfileData.value) {
        setChildData(prev => ({
          ...prev,
          name: childProfileData.value.name || prev.name,
          grade: childProfileData.value.grade || prev.grade,
        }));
      }

    } catch (err) {
      console.log("Account linking service unavailable");
      toast.error("Failed to link accounts. Please try again.");
    } finally {
      setIsLinking(false);
    }
  };

  const handleSaveParentProfile = () => {
    setEditingParent(false);
    toast.success('✅ Parent Profile Updated!');
  };

  const handleSaveChildProfile = () => {
    setEditingChild(false);
    toast.success('✅ Child Profile Updated! Changes synced to David\'s app.');
  };

  const handleLogoutConfirm = () => {
    toast.success('👋 Logged out successfully');
    setTimeout(() => {
      onLogout();
    }, 1000);
  };

  return (
    <>
      <Toaster position="top-center" richColors />
      <div className="min-h-screen bg-gradient-to-br from-[#F0F9FF] via-[#F0FDF4] to-[#FFFBEB] pb-24">
        <div className="max-w-lg mx-auto">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#B4A7D6] to-[#5EB8F5] p-6">
            <div className="flex items-center gap-3 mb-4">
              <button
                onClick={onBack}
                className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-all"
              >
                <ArrowLeft className="w-5 h-5 text-white" />
              </button>
              <div className="flex-1">
                <h1 className="text-white">Profile & Settings</h1>
                <p className="text-white/90 text-sm mt-1">Manage accounts and preferences</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-5">
            {/* Parent Profile */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-800 flex items-center gap-2">
                  <User className="w-5 h-5 text-[#5EB8F5]" />
                  Parent Profile
                </h3>
                {!editingParent ? (
                  <button
                    onClick={() => setEditingParent(true)}
                    className="flex items-center gap-2 bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] text-white px-3 py-1 rounded-xl text-sm"
                  >
                    <Edit2 className="w-3 h-3" />
                    Edit
                  </button>
                ) : (
                  <button
                    onClick={handleSaveParentProfile}
                    className="flex items-center gap-2 bg-[#A8E6CF] text-white px-3 py-1 rounded-xl text-sm"
                  >
                    <Save className="w-3 h-3" />
                    Save
                  </button>
                )}
              </div>

              <div className="flex items-center gap-4 mb-4">
                <Avatar className="h-20 w-20 border-4 border-[#5EB8F5]/20">
                  <AvatarImage src={parentData.avatar} />
                  <AvatarFallback>SJ</AvatarFallback>
                </Avatar>
                {editingParent && (
                  <button className="text-xs text-[#5EB8F5]">Change Photo</button>
                )}
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Full Name</label>
                  {editingParent ? (
                    <Input
                      value={parentData.name}
                      onChange={(e) => setParentData({ ...parentData, name: e.target.value })}
                      className="w-full"
                    />
                  ) : (
                    <p className="text-sm text-gray-800">{parentData.name}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Email</label>
                  {editingParent ? (
                    <Input
                      value={parentData.email}
                      onChange={(e) => setParentData({ ...parentData, email: e.target.value })}
                      type="email"
                      className="w-full"
                    />
                  ) : (
                    <p className="text-sm text-gray-800">{parentData.email}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Phone</label>
                  {editingParent ? (
                    <Input
                      value={parentData.phone}
                      onChange={(e) => setParentData({ ...parentData, phone: e.target.value })}
                      type="tel"
                      className="w-full"
                    />
                  ) : (
                    <p className="text-sm text-gray-800">{parentData.phone}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Relationship</label>
                  {editingParent ? (
                    <Input
                      value={parentData.relationship}
                      onChange={(e) => setParentData({ ...parentData, relationship: e.target.value })}
                      className="w-full"
                    />
                  ) : (
                    <p className="text-sm text-gray-800">{parentData.relationship}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Occupation</label>
                  {editingParent ? (
                    <Input
                      value={parentData.occupation}
                      onChange={(e) => setParentData({ ...parentData, occupation: e.target.value })}
                      className="w-full"
                    />
                  ) : (
                    <p className="text-sm text-gray-800">{parentData.occupation}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Link Child Account */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <LinkIcon className="w-5 h-5 text-[#88CFA3]" />
                <h3 className="text-gray-800 font-medium">Link a Child Account</h3>
              </div>
              <p className="text-sm text-gray-500 mb-4">Enter the 6-digit code from your child's app to link their account and track their progress.</p>
              <div className="flex gap-2">
                <Input
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                  placeholder="e.g. A1B2C3"
                  maxLength={6}
                  className="font-mono uppercase tracking-widest text-center"
                />
                <button
                  onClick={handleLinkChild}
                  disabled={isLinking || inviteCode.length < 6}
                  className="bg-gradient-to-r from-[#A8E6CF] to-[#6EB88D] text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center justify-center min-w-[100px] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLinking ? <Loader2 className="w-4 h-4 animate-spin" /> : "Link"}
                </button>
              </div>
            </div>

            {/* Child Profile */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-800 flex items-center gap-2">
                  <User className="w-5 h-5 text-[#A8E6CF]" />
                  Child Profile - {childData.name}
                </h3>
                {!editingChild ? (
                  <button
                    onClick={() => setEditingChild(true)}
                    className="flex items-center gap-2 bg-gradient-to-r from-[#A8E6CF] to-[#5EB8F5] text-white px-3 py-1 rounded-xl text-sm"
                  >
                    <Edit2 className="w-3 h-3" />
                    Edit
                  </button>
                ) : (
                  <button
                    onClick={handleSaveChildProfile}
                    className="flex items-center gap-2 bg-[#A8E6CF] text-white px-3 py-1 rounded-xl text-sm"
                  >
                    <Save className="w-3 h-3" />
                    Save
                  </button>
                )}
              </div>

              <div className="flex items-center gap-4 mb-4">
                <Avatar className="h-20 w-20 border-4 border-[#A8E6CF]/20">
                  <AvatarImage src={childData.avatar} />
                  <AvatarFallback>DJ</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className={`w-2 h-2 rounded-full ${
                      davidProfile.status === 'active' ? 'bg-[#A8E6CF]' : 'bg-gray-400'
                    } animate-pulse`} />
                    <span className="text-xs text-gray-500">Currently Active</span>
                  </div>
                  <p className="text-xs text-gray-500">📍 {davidProfile.location}</p>
                  <p className="text-xs text-gray-500 mt-1">🔥 {learningData.focusPoints} Focus Points</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Name</label>
                  {editingChild ? (
                    <Input
                      value={childData.name}
                      onChange={(e) => setChildData({ ...childData, name: e.target.value })}
                      className="w-full"
                    />
                  ) : (
                    <p className="text-sm text-gray-800">{childData.name}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Age</label>
                  {editingChild ? (
                    <Input
                      value={childData.age}
                      onChange={(e) => setChildData({ ...childData, age: parseInt(e.target.value) })}
                      type="number"
                      className="w-full"
                    />
                  ) : (
                    <p className="text-sm text-gray-800">{childData.age} years</p>
                  )}
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Grade</label>
                  {editingChild ? (
                    <Input
                      value={childData.grade}
                      onChange={(e) => setChildData({ ...childData, grade: e.target.value })}
                      className="w-full"
                    />
                  ) : (
                    <p className="text-sm text-gray-800">{childData.grade}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Blood Group</label>
                  {editingChild ? (
                    <Input
                      value={childData.bloodGroup}
                      onChange={(e) => setChildData({ ...childData, bloodGroup: e.target.value })}
                      className="w-full"
                    />
                  ) : (
                    <p className="text-sm text-gray-800">{childData.bloodGroup}</p>
                  )}
                </div>
              </div>

              <div className="mt-3">
                <label className="text-xs text-gray-500 mb-1 block">School</label>
                {editingChild ? (
                  <Input
                    value={childData.school}
                    onChange={(e) => setChildData({ ...childData, school: e.target.value })}
                    className="w-full"
                  />
                ) : (
                  <p className="text-sm text-gray-800">{childData.school}</p>
                )}
              </div>

              <div className="mt-3">
                <label className="text-xs text-gray-500 mb-1 block">Allergies</label>
                {editingChild ? (
                  <Input
                    value={childData.allergies}
                    onChange={(e) => setChildData({ ...childData, allergies: e.target.value })}
                    className="w-full"
                  />
                ) : (
                  <p className="text-sm text-gray-800">{childData.allergies}</p>
                )}
              </div>

              <div className="mt-3">
                <label className="text-xs text-gray-500 mb-1 block">Medical Conditions</label>
                {editingChild ? (
                  <Input
                    value={childData.medicalConditions}
                    onChange={(e) => setChildData({ ...childData, medicalConditions: e.target.value })}
                    className="w-full"
                  />
                ) : (
                  <p className="text-sm text-gray-800">{childData.medicalConditions}</p>
                )}
              </div>
            </div>

            {/* Emergency Contacts */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-800 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-[#FF6B6B]" />
                  Emergency Contacts
                </h3>
                <button className="text-xs text-[#5EB8F5] flex items-center gap-1">
                  <UserPlus className="w-3 h-3" />
                  Add
                </button>
              </div>

              <div className="space-y-2">
                {childData.emergencyContacts.map((contact, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm text-gray-800">{contact.name}</p>
                      {contact.primary && (
                        <span className="text-xs bg-[#FF6B6B] text-white px-2 py-0.5 rounded-full">
                          Primary
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-600">{contact.phone}</p>
                    <p className="text-xs text-gray-500">{contact.relation}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Summary */}
            <div className="bg-gradient-to-br from-[#5EB8F5]/10 to-[#A8E6CF]/10 rounded-[20px] p-5">
              <h4 className="text-gray-800 mb-3">David's Current Activity</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-3 rounded-xl">
                  <MapPin className="w-5 h-5 text-[#FF6B6B] mb-2" />
                  <p className="text-xs text-gray-500">Last Location</p>
                  <p className="text-sm text-gray-800 mt-1">Salalah, Oman</p>
                  <p className="text-xs text-gray-500">{davidProfile.lastUpdated}</p>
                </div>
                <div className="bg-white p-3 rounded-xl">
                  <Shield className="w-5 h-5 text-[#A8E6CF] mb-2" />
                  <p className="text-xs text-gray-500">Online Status</p>
                  <p className="text-sm text-gray-800 mt-1 capitalize">{davidProfile.status}</p>
                  <p className="text-xs text-gray-500">Safe Zone</p>
                </div>
              </div>
            </div>

            {/* App Settings */}
            <div className="bg-white rounded-[20px] p-5 shadow-lg">
              <h3 className="text-gray-800 mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#5EB8F5]" />
                App Settings
              </h3>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Bell className="w-5 h-5 text-gray-600" />
                    <div>
                      <p className="text-sm text-gray-800">Notifications</p>
                      <p className="text-xs text-gray-500">Alerts & reminders</p>
                    </div>
                  </div>
                  <button className="text-xs text-[#5EB8F5]">Configure</button>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-gray-600" />
                    <div>
                      <p className="text-sm text-gray-800">Privacy & Security</p>
                      <p className="text-xs text-gray-500">Manage data & permissions</p>
                    </div>
                  </div>
                  <button className="text-xs text-[#5EB8F5]">Manage</button>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-gray-600" />
                    <div>
                      <p className="text-sm text-gray-800">Multi-Guardian Access</p>
                      <p className="text-xs text-gray-500">Add secondary parent</p>
                    </div>
                  </div>
                  <button className="text-xs text-[#5EB8F5]">Add</button>
                </div>
              </div>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogoutConfirm}
              className="w-full bg-gradient-to-r from-[#FF6B6B] to-[#FF8E8E] text-white p-4 rounded-[20px] flex items-center justify-center gap-2 shadow-lg"
            >
              <LogOut className="w-5 h-5" />
              Logout from Parent Dashboard
            </button>
          </div>

          {/* Bottom Navigation */}
          <ParentBottomNavbar activeTab="parent-settings" onTabChange={onTabChange} />
        </div>
      </div>
    </>
  );
}
