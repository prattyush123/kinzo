import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Toaster } from "./components/ui/sonner";
import { projectId, publicAnonKey } from "./utils/supabase/info";
import { supabase } from "./utils/supabase/client";
import { FloatingAIChatbot } from "./components/FloatingAIChatbot";
import { SOSButton } from "./components/SOSButton";
import {
  NotificationSystem,
  useNotifications,
} from "./components/NotificationSystem";
import { ERPProvider } from "./contexts/ERPContext";
import { LoginPage } from "./pages/LoginPage";
import { ParentDashboard } from "./pages/ParentDashboard";
import { ParentCommunityPage } from "./pages/ParentCommunityPage";
import { AIStudyPlannerPage } from "./pages/AIStudyPlannerPage";
import { GrowthTimelinePage } from "./pages/GrowthTimelinePage";
import { SkillDetailPage } from "./pages/SkillDetailPage";
import { SubjectDetailPage } from "./pages/SubjectDetailPage";
import { CourseDetailPage } from "./pages/CourseDetailPage";
import { GreetingBanner } from "./components/GreetingBanner";
import { QuickStats } from "./components/QuickStats";
import { DreamToSkillCard } from "./components/DreamToSkillCard";
import { ScreenTimeCard } from "./components/ScreenTimeCard";
import { TimetableCard } from "./components/TimetableCard";
import { HealthChartCard } from "./components/HealthChartCard";
import { FocusTracker } from "./components/FocusTracker";
import { BottomNavbar } from "./components/BottomNavbar";
import { DreamToSkillPage } from "./pages/DreamToSkillPage";
import { ScreenTimePage } from "./pages/ScreenTimePage";
import { TimetablePage } from "./pages/TimetablePage";
import { HealthChartPage } from "./pages/HealthChartPage";
import { FocusTrackerPage } from "./pages/FocusTrackerPage";
import { LearningPage } from "./pages/LearningPage";
import { HealthPage } from "./pages/HealthPage";
import { EmergencyPage } from "./pages/EmergencyPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ERPPage } from "./pages/ERPPage";
import { AttendancePage } from "./pages/AttendancePage";
import { AcademicsPage } from "./pages/AcademicsPage";
import { ActivitiesPage } from "./pages/ActivitiesPage";
import { TeacherChatPage } from "./pages/TeacherChatPage";
import { AccountLinkingPage } from "./pages/AccountLinkingPage";
import { LearningProvider, useLearning } from "./contexts/LearningContext";
import { AdminDashboard } from "./pages/AdminDashboard";
import { ChildAIChatPage } from "./pages/ChildAIChatPage";
import { OfflineIndicator } from "./components/OfflineIndicator";
import { StudyRoomPage } from "./pages/StudyRoomPage";
import { AssignmentsPage } from "./pages/AssignmentsPage";
import { LiveLocationPage } from "./pages/LiveLocationPage";
import { ReportCardPage } from "./pages/ReportCardPage";
import { AnalyticsDashboard } from "./pages/AnalyticsDashboard";
import { AdminPluginSettings } from "./pages/AdminPluginSettings";

type Page =
  | "home"
  | "learning"
  | "erp"
  | "attendance"
  | "academics"
  | "activities"
  | "teacherchat"
  | "health"
  | "emergency"
  | "profile"
  | "dreamtoskill"
  | "screentime"
  | "timetable"
  | "healthchart"
  | "focustracker"
  | "skilldetail"
  | "subjectdetail"
  | "coursedetail"
  | "child-ai-chat"
  | "parent-community"
  | "ai-study-planner"
  | "growth-timeline"
  | "studyroom"
  | "assignments"
  | "livelocation"
  | "reportcard"
  | "analytics"
  | "plugins";

type UserRole = "child" | "parent" | "admin" | null;

export default function App() {
  return (
    <ERPProvider>
      <LearningProvider>
        <OfflineIndicator />
        <MainApp />
      </LearningProvider>
    </ERPProvider>
  );
}

