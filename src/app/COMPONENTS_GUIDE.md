# 📦 SafeNest Components Guide

## Complete Component Reference for Award-Winning Features

---

## 🎯 Core Learning Components (NEW - Award Features)

### 1. `LearningStreakCard.tsx`
**Purpose**: Main streak and XP tracking display  
**Features**:
- Daily learning streak counter with fire emoji 🔥
- XP progress bar showing path to next level
- Current level display (e.g., "Level 3")
- Total XP earned
- Confetti celebration on milestones
- Motivational messages for 7+ day streaks

**Props**:
- `streakDays`: number of consecutive learning days
- `totalXP`: cumulative experience points
- `currentLevel`: student's current level
- `xpToNextLevel`: XP needed for next level
- `currentXP`: current XP in this level

---

### 2. `WeeklyLearningGraph.tsx`
**Purpose**: Visual learning activity tracking  
**Features**:
- Bar chart and line chart options
- Weekly/monthly view toggle
- Total minutes and daily average stats
- Interactive tooltips
- Smart insights based on patterns
- Recharts integration for smooth animations

**No Props** - Uses internal mock data (can be connected to backend)

---

### 3. `AIMentor.tsx`
**Purpose**: AI study companion chatbot  
**Features**:
- Floating button with notification badge
- Chat interface with messages
- Quick action suggestions
- Auto-responses to user queries
- Personalized task recommendations
- Expandable/collapsible chat window

**No Props** - Self-contained component

---

### 4. `SkillRadarChart.tsx`
**Purpose**: Skill progress visualization dashboard  
**Features**:
- Radar chart showing 6 skill areas
- Overall skill score percentage
- Color-coded skill strengths
- Achievement badges (gold, silver, bronze)
- Weekly goal tracker with progress bar
- Recharts polar/radar chart integration

**No Props** - Uses internal skill data (can be connected to backend)

---

### 5. `ReflectionFeedback.tsx`
**Purpose**: Post-learning emotional check-in  
**Features**:
- Modal dialog with mood selection
- 4 mood options with emojis and colors
- Optional text note field
- XP bonus reward display
- Success animation on submit
- Auto-closes after submission

**Props**:
- `onClose`: Function to close modal
- `onSubmit`: Function receiving (mood, note)

---

### 6. `DailyReflectionPrompt.tsx`
**Purpose**: Reminder card for daily reflection  
**Features**:
- Gradient background with sparkle animation
- Progress indicator showing reflections this week
- Call-to-action button
- Brain icon for mental wellness theme

**Props**:
- `onClick`: Function to trigger reflection modal

---

### 7. `Leaderboard.tsx`
**Purpose**: Collaborative learning rankings  
**Features**:
- Weekly XP-based rankings
- Privacy mode toggle (hide other names)
- Top 3 medal icons (gold, silver, bronze)
- Current user highlighting
- Streak display for each user
- Privacy notice when enabled

**No Props** - Uses internal leaderboard data

---

### 8. `ConfettiCelebration.tsx`
**Purpose**: Celebration animations for achievements  
**Features**:
- 50 particle confetti explosion
- Random colors from SafeNest palette
- Success message display
- Auto-cleanup after 3 seconds
- Triggered on milestones (streak, level up)

**Props**:
- `trigger`: boolean to activate celebration
- `message`: custom celebration text

---

### 9. `AchievementToast.tsx`
**Purpose**: Achievement unlock notifications  
**Features**:
- Slide-in toast from right side
- Achievement icon with animation
- XP reward display
- Auto-dismiss after 5 seconds
- Progress bar showing time remaining
- Close button for manual dismiss

**Props**:
- `achievement`: Object with {id, title, description, icon, xpReward}
- `onClose`: Function to dismiss toast

---

### 10. `WelcomeTutorial.tsx`
**Purpose**: First-time user onboarding  
**Features**:
- 6-step walkthrough of features
- Large icons and clear descriptions
- Progress dots indicator
- Next/Previous navigation
- Skip option
- Step counter

