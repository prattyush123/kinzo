import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, Check } from 'lucide-react';
import { useState } from 'react';

interface WelcomeTutorialProps {
  isOpen: boolean;
  onClose: () => void;
}

const tutorialSteps = [
  {
    title: 'Welcome to Kinzo! 🎉',
    description: 'Your complete child development platform combining safety, learning, and wellness.',
    icon: '🏡',
    color: 'from-[#5EB8F5] to-[#A8E6CF]',
  },
  {
    title: 'Learning Streak & XP',
    description: 'Study every day to build your streak and earn XP points. Level up and unlock badges!',
    icon: '🔥',
    color: 'from-[#FFD97D] to-[#FFE29E]',
  },
  {
    title: 'AI Study Buddy',
    description: 'Get personalized learning suggestions from your AI mentor. Complete tasks for double XP!',
    icon: '🤖',
    color: 'from-[#A8E6CF] to-[#C1EDDB]',
  },
  {
    title: 'Track Your Progress',
    description: 'See your learning stats with beautiful charts and radar diagrams. Monitor your growth!',
    icon: '📊',
    color: 'from-[#5EB8F5] to-[#7EC8F7]',
  },
  {
    title: 'Daily Reflections',
    description: 'Share how you feel after studying. Your emotional wellness matters to us!',
    icon: '💭',
    color: 'from-[#FF6B6B] to-[#FF8E8E]',
  },
  {
    title: 'Stay Safe',
    description: 'Use the SOS button anytime for emergencies. Your safety is our priority!',
    icon: '🚨',
    color: 'from-[#FF6B6B] to-[#FF8E8E]',
  },
];

export function WelcomeTutorial({ isOpen, onClose }: WelcomeTutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  const handleSkip = () => {
    onClose();
  };

  const currentTutorial = tutorialSteps[currentStep];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-center justify-center p-6"
          onClick={handleSkip}
        >
          <motion.div
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50 }}
            onClick={(e) => e.stopPropagation()}
            className={`bg-gradient-to-br ${currentTutorial.color} rounded-[24px] p-8 max-w-md w-full shadow-2xl relative`}
          >
            {/* Skip Button */}
            <button
              onClick={handleSkip}
              className="absolute top-4 right-4 bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>

            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="text-8xl text-center mb-6"
            >
              {currentTutorial.icon}
            </motion.div>

            {/* Content */}
            <div className="text-center text-white mb-6">
              <h2 className="mb-3">{currentTutorial.title}</h2>
              <p className="text-white/90">{currentTutorial.description}</p>
            </div>

            {/* Progress Dots */}
            <div className="flex justify-center gap-2 mb-6">
              {tutorialSteps.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all ${
                    index === currentStep
                      ? 'w-8 bg-white'
                      : index < currentStep
                      ? 'w-2 bg-white/80'
                      : 'w-2 bg-white/30'
                  }`}
                />
              ))}
            </div>

            {/* Navigation */}
            <div className="flex gap-3">
              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="flex-1 bg-white/20 hover:bg-white/30 text-white py-3 rounded-[16px] transition-all"
                >
                  Previous
                </button>
              )}
              
              <button
                onClick={handleNext}
                className="flex-1 bg-white text-gray-800 py-3 rounded-[16px] flex items-center justify-center gap-2 hover:shadow-lg transition-all"
              >
                <span>{currentStep === tutorialSteps.length - 1 ? 'Get Started' : 'Next'}</span>
                {currentStep === tutorialSteps.length - 1 ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <ChevronRight className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Step Counter */}
            <p className="text-center text-white/70 text-xs mt-4">
              {currentStep + 1} of {tutorialSteps.length}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
