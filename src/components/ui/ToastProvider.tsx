"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLang } from "@/components/providers/LangProvider";
import { CloseIcon } from "@/components/ui/icons";

type Tone = "success" | "error";
interface Toast {
  id: number;
  title: string;
  desc?: string;
  tone: Tone;
}

interface ToastApi {
  toast: (t: { title: string; desc?: string; tone?: Tone }) => void;
  /** Take the note down, e.g. when the order panel opens over it. */
  clear: () => void;
}

const ToastContext = createContext<ToastApi>({ toast: () => {}, clear: () => {} });

export function useToast(): ToastApi {
  return useContext(ToastContext);
}

export default function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const idRef = useRef(0);
  const { t: tr } = useLang();

  const remove = useCallback((id: number) => {
    setToasts((s) => s.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback<ToastApi["toast"]>(
    ({ title, desc, tone = "success" }) => {
      const id = ++idRef.current;
      // One note at a time: the newest replaces the last one.
      setToasts([{ id, title, desc, tone }]);
      setTimeout(() => remove(id), 4800);
    },
    [remove],
  );

  const clear = useCallback(() => setToasts([]), []);
  const api = useMemo(() => ({ toast, clear }), [toast, clear]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div role="status" className="pointer-events-none fixed inset-x-4 top-[calc(var(--rail-h)+6px)] z-(--z-toast) flex flex-col items-end gap-2">
        {toasts.map((t) => (
          <div key={t.id} className="toast-in ticket pointer-events-auto w-full max-w-xs">
            <div className="ticket-torn flex items-start gap-3 py-3 pb-5 pl-4 pr-1.5">
              <div className="flex-1 pt-1.5">
                <p className={`text-lg font-bold leading-tight ${t.tone === "error" ? "text-pepper" : ""}`}>{t.title}</p>
                {t.desc && <p className="mt-0.5 font-ticket text-[15px]">{t.desc}</p>}
              </div>
              <button type="button" onClick={() => remove(t.id)} aria-label={tr("cart.close")} className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center">
                <CloseIcon width={16} height={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
