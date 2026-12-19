import { AnimatePresence, motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { useWishlist } from '../../hooks/useWishlist';
import { LUXURY_EASE } from '../../utils/animations';

export function Toast() {
  const { toast, dismissToast } = useWishlist();

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[90] pointer-events-none flex justify-end px-4 sm:px-0"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="pointer-events-auto flex items-center gap-3 bg-[#0B104F] text-[#FAF8F3] border border-[#D4A017]/50 px-4 py-3 rounded-[2px] shadow-lg max-w-sm"
          >
            <span className="w-5 h-5 rounded-full bg-[#D4A017]/20 text-[#D4A017] flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs tracking-wide font-sans">{toast.message}</span>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="text-[#FAF8F3]/70 hover:text-[#FAF8F3] ml-1 p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