**Props**:
- `isOpen`: boolean to show/hide tutorial
- `onClose`: Function when tutorial completes

---

## 📱 Main Page Components

### 11. `LearningPage.tsx`
**Purpose**: Main learning dashboard page  
**Features**:
- Integrates all learning components
- Header with stats summary
- Reflection button in header
- Skill progress cards with XP
- Achievements list
- Recommended goals
- AI Mentor integration
- Bottom navigation

**Props**:
- `onTabChange`: Function to switch tabs
- `onNavigateToDreamToSkill`: Function to navigate to details

---

### 12. `HealthPage.tsx`
**Purpose**: Health and wellness dashboard  
**Features**:
- Today's vital stats (heart rate, hydration, sleep, SpO₂)
- Health score display
- Daily health goals with progress
- Recent activities log
- Weekly summary cards
- Link to detailed health charts

**Props**:
- `onTabChange`: Function to switch tabs
- `onNavigateToHealthChart`: Function to navigate to charts

---

### 13. `EmergencyPage.tsx`
**Purpose**: Emergency and safety features  
**Features**:
- SOS alert button
- Quick call to parent buttons
- Live location map preview
- Location sharing toggle
- Nearby services list (hospital, police)
- Safety tips section

**Props**:
- `onTabChange`: Function to switch tabs

---

### 14. `ProfilePage.tsx`
**Purpose**: User profile and settings  
**Features**:
- Profile photo and basic info
- Login details section
- Health data summary
- Learning summary stats
- Edit profile mode
- Device settings
- Logout button

**Props**:
- `onTabChange`: Function to switch tabs

---

## 🏠 Home Dashboard Components

### 15. `GreetingBanner.tsx` (ENHANCED)
**Purpose**: Personalized greeting with streak  
**Features**:
- Time-aware greeting (morning/afternoon/evening)
- User avatar
- Learning streak display with fire icon
- Current level with star icon
- Settings button

**No Props** - Uses internal data

---

### 16. `QuickStats.tsx`
**Purpose**: Health metrics overview  
**Features**:
- Heart rate, hydration, sleep cards
- Color-coded with gradients
- Icon for each metric
- Scrollable horizontal layout

**No Props** - Uses mock health data

---

### 17. `FocusTracker.tsx`
**Purpose**: Circular progress tracker for focus points  
**Features**:
- Circular progress ring
- Current points / total points
- Percentage display
- Gradient colors
- Click to see details

**Props**:
- `onClick`: Function to navigate to details page

---

### 18. `DreamToSkillCard.tsx`
**Purpose**: Learning goals card  
**Features**:
- Gradient background
- Icon and title
- Click to expand

**Props**:
- `onClick`: Function to navigate

---

### 19. `ScreenTimeCard.tsx`
**Purpose**: Screen time overview card  
**Features**:
- Gradient background
- Time remaining display
- Click to see details

**Props**:
- `onClick`: Function to navigate

---

### 20. `TimetableCard.tsx`
**Purpose**: Daily schedule card  
**Features**:
- Gradient background
- Next activity preview
- Click to see full schedule

**Props**:
- `onClick`: Function to navigate

---

### 21. `HealthChartCard.tsx`
**Purpose**: Health data card  
**Features**:
- Gradient background
- Heart icon
- Click to see charts

**Props**:
- `onClick`: Function to navigate

---

### 22. `SOSButton.tsx`
**Purpose**: Emergency alert button  
**Features**:
- Floating red button
- Pulse animation
- Fixed position
- High z-index for always visible

**No Props** - Standalone emergency button

---

### 23. `BottomNavbar.tsx`
**Purpose**: Main navigation bar  
**Features**:
- 5 tabs: Home, Learning, Health, Emergency, Profile
- Active state with glow effect
- Icon animations
- Smooth transitions

**Props**:
- `activeTab`: current active tab string
- `onTabChange`: Function receiving tab name

---

## 📄 Detail Pages

