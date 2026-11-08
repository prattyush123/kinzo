import { accountStore } from "../../auth/account";
import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

// Types
export interface Student {
  id: string;
  name: string;
  grade: string;
  section: string;
  rollNo: string;
  photo: string;
  parentId?: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'holiday';
  remarks?: string;
}

export interface AcademicRecord {
  id: string;
  studentId: string;
  subject: string;
  assessmentType: 'unit-test-1' | 'unit-test-2' | 'term-1' | 'term-2' | 'final';
  score: number;
  maxScore: number;
  date: string;
  remarks?: string;
}

export interface Message {
  id: string;
  teacherId: string;
  teacherName: string;
  studentId: string;
  text: string;
  sender: 'teacher' | 'parent' | 'student';
  timestamp: string;
  read: boolean;
}

export interface Activity {
  id: string;
  studentId: string;
  activity: string;
  award: string;
  icon: string;
  date: string;
  category: 'sports' | 'academic' | 'cultural' | 'other';
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  type: 'event' | 'academic' | 'holiday';
  description?: string;
}

export interface BehaviorRecord {
  id: string;
  studentId: string;
  rating: 'Excellent' | 'Good' | 'Needs Improvement';
  remarks: string;
  points: number;
  date: string;
}

interface ERPContextType {
  student: Student | null;
  attendance: AttendanceRecord[];
  academics: AcademicRecord[];
  messages: Message[];
  activities: Activity[];
  announcements: Announcement[];
  behavior: BehaviorRecord[];
  smartPlans?: any;
  discipline?: any[];
  
  // Methods
  addAttendance: (record: Omit<AttendanceRecord, 'id'>) => void;
  updateAttendance: (id: string, record: Partial<AttendanceRecord>) => void;
  
  addAcademicRecord: (record: Omit<AcademicRecord, 'id'>) => void;
  updateAcademicRecord: (id: string, record: Partial<AcademicRecord>) => void;
  
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  markMessageAsRead: (id: string) => void;
  
  addActivity: (activity: Omit<Activity, 'id'>) => void;
  
  addAnnouncement: (announcement: Omit<Announcement, 'id'>) => void;
  
  updateBehavior: (record: Omit<BehaviorRecord, 'id'>) => void;
  
  getAttendanceByMonth: (month: number, year: number) => AttendanceRecord[];
  getAcademicsBySubject: (subject: string) => AcademicRecord[];
  getMessagesByTeacher: (teacherId: string) => Message[];
}

const ERPContext = createContext<ERPContextType | undefined>(undefined);

const STORAGE_KEY = 'kinzo_erp_data';

// Initialize with mock data
const getInitialData = () => {
  const stored = accountStore.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to parse stored data:', e);
    }
  }
  
  return sampleERP();
};
export function sampleERP(){
  // Default mock data
  return {
    student: {
      id: 'student-1',
      name: 'Arjun Sharma',
      grade: 'Grade 9',
      section: 'A',
      rollNo: '12',
      photo: 'https://images.unsplash.com/photo-1690543364186-973ade5dd0c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzY2hvb2wlMjBib3klMjBzdHVkZW50JTIwc21pbGluZ3xlbnwxfHx8fDE3NzQ0NDQwODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    attendance: generateMockAttendance(),
    academics: generateMockAcademics(),
    messages: generateMockMessages(),
    activities: [
      { id: 'act-1', studentId: 'student-1', activity: 'Inter-School Debate', award: '1st Prize', icon: '🏆', date: '2026-03-15', category: 'academic' },
      { id: 'act-2', studentId: 'student-1', activity: 'Science Olympiad', award: 'Gold Medal', icon: '🥇', date: '2026-02-20', category: 'academic' },
      { id: 'act-3', studentId: 'student-1', activity: 'Annual Sports Meet', award: 'Participant', icon: '🏃‍♂️', date: '2026-01-10', category: 'sports' },
    ],
    announcements: [
      { id: 'ann-1', title: 'PTA Meeting scheduled for 15th April', date: '2026-04-12', type: 'event' },
      { id: 'ann-2', title: 'Science Exhibition next week', date: '2026-04-10', type: 'academic' },
      { id: 'ann-3', title: 'Holiday declared on account of public observance', date: '2026-04-08', type: 'holiday' },
      { id: 'ann-4', title: 'Submit term projects by Friday', date: '2026-04-05', type: 'academic' },
      { id: 'ann-5', title: 'Annual Sports Day registrations open', date: '2026-04-02', type: 'event' },
    ],
    behavior: [
      {
        id: 'beh-1',
        studentId: 'student-1',
        rating: 'Excellent' as const,
        remarks: 'Very attentive in class and helpful to peers. Demonstrates strong leadership qualities during group assignments.',
        points: 98,
        date: '2026-03-28',
      },
    ],
  };
};

function generateMockAttendance(): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const startDate = new Date('2026-01-01');
  const endDate = new Date('2026-03-28');
  
  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    const dayOfWeek = d.getDay();
    let status: 'present' | 'absent' | 'holiday' = 'present';
    
    // Weekends are holidays
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      status = 'holiday';
    } else {
      // Random absences (5% chance)
      const random = Math.random();
      if (random < 0.05) {
        status = 'absent';
      } else if (random < 0.08) {
        status = 'holiday';
      }
    }
    
    records.push({
      id: `att-${d.toISOString().split('T')[0]}`,
      studentId: 'student-1',
      date: d.toISOString().split('T')[0],
      status,
    });
  }
  
  return records;
}

