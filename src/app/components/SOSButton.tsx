import {triggerSOS} from "../../auth/family";
import { AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export function SOSButton({inline=false}:{inline?:boolean}) {
  return (
    <button
      type="button"
      aria-label="Emergency SOS"
      onClick={() => triggerSOS().then(()=>toast.success('Alert posted to your linked parent dashboard.')).catch(e=>toast.error(e.message))}
      className={inline?"flex min-h-11 items-center gap-1.5 rounded-full bg-rose-50 px-3 text-sm font-bold text-rose-700":"fixed bottom-24 left-6 z-40 grid h-16 w-16 place-items-center rounded-full bg-red-600 text-white shadow-lg"}
    >
      <AlertCircle size={inline?18:24}/>{inline&&"SOS"}
    </button>
  );
}
