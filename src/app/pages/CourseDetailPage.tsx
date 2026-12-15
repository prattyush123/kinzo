import {Practice} from "../components/Practice";
import { ArrowLeft, CheckCircle2, Circle, Lock, Play, Trophy, MessageCircle, Plus, X, Edit2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Course } from '../data/courseData';
import { useLearning } from '../contexts/LearningContext';

interface CourseDetailPageProps {
  course: Course;
  subjectId: string;
  subjectName: string;
  subjectColor: string;
  onBack: () => void;
  onLessonComplete: (lessonId: string) => void;
}

export function CourseDetailPage({ 
  course, 
  subjectId,
  subjectName, 
  subjectColor, 
  onBack, 
  onLessonComplete
}: CourseDetailPageProps) {
  const { addLesson, updateLesson } = useLearning();
  const [showConfetti, setShowConfetti] = useState(false);
  const [showAddLesson, setShowAddLesson] = useState(false);
  const [newLessonTitle, setNewLessonTitle] = useState('');
  const [newLessonDuration, setNewLessonDuration] = useState('10 min');
  
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const [editLessonTitle, setEditLessonTitle] = useState('');
  const [editLessonDuration, setEditLessonDuration] = useState('');

  const handleAddLesson = async () => {
    if (!newLessonTitle.trim()) return;
    await addLesson(subjectId, course.id, {
      title: newLessonTitle.trim(),
      duration: newLessonDuration || '10 min'
    });
    setNewLessonTitle('');
    setNewLessonDuration('10 min');
    setShowAddLesson(false);
  };
  
  const handleUpdateLesson = async (lessonId: string) => {
    if (!editLessonTitle.trim()) {
      setEditingLessonId(null);
      return;
    }
    await updateLesson(subjectId, course.id, lessonId, {
      title: editLessonTitle.trim(),
      duration: editLessonDuration || '10 min'
    });
    setEditingLessonId(null);
  };

  const completedCount = course.lessons.filter(l => l.completed).length;
  const totalCount = course.lessons.length;

  const handleLessonToggle = (lessonId: string) => {
    const lesson = course.lessons.find(l => l.id === lessonId);
    if (lesson) {
      onLessonComplete(lessonId);
      if (!lesson.completed) {
        // Show confetti animation
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0F9FF] via-[#F0FDF4] to-[#FFFBEB] pb-24">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className={`bg-gradient-to-br ${subjectColor} p-6 pb-8`}>
          <button
            onClick={onBack}
            className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-all mb-4"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>

          <div className="text-white">
            <p className="text-sm opacity-90 mb-2">{subjectName}</p>
            <h1 className="mb-2">{course.title}</h1>
            <p className="text-sm opacity-90">
              {completedCount} of {totalCount} lessons completed
            </p>
          </div>
        </div>

        {/* Progress Section */}
        <div className="p-6 space-y-6">
          {/* Progress Card */}
          <div className="bg-white rounded-[20px] p-5 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">Course Progress</span>
              <span className="text-sm text-gray-800">{course.progress}%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${course.progress}%` }}
                transition={{ duration: 1, delay: 0.2 }}
                className={`h-full bg-gradient-to-r ${subjectColor} rounded-full`}
              />
            </div>
          </div>

          <Practice key={course.id} course={course.id}/>
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-800 flex items-center gap-2">
                <Play className="w-5 h-5 text-[#5EB8F5]" />
                Lessons
              </h3>
              <button
                onClick={() => setShowAddLesson(true)}
                className="flex items-center gap-1 text-sm bg-white/50 hover:bg-white/80 px-3 py-1.5 rounded-full transition-all text-[#5EB8F5] shadow-sm"
              >
                <Plus className="w-4 h-4" /> Add Lesson
              </button>
            </div>

            <AnimatePresence>
              {showAddLesson && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-4 overflow-hidden"
                >
                  <div className="bg-white rounded-[20px] p-4 shadow-md border border-[#5EB8F5]/20">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="text-sm font-semibold text-gray-800">Add New Lesson</h4>
                      <button onClick={() => setShowAddLesson(false)} className="p-1 hover:bg-gray-100 rounded-full">
                        <X className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs text-gray-500 mb-1 block">Lesson Title</label>
                        <input
                          type="text"
                          value={newLessonTitle}
                          onChange={(e) => setNewLessonTitle(e.target.value)}
                          placeholder="e.g. Introduction to Physics"
                          className="w-full text-sm p-2 bg-gray-50 rounded-lg border-none focus:ring-2 focus:ring-[#5EB8F5]/50 outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-500 mb-1 block">Duration</label>
                        <input
                          type="text"
                          value={newLessonDuration}
                          onChange={(e) => setNewLessonDuration(e.target.value)}
                          placeholder="e.g. 15 min"
                          className="w-full text-sm p-2 bg-gray-50 rounded-lg border-none focus:ring-2 focus:ring-[#5EB8F5]/50 outline-none"
                        />
                      </div>
                      <button
                        onClick={handleAddLesson}
                        disabled={!newLessonTitle.trim()}
                        className="w-full py-2 bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] text-white rounded-lg text-sm font-medium disabled:opacity-50 transition-opacity"
                      >
                        Create Lesson
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-3">
              {course.lessons.map((lesson, index) => {
                const isLocked = index > 0 && !course.lessons[index - 1].completed;
                
                return (
                  <motion.div
                    key={lesson.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`bg-white rounded-[20px] p-4 shadow-md group ${
                      isLocked ? 'opacity-60' : 'cursor-pointer hover:shadow-lg'
                    } transition-all`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Status Icon */}
                      <button
                        onClick={() => !isLocked && handleLessonToggle(lesson.id)}
                        disabled={isLocked} aria-label={lesson.title} aria-pressed={lesson.completed}
                        className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                          lesson.completed
                            ? 'bg-[#A8E6CF] text-white'
                            : isLocked
                            ? 'bg-gray-200 text-gray-400'
                            : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                        }`}
                      >
                        {lesson.completed ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : isLocked ? (
                          <Lock className="w-5 h-5" />
                        ) : (
                          <Circle className="w-5 h-5" />
                        )}
                      </button>

                      {/* Lesson Info */}
                      <div className="flex-1">
                        {editingLessonId === lesson.id ? (
                          <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={editLessonTitle}
                                onChange={(e) => setEditLessonTitle(e.target.value)}
                                className="flex-1 bg-gray-50 border-none rounded-lg px-2 py-1 text-sm focus:ring-2 focus:ring-[#5EB8F5] outline-none"
                                placeholder="Title"
                                autoFocus
                              />
                              <button onClick={() => handleUpdateLesson(lesson.id)} className="p-1 text-green-500 hover:bg-green-50 rounded-lg">
                                <Check className="w-4 h-4" />
                              </button>
                            </div>
                            <input
                              type="text"
                              value={editLessonDuration}
                              onChange={(e) => setEditLessonDuration(e.target.value)}
                              className="w-1/2 bg-gray-50 border-none rounded-lg px-2 py-1 text-xs focus:ring-2 focus:ring-[#5EB8F5] outline-none"
                              placeholder="Duration (e.g. 15 min)"
                            />
                          </div>
                        ) : (
                          <>
                            <div className="flex items-center gap-2">
                              <h4 className={`text-sm ${isLocked ? 'text-gray-400' : 'text-gray-800'}`}>
                                {lesson.title}
                              </h4>
                              {!isLocked && (
                                <button 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setEditingLessonId(lesson.id);
                                    setEditLessonTitle(lesson.title);
                                    setEditLessonDuration(lesson.duration);
                                  }}
                                  className="p-1 text-gray-400 hover:text-gray-600 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  <Edit2 className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 mt-1 flex items-center gap-2">
                              <span>⏱️ {lesson.duration}</span>
                              {lesson.completed && <span className="text-[#A8E6CF]">✓ Completed</span>}
                              {isLocked && <span>🔒 Locked</span>}
                            </p>
                          </>
                        )}
                      </div>

                      {/* Play Button */}
                      {!isLocked && !lesson.completed && (
                        <button
                          onClick={() => handleLessonToggle(lesson.id)}
                          className="flex-shrink-0 bg-gradient-to-r from-teal-700 to-teal-800 text-white px-4 py-3 rounded-full text-xs"
                        >
                          Mark done
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Achievement Card (if course completed) */}
          {course.progress === 100 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-br from-[#FFD97D] to-[#FFE29E] rounded-[20px] p-5 shadow-lg text-center"
            >
              <div className="text-5xl mb-3">🏆</div>
              <h3 className="text-gray-800 mb-2">Course Completed!</h3>
              <p className="text-sm text-gray-700">
                Congratulations! You've mastered {course.title}
              </p>
            </motion.div>
          )}

          {/* Tips Card */}
          <div className="bg-gradient-to-br from-[#5EB8F5]/10 to-[#A8E6CF]/10 rounded-[20px] p-5">
            <div className="flex items-start gap-3">
              <div className="text-2xl">💡</div>
              <div>
                <h4 className="text-gray-800 mb-1">Study Tip</h4>
                <p className="text-sm text-gray-700">
                  Complete lessons in order to build a strong foundation. Take notes and practice regularly!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Confetti Animation */}
        {showConfetti && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center"
          >
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: '50vw',
                  y: '50vh',
                  scale: 0,
                }}
                animate={{
                  x: `${Math.random() * 100}vw`,
                  y: `${Math.random() * 100}vh`,
                  scale: [0, 1, 0],
                  rotate: Math.random() * 360,
                }}
                transition={{
                  duration: 2,
                  ease: 'easeOut',
                }}
                className="absolute w-3 h-3 rounded-full"
                style={{
                  backgroundColor: ['#5EB8F5', '#A8E6CF', '#FFD97D', '#FF6B6B'][Math.floor(Math.random() * 4)],
                }}
              />
            ))}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              className="text-6xl"
            >
              🎉
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