function MainApp() {
  const { subjects, toggleLessonComplete } = useLearning();
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(null);
  const [currentUserName, setCurrentUserName] = useState<string | null>(null);
  const [isLinked, setIsLinked] = useState<boolean | null>(null);
  const [skipLinking, setSkipLinking] = useState<boolean>(false);
  const [selectedSkill, setSelectedSkill] = useState<any>(null);
  const [selectedSubjectId, setSelectedSubjectId] = useState<
    string | null
  >(null);
  const [selectedCourseId, setSelectedCourseId] = useState<
    string | null
  >(null);
  const [selectedTeacher, setSelectedTeacher] = useState<any>(null);

  const {
    notifications,
    addNotification,
    dismissNotification,
  } = useNotifications();

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  // Handle AI Chat Navigation Event
  useEffect(() => {
    const handleOpenChat = () => {
      if (userRole === 'child') {
        setCurrentPage('child-ai-chat');
      }
    };
    window.addEventListener('open-ai-chat', handleOpenChat);
    return () => window.removeEventListener('open-ai-chat', handleOpenChat);
  }, [userRole]);

  // Load auth state on mount
  useEffect(() => {
    const role = new URLSearchParams(location.search).get('role') === 'parent' ? 'parent' : 'child';
    const user = { role, name: role === 'parent' ? 'Demo Parent' : 'Alex', id: 'demo-' + role, email: role + '@example.test' };
    localStorage.setItem('kinzo_current_user', JSON.stringify(user));
    setUserRole(role); setCurrentUserId(user.id); setCurrentUserEmail(user.email); setCurrentUserName(user.name); setSkipLinking(true);
  }, []);

  useEffect(() => {
    if (!currentUserId || !userRole) return;

    const checkConnection = async () => {
      try {
        const res = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ action: "get", key: userRole === "child" ? `connection_child:${currentUserId}` : `connection_parent:${currentUserId}` }),
        });

        if (res.ok) {
          const data = await res.json();

          if (userRole === "child") {
            setIsLinked(!!data.value);
          } else {
            setIsLinked(!!(data.value && Array.isArray(data.value) && data.value.length > 0));
          }
        } else {
          console.log("Connection check unavailable");
          setIsLinked(false);
        }
      } catch (e) {
        // Silently default to unlinked state if service unavailable
        console.log("Using default connection state");
        setIsLinked(false);
      }
    };
    checkConnection();
  }, [currentUserId, userRole]);

  // Smart Reminder Engine - Predictive Dynamic Scheduling
  useEffect(() => {
    if (userRole !== "child") return;

    const generateSmartReminders = () => {
      const now = new Date();
      const hour = now.getHours();
      
      const reminders = [];
      
      if (hour >= 14 && hour < 17) {
        reminders.push({
          delay: 15000,
          type: "study" as const,
          title: "🧠 Smart Reminder: Peak Focus",
          message: "You usually focus best at this time. Let's tackle that Math assignment!",
        });
      }

      reminders.push(
        {
          delay: 35000,
          type: "achievement" as const,
          title: "🌟 AI Study Planner",
          message: "Based on your progress, you're 2 days ahead of schedule! Keep it up.",
        },
        {
          delay: 60000,
          type: "warning" as const,
          title: "⚠️ Ergonomics Alert",
          message: "You've been studying for a while. Let's do a 2-minute stretch.",
        },
        {
          delay: 90000,
          type: "info" as const,
          title: "💧 Health sync",
          message: "Hydration check: Grab a glass of water to keep your brain active!",
        }
      );

      return reminders;
    };

    const notificationSchedule = generateSmartReminders();

    const timers = notificationSchedule.map(
      ({ delay, type, title, message }) =>
        setTimeout(
          () =>
            addNotification({
              type,
              title,
              message,
              duration: 8000,
            }),
          delay,
        ),
    );

    return () => timers.forEach(clearTimeout);
  }, [userRole]);

  const handleLogin = (role: UserRole, email: string, name?: string, id?: string) => {
    setUserRole(role);
    setCurrentUserEmail(email);
    if (id) setCurrentUserId(id);
    if (name) setCurrentUserName(name);
    localStorage.setItem("kinzo_current_user", JSON.stringify({ role, email, name, id }));
    setCurrentPage("home");
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUserRole(null);
    setCurrentUserId(null);
    setCurrentUserEmail(null);
    localStorage.removeItem("kinzo_current_user");
    setCurrentPage("home");
  };

  const handleTabChange = (tab: string) => {
    setCurrentPage(tab as Page);
  };

  const navigateToHome = () => setCurrentPage("home");

  const handleNavigateToSkill = (skill: any) => {
    setSelectedSkill(skill);
    setCurrentPage("skilldetail");
  };

  const handleNavigateToSubject = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    setCurrentPage("subjectdetail");
  };

  const handleNavigateToCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    setCurrentPage("coursedetail");
  };

  const handleLessonComplete = (lessonId: string) => {
    if (selectedSubjectId && selectedCourseId) {
      toggleLessonComplete(selectedSubjectId, selectedCourseId, lessonId);
    }
  };

  // Show login page if not logged in
  if (!userRole) {
    return <LoginPage onLogin={handleLogin as any} />;
  }

  // Show account linking page if not linked and not skipped (only for child/parent)
  if (isLinked === false && !skipLinking && currentUserId && (userRole === 'child' || userRole === 'parent')) {
    return (
      <AccountLinkingPage 
        userId={currentUserId} 
        userRole={userRole as "child" | "parent"} 
        userName={currentUserName}
        userEmail={currentUserEmail}
        onLinked={() => setIsLinked(true)} 
        onSkip={() => setSkipLinking(true)} 
      />
    );
  }

  return (
    <>
      {userRole === 'child' && <SOSButton />}
      {renderContent()}
    </>
  );

  function renderContent() {
    // Admin Dashboard
    if (userRole === "admin") {
      if (currentPage === "analytics") {
        return <AnalyticsDashboard onBack={() => setCurrentPage("home")} />;
      }
      if (currentPage === "plugins") {
        return <AdminPluginSettings onBack={() => setCurrentPage("home")} />;
      }
      return (
        <AdminDashboard
          onLogout={handleLogout}
          userName={currentUserName}
          userId={currentUserId}
          onNavigateToAnalytics={() => setCurrentPage("analytics")}
          onNavigateToPlugins={() => setCurrentPage("plugins")}
        />
      );
    }

    // Parent Dashboard
    if (userRole === "parent") {
      if (currentPage === "livelocation") {
        return <LiveLocationPage onBack={() => setCurrentPage("home")} childName={currentUserName || "Child"} />;
      }
      if (currentPage === "reportcard") {
        return <ReportCardPage onBack={() => setCurrentPage("home")} userName={currentUserName || "Child"} />;
      }
      return (
        <ParentDashboard
          onTabChange={handleTabChange}
          onLogout={handleLogout}
          userName={currentUserName}
          onNavigateToLocation={() => setCurrentPage("livelocation")}
          onNavigateToReportCard={() => setCurrentPage("reportcard")}
        />
      );
    }

    // Child Dashboard (existing functionality)

    // Subject Detail Page
    if (currentPage === "subjectdetail" && selectedSubjectId) {
      const subject = subjects.find(
        (s) => s.id === selectedSubjectId,
      );
      if (!subject) {
        setCurrentPage("learning");
        return null;
      }

      return (
        <>
          <FloatingAIChatbot onClick={() => setCurrentPage("child-ai-chat")} />
          <NotificationSystem
            notifications={notifications}
            onDismiss={dismissNotification}
          />
          <motion.div
            key="subjectdetail"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <SubjectDetailPage
              subject={subject}
              onBack={() => setCurrentPage("learning")}
              onCourseClick={handleNavigateToCourse}
            />
          </motion.div>
        </>
      );
    }

    // Course Detail Page
    if (
      currentPage === "coursedetail" &&
      selectedSubjectId &&
      selectedCourseId
    ) {
      const subject = subjects.find(
        (s) => s.id === selectedSubjectId,
      );
      const course = subject?.courses.find(
        (c) => c.id === selectedCourseId,
      );

      if (!subject || !course) {
        setCurrentPage("subjectdetail");
        return null;
      }

      return (
        <>
          <FloatingAIChatbot />
          <NotificationSystem
            notifications={notifications}
            onDismiss={dismissNotification}
          />
          <motion.div
            key="coursedetail"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <CourseDetailPage
              course={course}
              subjectId={subject.id}
              subjectName={subject.name}
              subjectColor={subject.color}
              onBack={() => setCurrentPage("subjectdetail")}
              onLessonComplete={handleLessonComplete}
            />
          </motion.div>
        </>
      );
    }

    // Skill Detail Page (legacy - kept for backward compatibility)
    if (currentPage === "skilldetail" && selectedSkill) {
      return (
        <motion.div
          key="skilldetail"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.3 }}
        >
          <SkillDetailPage
            skill={selectedSkill}
            onBack={() => setCurrentPage("learning")}
          />
        </motion.div>
      );
    }

    // Detail pages (with back button)
    if (currentPage === "dreamtoskill") {
      return (
        <>
          <Toaster position="top-center" richColors />
          <FloatingAIChatbot />
          <NotificationSystem
            notifications={notifications}
            onDismiss={dismissNotification}
          />
          <motion.div
            key="dreamtoskill"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <DreamToSkillPage onBack={navigateToHome} />
          </motion.div>
        </>
      );
    }

    if (currentPage === "screentime") {
      return (
        <motion.div
          key="screentime"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.3 }}
        >
          <ScreenTimePage onBack={navigateToHome} />
        </motion.div>
      );
    }

    if (currentPage === "child-ai-chat") {
      return (
        <motion.div
          key="child-ai-chat"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.3 }}
        >
          <ChildAIChatPage onBack={navigateToHome} userName={currentUserName} />
        </motion.div>
      );
    }

    if (currentPage === "parent-community") {
      return (
        <motion.div
          key="parent-community"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.3 }}
        >
          <ParentCommunityPage onBack={navigateToHome} />
        </motion.div>
      );
    }

    if (currentPage === "ai-study-planner") {
      return (
        <motion.div
          key="ai-study-planner"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.3 }}
        >
          <AIStudyPlannerPage 
            onBack={navigateToHome} 
            onViewWeeklyPlan={() => setCurrentPage("timetable")}
          />
        </motion.div>
      );
    }

    if (currentPage === "growth-timeline") {
      return (
        <motion.div
          key="growth-timeline"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.3 }}
        >
          <GrowthTimelinePage onBack={navigateToHome} />
        </motion.div>
      );
    }

    if (currentPage === "timetable") {
      return (
        <>
          <Toaster position="top-center" richColors />
          <motion.div
            key="timetable"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <TimetablePage onBack={navigateToHome} />
          </motion.div>
        </>
      );
    }

    if (currentPage === "healthchart") {
      return (
        <motion.div
          key="healthchart"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.3 }}
        >
          <HealthChartPage onBack={navigateToHome} />
        </motion.div>
      );
    }

    if (currentPage === "focustracker") {
      return (
        <motion.div
          key="focustracker"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.3 }}
        >
          <FocusTrackerPage onBack={navigateToHome} />
        </motion.div>
      );
    }

    // Main tab pages (accessed via bottom navbar)
    if (currentPage === "learning") {
      return (
        <>
          <FloatingAIChatbot onClick={() => setCurrentPage("child-ai-chat")} />
          <NotificationSystem
            notifications={notifications}
            onDismiss={dismissNotification}
          />
          <motion.div
            key="learning"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <LearningPage
              onTabChange={handleTabChange}
              onNavigateToDreamToSkill={() =>
                setCurrentPage("dreamtoskill")
              }
              onNavigateToSubject={handleNavigateToSubject}
            />
          </motion.div>
        </>
      );
    }

    if (currentPage === "erp") {
      return (
        <>
          <FloatingAIChatbot onClick={() => setCurrentPage("child-ai-chat")} />
          <NotificationSystem
            notifications={notifications}
            onDismiss={dismissNotification}
          />
          <motion.div
            key="erp"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ERPPage
              onTabChange={handleTabChange}
              onNavigateToAttendance={() => setCurrentPage("attendance")}
              onNavigateToAcademics={() => setCurrentPage("academics")}
              onNavigateToActivities={() => setCurrentPage("activities")}
              onNavigateToChat={(teacher) => {
                setSelectedTeacher(teacher);
                setCurrentPage("teacherchat");
              }}
              onNavigateToAssignments={() => setCurrentPage("assignments")}
            />
          </motion.div>
        </>
      );
    }

    if (currentPage === "attendance") {
      return (
        <motion.div
          key="attendance"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.3 }}
        >
          <AttendancePage 
            onBack={() => setCurrentPage("erp")} 
            studentId={currentUserId}
            studentName={currentUserName || undefined}
          />
        </motion.div>
      );
    }

    if (currentPage === "academics") {
      return (
        <motion.div
          key="academics"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.3 }}
        >
          <AcademicsPage onBack={() => setCurrentPage("erp")} />
        </motion.div>
      );
    }

    if (currentPage === "activities") {
      return (
        <motion.div
          key="activities"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.3 }}
        >
          <ActivitiesPage onBack={() => setCurrentPage("erp")} />
        </motion.div>
      );
    }

    if (currentPage === "assignments") {
      return <AssignmentsPage onBack={() => setCurrentPage("erp")} userRole={userRole} userId={currentUserId} userName={currentUserName} />;
    }

    if (currentPage === "teacherchat" && selectedTeacher) {
      return (
        <motion.div
          key="teacherchat"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.3 }}
        >
          <TeacherChatPage
            teacher={selectedTeacher}
            onBack={() => setCurrentPage("erp")}
          />
        </motion.div>
      );
    }

    if (currentPage === "health") {
      return (
        <>
          <FloatingAIChatbot />
          <NotificationSystem
            notifications={notifications}
            onDismiss={dismissNotification}
          />
          <motion.div
            key="health"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <HealthPage
              onTabChange={handleTabChange}
              onNavigateToHealthChart={() =>
                setCurrentPage("healthchart")
              }
            />
          </motion.div>
        </>
      );
    }

    if (currentPage === "emergency") {
      return (
        <>
          <NotificationSystem
            notifications={notifications}
            onDismiss={dismissNotification}
          />
          <motion.div
            key="emergency"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <EmergencyPage onTabChange={handleTabChange} />
          </motion.div>
        </>
      );
    }

    if (currentPage === "profile") {
      return (
        <>
          <FloatingAIChatbot />
          <NotificationSystem
            notifications={notifications}
            onDismiss={dismissNotification}
          />
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ProfilePage
              onTabChange={handleTabChange}
              onLogout={handleLogout}
              userName={currentUserName}
              userEmail={currentUserEmail}
            />
          </motion.div>
        </>
      );
    }

    // Home page (Child Dashboard)
    return (
      <>
        <Toaster position="top-center" richColors />
        <NotificationSystem
          notifications={notifications}
          onDismiss={dismissNotification}
        />
        <FloatingAIChatbot />

        <motion.div
          key="home"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="min-h-screen bg-calm-gradient pb-24"
        >
          <div className="max-w-lg mx-auto p-6">
            {/* Greeting Banner */}
            <GreetingBanner userName={currentUserName} />

            {/* Quick Stats */}
            <QuickStats />

            {/* Focus Tracker */}
            <FocusTracker
              onClick={() => setCurrentPage("focustracker")}
            />

            {/* Main Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <DreamToSkillCard
                onClick={() => setCurrentPage("dreamtoskill")}
              />
              <ScreenTimeCard
                onClick={() => setCurrentPage("screentime")}
              />
              <TimetableCard
                onClick={() => setCurrentPage("ai-study-planner")}
              />
              <HealthChartCard
                onClick={() => setCurrentPage("healthchart")}
              />
              {/* New Features */}
              <div 
                onClick={() => setCurrentPage("studyroom")}
                className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-4 cursor-pointer hover:shadow-lg transition-all relative overflow-hidden text-white"
              >
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                  </div>
                  <div className="mt-4">
                    <h3 className="font-bold text-sm">Study Room</h3>
                    <p className="text-white/80 text-xs">Live collaboration</p>
                  </div>
                </div>
              </div>

              <div 
                onClick={() => setCurrentPage("assignments")}
                className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl p-4 cursor-pointer hover:shadow-lg transition-all relative overflow-hidden text-white"
              >
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                  </div>
                  <div className="mt-4">
                    <h3 className="font-bold text-sm">Assignments</h3>
                    <p className="text-white/80 text-xs">Pending tasks</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Navigation */}
            <BottomNavbar
              activeTab="home"
              onTabChange={handleTabChange}
            />
          </div>

          <style>{`
            .scrollbar-hide::-webkit-scrollbar {
              display: none;
            }
            .scrollbar-hide {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `}</style>
        </motion.div>
      </>
    );
  }
}