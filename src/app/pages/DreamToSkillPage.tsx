import { PageLayout } from '../components/PageLayout';
import { BookOpen, Award, Target, TrendingUp, Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Progress } from '../components/ui/progress';
import { useState } from 'react';
import { toast } from 'sonner';
import { ConfettiCelebration } from '../components/ConfettiCelebration';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

interface DreamToSkillPageProps {
  onBack: () => void;
}

interface Goal {
  id: string;
  name: string;
  progress: number;
  icon: string;
  color: string;
  completed: boolean;
}

interface Task {
  id: string;
  name: string;
  completed: boolean;
  points: number;
  time: string;
}

export function DreamToSkillPage({ onBack }: DreamToSkillPageProps) {
  const [goals, setGoals] = useState<Goal[]>([
    { id: '1', name: 'Master Class 10 Science', progress: 65, icon: '🔬', color: 'from-[#5EB8F5] to-[#7EC8F7]', completed: false },
    { id: '2', name: 'Strengthen Math Concepts', progress: 42, icon: '📐', color: 'from-[#A8E6CF] to-[#C1EDDB]', completed: false },
    { id: '3', name: 'Learn Social Science', progress: 78, icon: '🌍', color: 'from-[#FFD97D] to-[#FFE29E]', completed: false },
    { id: '4', name: 'Master Computer Science', progress: 55, icon: '💻', color: 'from-[#B4A7D6] to-[#C9BFE3]', completed: false },
    { id: '5', name: 'Explore Creative Writing', progress: 30, icon: '✍️', color: 'from-[#FF6B6B] to-[#FF8E8E]', completed: false },
    { id: '6', name: 'Grow in Art & Design', progress: 88, icon: '🎨', color: 'from-[#FFD97D] to-[#FFE29E]', completed: false },
  ]);

  const [todayTasks, setTodayTasks] = useState<Task[]>([
    { id: '1', name: 'Math Practice - Algebra', completed: true, points: 15, time: '20 min' },
    { id: '2', name: 'Spanish Lesson 12', completed: true, points: 20, time: '30 min' },
    { id: '3', name: 'Science Quiz - Chapter 5', completed: false, points: 25, time: '15 min' },
    { id: '4', name: 'Reading Assignment', completed: false, points: 10, time: '25 min' },
  ]);

  const badges = [
    { name: 'Quick Learner', emoji: '⚡', earned: true },
    { name: 'Math Star', emoji: '⭐', earned: true },
    { name: 'Consistent', emoji: '🔥', earned: true },
    { name: 'Perfect Week', emoji: '🏆', earned: false },
    { name: 'Mind Master', emoji: '🧠', earned: false },
    { name: 'Knowledge Pro', emoji: '📚', earned: false },
  ];

  const [showConfetti, setShowConfetti] = useState(false);
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newGoalName, setNewGoalName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('🎯');
  const [selectedColor, setSelectedColor] = useState('from-[#5EB8F5] to-[#7EC8F7]');

  const iconOptions = ['🎯', '📚', '✨', '💡', '🚀', '⭐', '🎸', '🎨', '🔬', '💻'];
  const colorOptions = [
    { id: 'blue', value: 'from-[#5EB8F5] to-[#7EC8F7]', bg: 'bg-[#5EB8F5]' },
    { id: 'green', value: 'from-[#A8E6CF] to-[#C1EDDB]', bg: 'bg-[#A8E6CF]' },
    { id: 'yellow', value: 'from-[#FFD97D] to-[#FFE29E]', bg: 'bg-[#FFD97D]' },
    { id: 'purple', value: 'from-[#B4A7D6] to-[#C9BFE3]', bg: 'bg-[#B4A7D6]' },
    { id: 'red', value: 'from-[#FF6B6B] to-[#FF8E8E]', bg: 'bg-[#FF6B6B]' },
  ];

  const handleToggleGoal = (goalId: string) => {
    setGoals(goals.map(goal => {
      if (goal.id === goalId) {
        const newCompleted = !goal.completed;
        if (newCompleted) {
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 3000);
          toast.success(`🎯 Goal Completed: '${goal.name}' — Great job, David!`);
          return { ...goal, completed: true, progress: 100 };
        } else {
          toast.info(`Goal '${goal.name}' marked as ongoing`);
          return { ...goal, completed: false, progress: goal.progress };
        }
      }
      return goal;
    }));
  };

  const handleToggleTask = (taskId: string) => {
    setTodayTasks(todayTasks.map(task => {
      if (task.id === taskId) {
        const newCompleted = !task.completed;
        if (newCompleted) {
          toast.success(`✔ Task Completed: ${task.name}`);
        }
        return { ...task, completed: newCompleted };
      }
      return task;
    }));
  };

  const handleAddGoal = () => {
    if (newGoalName.trim()) {
      const newGoal: Goal = {
        id: Date.now().toString(),
        name: newGoalName,
        progress: 0,
        icon: selectedIcon,
        color: selectedColor,
        completed: false,
      };
      
      setGoals([...goals, newGoal]);
      setNewGoalName('');
      setShowAddGoal(false);
      toast.success(`🎯 New goal added: '${newGoalName}'`);
    }
  };

  return (
    <PageLayout title="Dream to Skill Progress" onBack={onBack}>
      <ConfettiCelebration trigger={showConfetti} message="Goal Completed! 🎉" />
      
      {/* Add Goal Section */}
      <AnimatePresence>
        {showAddGoal && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-4 bg-white rounded-[20px] p-5 shadow-lg space-y-4"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-gray-800 font-medium">Add New Learning Goal</h4>
              <Button onClick={() => setShowAddGoal(false)} size="sm" variant="ghost" className="h-8 w-8 p-0">
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-500 font-medium mb-1 block">Goal Name</label>
                <Input
                  value={newGoalName}
                  onChange={(e) => setNewGoalName(e.target.value)}
                  placeholder="E.g. Master React Native..."
                  className="w-full"
                  onKeyDown={(e) => e.key === 'Enter' && handleAddGoal()}
                />
              </div>
              
              <div>
                <label className="text-xs text-gray-500 font-medium mb-1 block">Select Icon</label>
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                  {iconOptions.map((icon) => (
                    <button
                      key={icon}
                      onClick={() => setSelectedIcon(icon)}
                      className={`text-2xl p-2 rounded-xl transition-all flex-shrink-0 ${
                        selectedIcon === icon ? 'bg-gray-100 scale-110 shadow-sm' : 'hover:bg-gray-50 opacity-50 hover:opacity-100'
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="text-xs text-gray-500 font-medium mb-1 block">Select Color</label>
                <div className="flex gap-3 mt-2">
                  {colorOptions.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setSelectedColor(c.value)}
                      className={`w-8 h-8 rounded-full ${c.bg} transition-all duration-200 ${
                        selectedColor === c.value ? 'ring-4 ring-offset-2 ring-gray-300 scale-110' : 'hover:scale-105'
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              <Button 
                onClick={handleAddGoal} 
                className="w-full bg-[#5EB8F5] hover:bg-[#4EA7E4] text-white"
                disabled={!newGoalName.trim()}
              >
                Create Goal
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Learning Goals */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-800 flex items-center gap-2">
            <Target className="w-5 h-5 text-[#5EB8F5]" />
            My Learning Goals
          </h3>
          <Button
            onClick={() => setShowAddGoal(true)}
            size="sm"
            variant="ghost"
            className="text-[#5EB8F5] hover:text-[#4EA7E4]"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Goal
          </Button>
        </div>
        <div className="space-y-4">
          {goals.map((goal) => (
            <motion.div
              key={goal.id}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-[20px] p-5 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`text-3xl bg-gradient-to-br ${goal.color} p-3 rounded-xl`}>
                  {goal.icon}
                </div>
                <div className="flex-1">
                  <h4 className="text-gray-800">{goal.name}</h4>
                  <p className="text-sm text-gray-500">{goal.progress}% Complete</p>
                </div>
                <button
                  onClick={() => handleToggleGoal(goal.id)}
                  className={`w-10 h-10 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                    goal.completed
                      ? 'bg-[#A8E6CF] border-[#A8E6CF] scale-110'
                      : 'bg-white border-gray-300 hover:border-[#A8E6CF]'
                  }`}
                >
                  {goal.completed && <span className="text-white">✓</span>}
                </button>
              </div>
              <Progress value={goal.progress} className="h-2" />
              {goal.completed && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-[#A8E6CF] mt-2"
                >
                  Completed 🎉
                </motion.p>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Today's Tasks */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#A8E6CF]" />
          Track what you've learned today
        </h3>
        <div className="space-y-3">
          {todayTasks.map((task) => (
            <motion.div
              key={task.id}
              whileTap={{ scale: 0.98 }}
              className={`bg-white rounded-[20px] p-4 shadow-md transition-all duration-300 ${
                task.completed ? 'opacity-60' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleToggleTask(task.id)}
                  className={`w-6 h-6 rounded-full transition-all duration-300 flex items-center justify-center ${
                    task.completed ? 'bg-[#A8E6CF]' : 'border-2 border-gray-300 hover:border-[#A8E6CF]'
                  }`}
                >
                  {task.completed && <span className="text-white text-sm">✓</span>}
                </button>
                <div className="flex-1">
                  <p className={`${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                    {task.name}
                  </p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-gray-500">⏱️ {task.time}</span>
                    <span className="text-xs text-[#FFD97D]">🏆 {task.points} pts</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Badges Collection */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-[#FFD97D]" />
          My Badges
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {badges.map((badge, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: badge.earned ? 1.1 : 1 }}
              className={`bg-white rounded-[20px] p-4 shadow-md text-center ${
                !badge.earned ? 'opacity-30 grayscale' : ''
              }`}
            >
              <div className="text-4xl mb-2">{badge.emoji}</div>
              <p className="text-xs text-gray-700">{badge.name}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Weekly Stats */}
      <div className="bg-gradient-to-br from-[#5EB8F5] to-[#A8E6CF] rounded-[20px] p-5 shadow-lg">
        <div className="flex items-center justify-between text-white">
          <div>
            <p className="text-sm opacity-90">This Week</p>
            <h3 className="mt-1">12 Tasks Completed</h3>
            <p className="text-sm mt-1">+240 Focus Points</p>
          </div>
          <div className="text-5xl">
            <TrendingUp className="w-12 h-12" />
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
