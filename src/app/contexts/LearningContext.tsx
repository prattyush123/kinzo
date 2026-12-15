import {shareLearning} from "../../auth/family";
import {localKV} from "../../auth/account";
import React, { createContext, useContext, useState, useEffect } from 'react';
import { subjects as catalog, Subject, Course, Lesson } from '../data/courseData';

const initialSubjects = catalog.map(subject=>({
  ...subject,totalProgress:0,courses:subject.courses.map(course=>({
    ...course,progress:0,lessons:course.lessons.map(lesson=>({...lesson,completed:false}))
  }))
}));

interface LearningContextType {
  subjects: Subject[];
  toggleLessonComplete: (subjectId: string, courseId: string, lessonId: string) => Promise<void>;
  addCourse: (subjectId: string, course: Omit<Course, 'id' | 'progress'>) => Promise<void>;
  addLesson: (subjectId: string, courseId: string, lesson: Omit<Lesson, 'id' | 'completed'>) => Promise<void>;
  updateCourse: (subjectId: string, courseId: string, title: string) => Promise<void>;
  updateLesson: (subjectId: string, courseId: string, lessonId: string, data: { title: string, duration: string }) => Promise<void>;
  loading: boolean;
}

const LearningContext = createContext<LearningContextType | undefined>(undefined);

const KV_KEY = 'kinzo_learning_data';

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [loading, setLoading] = useState(true);

  const [failed,setFailed]=useState(false);
  useEffect(() => {
    const fetchLearningData = async () => {
      try {
        const response = await localKV({ action: 'get', key: KV_KEY });

        if (response.ok) {
          const data = await response.json();
          if (data && data.value) {
            setSubjects(data.value);
          }
          await shareLearning(data.value||initialSubjects);
        } else {
          console.log("KV store unavailable, using local data");
        }
      } catch (error) {
        setFailed(true);
      } finally {
        setLoading(false);
      }
    };

    fetchLearningData();
  }, []);

  const saveToKV = async (newSubjects: Subject[]) => {
    try {
      await localKV({action:"set",key:KV_KEY,value:newSubjects});
      await shareLearning(newSubjects);
      setFailed(false);
    } catch {
      setFailed(true);
    }
  };

  const toggleLessonComplete = async (subjectId: string, courseId: string, lessonId: string) => {
    const newSubjects = subjects.map(subject => {
      if (subject.id !== subjectId) return subject;
      
      const newCourses = subject.courses.map(course => {
        if (course.id !== courseId) return course;
        
        const newLessons = course.lessons.map(lesson => {
          if (lesson.id !== lessonId) return lesson;
          return { ...lesson, completed: !lesson.completed,completedAt:lesson.completed?undefined:new Date().toISOString() };
        });
        
        // Recalculate course progress
        const completedCount = newLessons.filter(l => l.completed).length;
        const progress = newLessons.length > 0 ? Math.round((completedCount / newLessons.length) * 100) : 0;
        
        return { ...course, lessons: newLessons, progress };
      });
      
      // Recalculate subject total progress
      const totalLessons = newCourses.reduce((acc, c) => acc + c.lessons.length, 0);
      const completedLessons = newCourses.reduce((acc, c) => acc + c.lessons.filter(l => l.completed).length, 0);
      const totalProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
      
      return { ...subject, courses: newCourses, totalProgress };
    });
    
    setSubjects(newSubjects);
    await saveToKV(newSubjects);
  };

  const addCourse = async (subjectId: string, courseData: Omit<Course, 'id' | 'progress'>) => {
    const newCourse: Course = {
      ...courseData,
      id: `course-${Date.now()}`,
      progress: 0
    };
    
    const newSubjects = subjects.map(subject => {
      if (subject.id !== subjectId) return subject;
      
      const newCourses = [...subject.courses, newCourse];
      
      // Recalculate subject total progress
      const totalLessons = newCourses.reduce((acc, c) => acc + c.lessons.length, 0);
      const completedLessons = newCourses.reduce((acc, c) => acc + c.lessons.filter(l => l.completed).length, 0);
      const totalProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
      
      return { ...subject, courses: newCourses, totalProgress };
    });
    
    setSubjects(newSubjects);
    await saveToKV(newSubjects);
  };

  const addLesson = async (subjectId: string, courseId: string, lessonData: Omit<Lesson, 'id' | 'completed'>) => {
    const newLesson: Lesson = {
      ...lessonData,
      id: `lesson-${Date.now()}`,
      completed: false
    };
    
    const newSubjects = subjects.map(subject => {
      if (subject.id !== subjectId) return subject;
      
      const newCourses = subject.courses.map(course => {
        if (course.id !== courseId) return course;
        
        const newLessons = [...course.lessons, newLesson];
        
        // Recalculate course progress
        const completedCount = newLessons.filter(l => l.completed).length;
        const progress = newLessons.length > 0 ? Math.round((completedCount / newLessons.length) * 100) : 0;
        
        return { ...course, lessons: newLessons, progress };
      });
      
      // Recalculate subject total progress
      const totalLessons = newCourses.reduce((acc, c) => acc + c.lessons.length, 0);
      const completedLessons = newCourses.reduce((acc, c) => acc + c.lessons.filter(l => l.completed).length, 0);
      const totalProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
      
      return { ...subject, courses: newCourses, totalProgress };
    });
    
    setSubjects(newSubjects);
    await saveToKV(newSubjects);
  };

  const updateCourse = async (subjectId: string, courseId: string, title: string) => {
    const newSubjects = subjects.map(subject => {
      if (subject.id !== subjectId) return subject;
      
      const newCourses = subject.courses.map(course => {
        if (course.id !== courseId) return course;
        return { ...course, title };
      });
      
      return { ...subject, courses: newCourses };
    });
    setSubjects(newSubjects);
    await saveToKV(newSubjects);
  };

  const updateLesson = async (subjectId: string, courseId: string, lessonId: string, data: { title: string, duration: string }) => {
    const newSubjects = subjects.map(subject => {
      if (subject.id !== subjectId) return subject;
      
      const newCourses = subject.courses.map(course => {
        if (course.id !== courseId) return course;
        
        const newLessons = course.lessons.map(lesson => {
          if (lesson.id !== lessonId) return lesson;
          return { ...lesson, ...data };
        });
        
        return { ...course, lessons: newLessons };
      });
      
      return { ...subject, courses: newCourses };
    });
    setSubjects(newSubjects);
    await saveToKV(newSubjects);
  };

  return (
    <LearningContext.Provider value={{ subjects, toggleLessonComplete, addCourse, addLesson, updateCourse, updateLesson, loading }}>
      {failed&&<div role="alert" className="fixed left-4 right-4 top-4 z-[100] rounded-2xl bg-amber-100 p-4 text-slate-900 shadow-lg">Learning progress has not finished syncing. <button className="font-bold underline" onClick={()=>saveToKV(subjects)}>Retry sync</button></div>}
      {children}
    </LearningContext.Provider>
  );
};

export const useLearning = () => {
  const context = useContext(LearningContext);
  if (context === undefined) {
    throw new Error('useLearning must be used within a LearningProvider');
  }
  return context;
};