### 24. `DreamToSkillPage.tsx`
**Purpose**: Detailed learning path view  
**Features**:
- Current goal progress
- Milestone timeline
- Skill breakdown
- Back button to home

**Props**:
- `onBack`: Function to navigate back

---

### 25. `ScreenTimePage.tsx`
**Purpose**: Detailed screen time management  
**Features**:
- Daily usage charts
- App breakdown
- Focus mode toggle
- Usage history

**Props**:
- `onBack`: Function to navigate back

---

### 26. `TimetablePage.tsx`
**Purpose**: Full daily schedule  
**Features**:
- Timeline view
- Color-coded activities
- Time slots
- Edit functionality

**Props**:
- `onBack`: Function to navigate back

---

### 27. `HealthChartPage.tsx`
**Purpose**: Detailed health analytics  
**Features**:
- Multiple health charts
- Weekly/monthly views
- Trend analysis
- Health insights

**Props**:
- `onBack`: Function to navigate back

---

### 28. `FocusTrackerPage.tsx`
**Purpose**: Detailed focus point breakdown  
**Features**:
- Badge progression system
- Activity log
- Point earning methods
- Rewards catalog

**Props**:
- `onBack`: Function to navigate back

---

## 🎨 Shared UI Components

All components in `/components/ui/` are from **shadcn/ui**:
- `progress.tsx` - Progress bars
- `avatar.tsx` - User avatars
- `button.tsx` - Buttons
- `card.tsx` - Card containers
- `dialog.tsx` - Modal dialogs
- `tabs.tsx` - Tab navigation
- And many more...

---

## 🚀 How to Use Components

### Example: Adding Celebration to a Component

```tsx
import { ConfettiCelebration } from './components/ConfettiCelebration';
import { useState } from 'react';

function MyComponent() {
  const [celebrate, setCelebrate] = useState(false);

  const handleAchievement = () => {
    setCelebrate(true);
    setTimeout(() => setCelebrate(false), 3000);
  };

  return (
    <>
      <ConfettiCelebration 
        trigger={celebrate} 
        message="Level Up! 🎉" 
      />
      <button onClick={handleAchievement}>
        Complete Task
      </button>
    </>
  );
}
```

### Example: Showing Achievement Toast

```tsx
import { AchievementToast } from './components/AchievementToast';
import { useState } from 'react';

function MyComponent() {
  const [achievement, setAchievement] = useState(null);

  const handleUnlock = () => {
    setAchievement({
      id: '1',
      title: 'Math Champion',
      description: 'Completed 50 math challenges',
      icon: '🏆',
      xpReward: 100
    });
  };

  return (
    <>
      <AchievementToast 
        achievement={achievement}
        onClose={() => setAchievement(null)}
      />
      <button onClick={handleUnlock}>
        Unlock Achievement
      </button>
    </>
  );
}
```

---

## 📊 Data Flow

```
App.tsx (Main Router)
  ├── Home Page
  │   ├── GreetingBanner (shows streak)
  │   ├── QuickStats
  │   ├── FocusTracker
  │   └── Dashboard Cards
  │
  ├── Learning Page ⭐ (Award Features!)
  │   ├── LearningStreakCard
  │   ├── SkillRadarChart
  │   ├── WeeklyLearningGraph
  │   ├── Leaderboard
  │   ├── DailyReflectionPrompt
  │   ├── AIMentor (floating)
  │   └── ReflectionFeedback (modal)
  │
  ├── Health Page
  ├── Emergency Page
  └── Profile Page
```

---

## 🎯 Next Steps for Backend Integration

1. **Replace mock data** in components with API calls
2. **Add Supabase** for data persistence
3. **Connect to wearables** for real health data
4. **Implement notifications** for streaks and achievements
5. **Add parent dashboard** with data sync

---

## 📝 Notes

- All components use **SafeNest color palette**
- Animations use **Motion/React** library
- Charts use **Recharts** library
- Icons use **lucide-react** library
- Responsive design with **Tailwind CSS**

---

**You now have a complete library of award-winning components!** 🏆
