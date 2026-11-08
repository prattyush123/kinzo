import { AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export function SOSButton() {
  return (
    <button
      type="button"
      aria-label="Emergency SOS"
      onClick={() => toast.error('Demo mode: no emergency alert was sent.')}
      className="fixed bottom-24 left-6 z-40 grid h-16 w-16 place-items-center rounded-full bg-red-600 text-white shadow-lg"
    >
      <AlertCircle />
    </button>
  );
}
