import React, { createContext, useContext, useState, useEffect } from 'react';
import { subjects as initialSubjects, Subject, Course, Lesson } from '../data/courseData';
import { projectId, publicAnonKey } from '../utils/supabase/info';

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

  // Fetch data from KV store on mount
  useEffect(() => {
    const fetchLearningData = async () => {
      try {
        const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({ action: 'get', key: KV_KEY })
        });

        if (response.ok) {
          const data = await response.json();
          if (data && data.value) {
            setSubjects(data.value);
          }
        } else {
          console.log("KV store unavailable, using local data");
        }
      } catch (error) {
        // Silently fall back to initial data if edge function is unreachable
        console.log("Edge function unreachable, using local learning data");
      } finally {
        setLoading(false);
      }
    };

    fetchLearningData();
  }, []);

  const saveToKV = async (newSubjects: Subject[]) => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-36a606d5/kv`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({ action: 'set', key: KV_KEY, value: newSubjects })
      });

      if (!response.ok) {
        console.log("KV store save failed, data persists in local state only");
      }
    } catch (error) {
      // Silently continue - data is still saved in local state
      console.log("Edge function unavailable, data saved locally only");
    }
  };

  const toggleLessonComplete = async (subjectId: string, courseId: string, lessonId: string) => {
    const newSubjects = subjects.map(subject => {
      if (subject.id !== subjectId) return subject;
      
      const newCourses = subject.courses.map(course => {
        if (course.id !== courseId) return course;
        
        const newLessons = course.lessons.map(lesson => {
          if (lesson.id !== lessonId) return lesson;
          return { ...lesson, completed: !lesson.completed };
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