function generateMockAcademics(): AcademicRecord[] {
  const subjects = ['Mathematics', 'Science', 'English', 'Social Science', 'Hindi'];
  const records: AcademicRecord[] = [];
  
  subjects.forEach((subject) => {
    records.push(
      {
        id: `ac-${subject}-ut1`,
        studentId: 'student-1',
        subject,
        assessmentType: 'unit-test-1',
        score: Math.floor(Math.random() * 15) + 25,
        maxScore: 40,
        date: '2026-01-15',
        remarks: 'Good understanding of concepts.',
      },
      {
        id: `ac-${subject}-ut2`,
        studentId: 'student-1',
        subject,
        assessmentType: 'unit-test-2',
        score: Math.floor(Math.random() * 15) + 25,
        maxScore: 40,
        date: '2026-02-20',
        remarks: 'Showing improvement.',
      },
      {
        id: `ac-${subject}-t1`,
        studentId: 'student-1',
        subject,
        assessmentType: 'term-1',
        score: Math.floor(Math.random() * 20) + 60,
        maxScore: 100,
        date: '2026-03-10',
        remarks: 'Consistent performance.',
      }
    );
  });
  
  return records;
}

function generateMockMessages(): Message[] {
  return [
    {
      id: 'msg-1',
      teacherId: 'teacher-1',
      teacherName: 'Mrs. Verma (Science)',
      studentId: 'student-1',
      text: 'Arjun performed excellently in the recent lab experiment.',
      sender: 'teacher',
      timestamp: new Date(Date.now() - 86400000).toISOString(),
      read: false,
    },
    {
      id: 'msg-2',
      teacherId: 'teacher-2',
      teacherName: 'Mr. Iyer (Math)',
      studentId: 'student-1',
      text: 'Please ensure chapter 4 homework is submitted by Friday.',
      sender: 'teacher',
      timestamp: new Date(Date.now() - 172800000).toISOString(),
      read: false,
    },
  ];
}

