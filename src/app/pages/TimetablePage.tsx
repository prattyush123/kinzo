import {accountStore,write} from "../../auth/account";
import {localDate,minutes,overlaps} from "../data/academic.mjs";
import { PageLayout } from '../components/PageLayout';
import { Calendar, Clock, MapPin, Bell, Plus, GripVertical, X } from 'lucide-react';
import { motion, AnimatePresence, Reorder } from 'motion/react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

interface TimetablePageProps {
  onBack: () => void;
}

interface ScheduleItem {
  id: string;
  time: string;
  duration: string;
  activity: string;
  location: string;
  color: string;
  icon: string;
  completed: boolean;
  completedOn?:string;
}

type WeekSchedule = {
  [key: string]: ScheduleItem[];
};

export function TimetablePage({ onBack }: TimetablePageProps) {
  const [selectedDay, setSelectedDay] = useState<string>(new Date().toLocaleDateString("en-US",{weekday:"short"}));
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const [schedule,setSchedule]=useState<WeekSchedule>(()=>JSON.parse(accountStore.getItem("schedule")||"{}"));
  const [problem,setProblem]=useState(false);
  async function store(items:ScheduleItem[]){
    const next={...schedule,[selectedDay]:items};
    setSchedule(next);
    try{await write("schedule",JSON.stringify(next));setProblem(false)}
    catch{setProblem(true)}
  }
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({
    activity: '',
    time: '12:00',
    duration: '1h',
    location: 'Home',
    icon: '📚',
    color: 'from-[#5EB8F5] to-[#7EC8F7]'
  });

  const iconOptions = ['📚', '🔬', '💻', '🎨', '⚽', '📖', '🧪', '🌍', '🎵', '🎮', '🏊', '🧘', '🚀'];
  const colorOptions = [
    { id: 'blue', value: 'from-[#5EB8F5] to-[#7EC8F7]', bg: 'bg-[#5EB8F5]' },
    { id: 'green', value: 'from-[#A8E6CF] to-[#C1EDDB]', bg: 'bg-[#A8E6CF]' },
    { id: 'yellow', value: 'from-[#FFD97D] to-[#FFE29E]', bg: 'bg-[#FFD97D]' },
    { id: 'purple', value: 'from-[#B4A7D6] to-[#C9BFE3]', bg: 'bg-[#B4A7D6]' },
    { id: 'red', value: 'from-[#FF6B6B] to-[#FF8E8E]', bg: 'bg-[#FF6B6B]' },
  ];

  const currentSchedule=(schedule[selectedDay]||[]).map(t=>{
    const date=new Date();date.setDate(date.getDate()+(days.indexOf(selectedDay)-(date.getDay()+6)%7));
    return {...t,completed:t.completedOn===localDate(date)&&t.completed};
  });
  const handleAddTask=()=>{
    if(!newTask.activity.trim()||!newTask.time||!minutes(newTask.duration))return toast.error("Enter a task, time and duration such as 45m or 1h.");
    if(overlaps(newTask,currentSchedule))return toast.error("This overlaps another task or runs past midnight.");
    store([...currentSchedule,{...newTask,id:crypto.randomUUID(),completed:false}].sort((a,b)=>a.time.localeCompare(b.time)));
    setNewTask({...newTask,activity:""});setShowAddTask(false);
  };
  const handleToggleTask=(id:string)=>store(currentSchedule.map(t=>t.id===id?{...t,completed:!t.completed,completedOn:(()=>{const d=new Date();d.setDate(d.getDate()+days.indexOf(selectedDay)-(d.getDay()+6)%7);return localDate(d)})()}:t));
  const handleReorder=(items:ScheduleItem[])=>store(items);
  const completedCount = currentSchedule.filter(task => task.completed).length;
  const totalTasks = currentSchedule.length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  return (
    <PageLayout title="My Timetable 🗓️" onBack={onBack}>
      {/* Day Selector */}
      <div className="mb-6">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-5 py-2 rounded-full transition-all duration-300 whitespace-nowrap ${
                day === selectedDay
                  ? 'bg-gradient-to-r from-[#5EB8F5] to-[#A8E6CF] text-white shadow-lg scale-105'
                  : 'bg-white text-gray-600 shadow-md hover:shadow-lg'
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Completion Progress */}
      <div className="bg-gradient-to-br from-[#5EB8F5] to-[#A8E6CF] rounded-[20px] p-5 shadow-lg mb-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">Today's Completion</p>
            <h3 className="mt-1">{completionPercentage}%</h3>
            <p className="text-sm mt-1">{completedCount} of {totalTasks} tasks completed</p>
          </div>
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center">
            <div className="text-3xl">
              {completionPercentage === 100 ? '🎉' : completionPercentage >= 50 ? '💪' : '📚'}
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-800 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#5EB8F5]" />
            {selectedDay}'s Schedule
          </h3>
          <Button
            onClick={() => setShowAddTask(true)}
            size="sm"
            variant="ghost"
            className="text-[#5EB8F5] hover:text-[#4EA7E4] hover:bg-blue-50/50"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Task
          </Button>
        </div>

        <AnimatePresence>
          {problem&&<button onClick={()=>store(currentSchedule)}>Save failed · Retry</button>}
          {showAddTask && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 16 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className="bg-white rounded-[20px] p-5 shadow-lg overflow-hidden border border-gray-100"
            >
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-gray-800 font-medium">New Activity</h4>
                <Button onClick={() => setShowAddTask(false)} size="sm" variant="ghost" className="h-8 w-8 p-0">
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-500 font-medium mb-1 block">Activity Name</label>
                  <Input
                    value={newTask.activity}
                    onChange={(e) => setNewTask({ ...newTask, activity: e.target.value })}
                    placeholder="e.g. Science Revision"
                    onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-500 font-medium mb-1 block">Time</label>
                    <Input
                      type="time" aria-label="Time" value={newTask.time}
                      onChange={(e) => setNewTask({ ...newTask, time: e.target.value })}
                      placeholder="e.g. 5:00 PM"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 font-medium mb-1 block">Duration</label>
                    <Input
                      aria-label="Duration" value={newTask.duration}
                      onChange={(e) => setNewTask({ ...newTask, duration: e.target.value })}
                      placeholder="e.g. 45m"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-500 font-medium mb-1 block">Location</label>
                  <Input
                    value={newTask.location}
                    onChange={(e) => setNewTask({ ...newTask, location: e.target.value })}
                    placeholder="e.g. Study Room"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-500 font-medium mb-1 block">Icon</label>
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {iconOptions.map((icon) => (
                      <button
                        key={icon}
                        onClick={() => setNewTask({ ...newTask, icon })}
                        className={`text-2xl p-2 rounded-xl transition-all flex-shrink-0 ${
                          newTask.icon === icon ? 'bg-gray-100 scale-110 shadow-sm' : 'hover:bg-gray-50 opacity-50 hover:opacity-100'
                        }`}
                      >
                        {icon}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs text-gray-500 font-medium mb-1 block">Color Theme</label>
                  <div className="flex gap-3 mt-2">
                    {colorOptions.map((c) => (
                      <button
                        key={c.id}
                        onClick={() => setNewTask({ ...newTask, color: c.value })}
                        className={`w-8 h-8 rounded-full ${c.bg} transition-all duration-200 ${
                          newTask.color === c.value ? 'ring-4 ring-offset-2 ring-gray-300 scale-110' : 'hover:scale-105'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <Button 
                  onClick={handleAddTask} 
                  className="w-full bg-[#5EB8F5] hover:bg-[#4EA7E4] text-white mt-2"
                  disabled={!newTask.activity.trim()}
                >
                  Save Task
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Reorder.Group
          axis="y"
          values={currentSchedule}
          onReorder={handleReorder}
          className="space-y-4"
        >
          <AnimatePresence>
            {currentSchedule.map((item) => (
              <Reorder.Item
                key={item.id}
                value={item}
                className="flex gap-3"
              >
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`flex-1 bg-white rounded-[20px] p-4 shadow-md transition-all duration-300 ${
                    item.completed ? 'opacity-60' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => handleToggleTask(item.id)}
                      className={`w-6 h-6 rounded-full mt-1 transition-all duration-300 flex items-center justify-center flex-shrink-0 ${
                        item.completed
                          ? 'bg-[#A8E6CF]'
                          : 'border-2 border-gray-300 hover:border-[#A8E6CF]'
                      }`}
                    >
                      {item.completed && <span className="text-white text-sm">✓</span>}
                    </button>

                    <div className={`text-2xl bg-gradient-to-br ${item.color} p-2 rounded-xl flex-shrink-0`}>
                      {item.icon}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h4 className={`text-gray-800 ${item.completed ? 'line-through text-gray-400' : ''}`}>
                            {item.activity}
                            <button aria-label={"Remove "+item.activity} className="ml-3 p-2 text-rose-700" onClick={()=>store(currentSchedule.filter(t=>t.id!==item.id))}><X size={16}/></button>
                          </h4>
                          <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {item.time}
                            </span>
                            <span>⏱️ {item.duration}</span>
                          </div>
                          <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {item.location}
                          </p>
                        </div>
                        
                        <div className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 flex-shrink-0">
                          <GripVertical className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Reorder.Item>
            ))}
          </AnimatePresence>
        </Reorder.Group>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-white rounded-[20px] p-4 shadow-md text-center">
          <p className="text-2xl text-gray-800">{totalTasks}</p>
          <p className="text-xs text-gray-500 mt-1">Activities</p>
        </div>
        <div className="bg-white rounded-[20px] p-4 shadow-md text-center">
          <p className="text-2xl text-gray-800">{completedCount}</p>
          <p className="text-xs text-gray-500 mt-1">Completed</p>
        </div>
        <div className="bg-white rounded-[20px] p-4 shadow-md text-center">
          <p className="text-2xl text-gray-800">{totalTasks - completedCount}</p>
          <p className="text-xs text-gray-500 mt-1">Remaining</p>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="bg-gradient-to-br from-[#A8E6CF] to-[#C1EDDB] rounded-[20px] p-5 shadow-lg">
        <h4 className="text-gray-800 mb-2">💡 Pro Tip</h4>
        <p className="text-sm text-gray-700">
          Drag tasks to rearrange your schedule! Set reminders 10 minutes before each activity to stay on track.
        </p>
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
    </PageLayout>
  );
}
