import {localDate} from "./data/academic.mjs";
import {accountStore as sessionStore} from "../auth/account";
import {lazy} from "react";

import { logout, type Profile } from "../auth/account";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Toaster } from "./components/ui/sonner";
import { FloatingAIChatbot } from "./components/FloatingAIChatbot";
import { SOSButton } from "./components/SOSButton";
import {
  NotificationSystem,
  useNotifications,
} from "./components/NotificationSystem";
import { ERPProvider } from "./contexts/ERPContext";
import { LoginPage } from "./pages/LoginPage";
const ParentDashboard=lazy(()=>import("./pages/ParentDashboard").then(m=>({default:m.ParentDashboard})));
const ParentCommunityPage=lazy(()=>import("./pages/ParentCommunityPage").then(m=>({default:m.ParentCommunityPage})));
const AIStudyPlannerPage=lazy(()=>import("./pages/AIStudyPlannerPage").then(m=>({default:m.AIStudyPlannerPage})));
const GrowthTimelinePage=lazy(()=>import("./pages/GrowthTimelinePage").then(m=>({default:m.GrowthTimelinePage})));
const SkillDetailPage=lazy(()=>import("./pages/SkillDetailPage").then(m=>({default:m.SkillDetailPage})));
const SubjectDetailPage=lazy(()=>import("./pages/SubjectDetailPage").then(m=>({default:m.SubjectDetailPage})));
const CourseDetailPage=lazy(()=>import("./pages/CourseDetailPage").then(m=>({default:m.CourseDetailPage})));
import { GreetingBanner } from "./components/GreetingBanner";
import { QuickStats } from "./components/QuickStats";
import { DreamToSkillCard } from "./components/DreamToSkillCard";
import { ScreenTimeCard } from "./components/ScreenTimeCard";
import { TimetableCard } from "./components/TimetableCard";
import { HealthChartCard } from "./components/HealthChartCard";
import { BottomNavbar } from "./components/BottomNavbar";
const DreamToSkillPage=lazy(()=>import("./pages/DreamToSkillPage").then(m=>({default:m.DreamToSkillPage})));
const ScreenTimePage=lazy(()=>import("./pages/ScreenTimePage").then(m=>({default:m.ScreenTimePage})));
const TimetablePage=lazy(()=>import("./pages/TimetablePage").then(m=>({default:m.TimetablePage})));
const HealthChartPage=lazy(()=>import("./pages/HealthChartPage").then(m=>({default:m.HealthChartPage})));
const LearningPage=lazy(()=>import("./pages/LearningPage").then(m=>({default:m.LearningPage})));
const HealthPage=lazy(()=>import("./pages/HealthPage").then(m=>({default:m.HealthPage})));
const EmergencyPage=lazy(()=>import("./pages/EmergencyPage").then(m=>({default:m.EmergencyPage})));
const ProfilePage=lazy(()=>import("./pages/ProfilePage").then(m=>({default:m.ProfilePage})));
const ERPPage=lazy(()=>import("./pages/ERPPage").then(m=>({default:m.ERPPage})));
const AttendancePage=lazy(()=>import("./pages/AttendancePage").then(m=>({default:m.AttendancePage})));
const AcademicsPage=lazy(()=>import("./pages/AcademicsPage").then(m=>({default:m.AcademicsPage})));
const ActivitiesPage=lazy(()=>import("./pages/ActivitiesPage").then(m=>({default:m.ActivitiesPage})));
const TeacherChatPage=lazy(()=>import("./pages/TeacherChatPage").then(m=>({default:m.TeacherChatPage})));
import { LearningProvider, useLearning } from "./contexts/LearningContext";
const AdminDashboard=lazy(()=>import("./pages/AdminDashboard").then(m=>({default:m.AdminDashboard})));
const ChildAIChatPage=lazy(()=>import("./pages/ChildAIChatPage").then(m=>({default:m.ChildAIChatPage})));
import { OfflineIndicator } from "./components/OfflineIndicator";
const StudyRoomPage=lazy(()=>import("./pages/StudyRoomPage").then(m=>({default:m.StudyRoomPage})));
const AssignmentsPage=lazy(()=>import("./pages/AssignmentsPage").then(m=>({default:m.AssignmentsPage})));
const LiveLocationPage=lazy(()=>import("./pages/LiveLocationPage").then(m=>({default:m.LiveLocationPage})));
const ReportCardPage=lazy(()=>import("./pages/ReportCardPage").then(m=>({default:m.ReportCardPage})));
const AnalyticsDashboard=lazy(()=>import("./pages/AnalyticsDashboard").then(m=>({default:m.AnalyticsDashboard})));
const AdminPluginSettings=lazy(()=>import("./pages/AdminPluginSettings").then(m=>({default:m.AdminPluginSettings})));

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

export default function App({profile}: {profile: Profile}) {
  return (
    <ERPProvider>
      <LearningProvider>
        <OfflineIndicator />

        <MainApp profile={profile} />
      </LearningProvider>
    </ERPProvider>
  );
}

function MainApp({profile}: {profile: Profile}) {
  const { subjects, toggleLessonComplete } = useLearning();
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const {role: userRole, id: currentUserId, name: currentUserName} = profile;
  const currentUserEmail = profile.handle||"";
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

  // Smart Reminder Engine - Predictive Dynamic Scheduling
  useEffect(() => {
    if (userRole !== "child") return;

    const shown=new Set<string>();
    function check(){
      const now=new Date(),today=now.toLocaleDateString("en-US",{weekday:"short"});
      const tasks=JSON.parse(sessionStore.getItem("schedule")||"{}")[today]||[];
      for(const t of tasks){
        const id=t.id+now.toDateString();
        if((!t.completed||t.completedOn!==localDate(now))&&!shown.has(id)&&t.time===now.toTimeString().slice(0,5)){
          shown.add(id);addNotification({type:"info",title:"Timetable",message:t.activity,duration:10000});
        }
      }
    }
    check();const timer=setInterval(check,20000);return()=>clearInterval(timer);
  }, [userRole]);

  const handleLogout = () => logout().catch(() => window.alert("Sign-out failed. Please retry."));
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

  return (
    <>
      {userRole === 'child' && currentPage!=='screentime' && currentPage!=='studyroom' && <SOSButton />}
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

    if (currentPage === "studyroom") return <StudyRoomPage onBack={navigateToHome} userName={currentUserName}/>;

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
                    <p className="text-white/80 text-xs">Timer & practice chat</p>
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