export function ERPProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(getInitialData);
  
  // Save to localStorage whenever data changes
  useEffect(() => {
    accountStore.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

    // Sync with Backend KV Store
  useEffect(() => {
    const fetchRemoteData = async () => {
      try {
        const studentId = 'STD-1042'; // Typically derived from logged in user/child
        const [attRes, acRes, annRes, smartPlanRes, discRes] = await Promise.all([
          fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
            method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
            body: JSON.stringify({ action: 'get', key: 'erp_attendance' })
          }),
          fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
            method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
            body: JSON.stringify({ action: 'get', key: 'erp_academics' })
          }),
          fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
            method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
            body: JSON.stringify({ action: 'get', key: 'erp_announcements' })
          }),
          fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
            method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
            body: JSON.stringify({ action: 'get', key: `erp_smart_plan_${studentId}` })
          }),
          fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
            method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${publicAnonKey}` },
            body: JSON.stringify({ action: 'get', key: `erp_discipline_${studentId}` })
          })
        ]);

        const attData = await attRes.json();
        const acData = await acRes.json();
        const annData = await annRes.json();
        const smartPlanData = await smartPlanRes.json();
        const discData = await discRes.json();

        setData((prev: any) => {
          const newData = { ...prev };
          let updated = false;
          if (attData.value && Array.isArray(attData.value) && JSON.stringify(attData.value) !== JSON.stringify(prev.attendance)) {
            newData.attendance = attData.value;
            updated = true;
          }
          if (acData.value && Array.isArray(acData.value) && JSON.stringify(acData.value) !== JSON.stringify(prev.academics)) {
            newData.academics = acData.value;
            updated = true;
          }
          if (annData.value && Array.isArray(annData.value) && JSON.stringify(annData.value) !== JSON.stringify(prev.announcements)) {
            newData.announcements = annData.value;
            updated = true;
          }
          if (smartPlanData.value && JSON.stringify(smartPlanData.value) !== JSON.stringify(prev.smartPlans)) {
            newData.smartPlans = smartPlanData.value;
            updated = true;
          }
          if (discData.value && Array.isArray(discData.value) && JSON.stringify(discData.value) !== JSON.stringify(prev.discipline)) {
            newData.discipline = discData.value;
            updated = true;
          }
          return updated ? newData : prev;
        });
      } catch (e) {
        // Silently catch fetch errors since the edge function may not be deployed yet
        // console.error('Error fetching ERP remote data:', e);
      }
    };

    fetchRemoteData();
    // Reduce polling frequency or remove it to prevent constant errors
    // const interval = setInterval(fetchRemoteData, 5000);
    // return () => clearInterval(interval);
  }, []);
  
  const addAttendance = (record: Omit<AttendanceRecord, 'id'>) => {
    const newRecord = { ...record, id: `att-${Date.now()}` };
    setData(prev => ({
      ...prev,
      attendance: [...prev.attendance, newRecord],
    }));
  };
  
  const updateAttendance = (id: string, updates: Partial<AttendanceRecord>) => {
    setData(prev => ({
      ...prev,
      attendance: prev.attendance.map(rec => 
        rec.id === id ? { ...rec, ...updates } : rec
      ),
    }));
  };
  
  const addAcademicRecord = (record: Omit<AcademicRecord, 'id'>) => {
    const newRecord = { ...record, id: `ac-${Date.now()}` };
    setData(prev => ({
      ...prev,
      academics: [...prev.academics, newRecord],
    }));
  };
  
  const updateAcademicRecord = (id: string, updates: Partial<AcademicRecord>) => {
    setData(prev => ({
      ...prev,
      academics: prev.academics.map(rec => 
        rec.id === id ? { ...rec, ...updates } : rec
      ),
    }));
  };
  
  const addMessage = (message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage = {
      ...message,
      id: `msg-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    setData(prev => ({
      ...prev,
      messages: [...prev.messages, newMessage],
    }));
  };
  
  const markMessageAsRead = (id: string) => {
    setData(prev => ({
      ...prev,
      messages: prev.messages.map(msg => 
        msg.id === id ? { ...msg, read: true } : msg
      ),
    }));
  };
  
  const addActivity = (activity: Omit<Activity, 'id'>) => {
    const newActivity = { ...activity, id: `act-${Date.now()}` };
    setData(prev => ({
      ...prev,
      activities: [newActivity, ...prev.activities],
    }));
  };
  
  const addAnnouncement = (announcement: Omit<Announcement, 'id'>) => {
    const newAnnouncement = { ...announcement, id: `ann-${Date.now()}` };
    setData(prev => ({
      ...prev,
      announcements: [newAnnouncement, ...prev.announcements],
    }));
  };
  
  const updateBehavior = (record: Omit<BehaviorRecord, 'id'>) => {
    const newRecord = { ...record, id: `beh-${Date.now()}` };
    setData(prev => ({
      ...prev,
      behavior: [newRecord, ...prev.behavior],
    }));
  };
  
  const getAttendanceByMonth = (month: number, year: number) => {
    return data.attendance.filter(record => {
      const recordDate = new Date(record.date);
      return recordDate.getMonth() === month && recordDate.getFullYear() === year;
    });
  };
  
  const getAcademicsBySubject = (subject: string) => {
    return data.academics.filter(record => record.subject === subject);
  };
  
  const getMessagesByTeacher = (teacherId: string) => {
    return data.messages.filter(msg => msg.teacherId === teacherId);
  };
  
  const value: ERPContextType = {
    student: data.student,
    attendance: data.attendance,
    academics: data.academics,
    messages: data.messages,
    activities: data.activities,
    announcements: data.announcements,
    behavior: data.behavior,
    
    addAttendance,
    updateAttendance,
    addAcademicRecord,
    updateAcademicRecord,
    addMessage,
    markMessageAsRead,
    addActivity,
    addAnnouncement,
    updateBehavior,
    getAttendanceByMonth,
    getAcademicsBySubject,
    getMessagesByTeacher,
    smartPlans: data.smartPlans,
    discipline: data.discipline,
  };
  
  return <ERPContext.Provider value={value}>{children}</ERPContext.Provider>;
}

export function useERP() {
  const context = useContext(ERPContext);
  if (!context) {
    throw new Error('useERP must be used within an ERPProvider');
  }
  return context;
}
