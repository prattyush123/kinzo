import { ArrowLeft, BookOpen, ChevronRight, MessageCircle, Target, Plus, X, Edit2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Subject } from '../data/courseData';
import { useState } from 'react';
import { useLearning } from '../contexts/LearningContext';

interface SubjectDetailPageProps {
  subject: Subject;
  onBack: () => void;
  onCourseClick: (courseId: string) => void;
}

export function SubjectDetailPage({ subject, onBack, onCourseClick }: SubjectDetailPageProps) {
  const { addCourse, updateCourse } = useLearning();
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [newCourseTitle, setNewCourseTitle] = useState('');
  
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [editCourseTitle, setEditCourseTitle] = useState('');
  
  const handleAddCourse = async () => {
    if (!newCourseTitle.trim()) return;
    await addCourse(subject.id, {
      title: newCourseTitle.trim(),
      lessons: []
    });
    setNewCourseTitle('');
    setShowAddCourse(false);
  };

  const handleUpdateCourse = async (courseId: string) => {
    if (!editCourseTitle.trim()) {
      setEditingCourseId(null);
      return;
    }
    await updateCourse(subject.id, courseId, editCourseTitle.trim());
    setEditingCourseId(null);
  };

  // Calculate overall stats
  const totalLessons = subject.courses.reduce((acc, course) => acc + course.lessons.length, 0);
  const completedLessons = subject.courses.reduce(
    (acc, course) => acc + course.lessons.filter(l => l.completed).length,
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0F9FF] via-[#F0FDF4] to-[#FFFBEB] pb-24">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className={`bg-gradient-to-br ${subject.color} p-6 pb-8`}>
          <button
            onClick={onBack}
            className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-all mb-4"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>

          <div className="text-center">
            <div className="text-6xl mb-4">{subject.icon}</div>
            <h1 className="text-white mb-2">{subject.name}</h1>
            <p className="text-white/90 text-sm">{subject.description}</p>
          </div>
        </div>

        {/* Progress Ring */}
        <div className="flex justify-center -mt-16 mb-6">
          <div className="bg-white rounded-full p-4 shadow-xl">
            <svg width="180" height="180" className="transform -rotate-90">
              <circle
                cx="90"
                cy="90"
                r="70"
                stroke="#E5E7EB"
                strokeWidth="12"
                fill="none"
              />
              <circle
                cx="90"
                cy="90"
                r="70"
                stroke="url(#gradient)"
                strokeWidth="12"
                fill="none"
                strokeDasharray={2 * Math.PI * 70}
                strokeDashoffset={2 * Math.PI * 70 * (1 - subject.totalProgress / 100)}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#5EB8F5" />
                  <stop offset="100%" stopColor="#A8E6CF" />
                </linearGradient>
              </defs>
              <text
                x="90"
                y="90"
                textAnchor="middle"
                dy="7"
                className="text-3xl fill-gray-800"
                transform="rotate(90 90 90)"
              >
                {subject.totalProgress}%
              </text>
            </svg>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Current Progress Card */}
          <div className="bg-white rounded-[20px] p-5 shadow-lg">
            <h3 className="text-gray-800 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-[#5EB8F5]" />
              Your Progress
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center">
                <p className="text-2xl text-gray-800">{subject.courses.length}</p>
                <p className="text-xs text-gray-500 mt-1">Courses</p>
              </div>
              <div className="text-center">
                <p className="text-2xl text-gray-800">{completedLessons}/{totalLessons}</p>
                <p className="text-xs text-gray-500 mt-1">Lessons</p>
              </div>
              <div className="text-center">
                <p className="text-2xl text-gray-800">{subject.totalProgress}%</p>
                <p className="text-xs text-gray-500 mt-1">Complete</p>
              </div>
            </div>
          </div>

          {/* Courses List */}
          <div>
            <h3 className="text-gray-800 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#5EB8F5]" />
              Courses ({subject.courses.length})
            </h3>

            <div className="space-y-3">
              {subject.courses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={(e) => {
                    if (editingCourseId !== course.id) {
                      onCourseClick(course.id);
                    }
                  }}
                  className="bg-white rounded-[20px] p-4 shadow-md cursor-pointer hover:shadow-lg transition-all group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex-1">
                      {editingCourseId === course.id ? (
                        <div className="flex items-center gap-2 mb-1" onClick={e => e.stopPropagation()}>
                          <input
                            type="text"
                            value={editCourseTitle}
                            onChange={(e) => setEditCourseTitle(e.target.value)}
                            className="flex-1 bg-gray-50 border-none rounded-lg px-2 py-1 text-sm focus:ring-2 focus:ring-[#5EB8F5] outline-none"
                            autoFocus
                          />
                          <button onClick={() => handleUpdateCourse(course.id)} className="p-1 text-green-500 hover:bg-green-50 rounded-lg">
                            <Check className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <h4 className="text-gray-800">{course.title}</h4>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingCourseId(course.id);
                              setEditCourseTitle(course.title);
                            }}
                            className="p-1 text-gray-400 hover:text-gray-600 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                      <p className="text-xs text-gray-500 mt-1">
                        {course.lessons.filter(l => l.completed).length}/{course.lessons.length} lessons completed
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-2">
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${subject.color} rounded-full transition-all`}
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600">{course.progress}% complete</span>
                    {course.progress === 100 ? (
                      <span className="text-xs bg-[#A8E6CF] text-white px-2 py-1 rounded-full">
                        ✓ Completed
                      </span>
                    ) : course.progress > 0 ? (
                      <span className="text-xs bg-[#FFD97D] text-gray-700 px-2 py-1 rounded-full">
                        In Progress
                      </span>
                    ) : (
                      <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                        Not Started
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Add Course Button / Form */}
              <AnimatePresence mode="wait">
                {showAddCourse ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="bg-white rounded-[20px] p-4 shadow-md"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <input
                        type="text"
                        value={newCourseTitle}
                        onChange={(e) => setNewCourseTitle(e.target.value)}
                        placeholder="Enter course title..."
                        className="flex-1 bg-gray-50 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-[#5EB8F5] outline-none"
                        autoFocus
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={handleAddCourse}
                        className="flex-1 bg-gradient-to-r from-[#5EB8F5] to-[#4CA1D9] text-white py-2 rounded-xl text-sm font-medium"
                      >
                        Add Course
                      </button>
                      <button
                        onClick={() => setShowAddCourse(false)}
                        className="p-2 text-gray-400 hover:bg-gray-100 rounded-xl transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowAddCourse(true)}
                    className="w-full bg-white/50 border-2 border-dashed border-[#5EB8F5]/30 text-[#5EB8F5] py-4 rounded-[20px] flex items-center justify-center gap-2 hover:bg-white/80 transition-all"
                  >
                    <Plus className="w-5 h-5" />
                    <span>Add New Course</span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Continue Learning Button */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              // Find first incomplete course
              const incompleteCourse = subject.courses.find(c => c.progress < 100);
              if (incompleteCourse) {
                onCourseClick(incompleteCourse.id);
              } else if (subject.courses.length > 0) {
                // If all complete, go to the first course
                onCourseClick(subject.courses[0].id);
              }
            }}
            className="w-full bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] text-white py-4 rounded-[20px] shadow-lg flex items-center justify-center gap-2"
          >
            <BookOpen className="w-5 h-5" />
            <span>{subject.totalProgress === 100 ? "Review Courses" : "Continue Learning"}</span>
          </motion.button>
        </div>

        {/* Floating AI Tutor Button */}
      </div>
    </div>
  );
}