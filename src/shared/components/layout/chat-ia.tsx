"use client";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Loader2, Mic, Plus, Send } from "lucide-react";
import { Sheet, SheetContent } from "@shared/components/ui/sheet";

type PropsType = {
  open?: boolean;
  handleCloseSheet?: () => void;
};

function ChatIA({ open, handleCloseSheet }: PropsType) {
  const [value, setValue] = useState("");
  const [sending, setSending] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [lineCount, setLineCount] = useState(1);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {}, []);

  useEffect(() => {
    if (inputRef.current) {
      const textarea = inputRef.current;
      const lineHeight = 20; // Approximate line height in pixels
      const minHeight = 40;

      // Reset height to calculate scroll height
      textarea.style.height = "auto";
      const scrollHeight = textarea.scrollHeight;
      const calculatedLines = Math.max(
        1,
        Math.floor((scrollHeight - 16) / lineHeight)
      ); // 16px for padding

      setLineCount(calculatedLines);

      if (calculatedLines <= 12) {
        // Auto-expand for 1-12 lines
        textarea.style.height = `${Math.max(minHeight, scrollHeight)}px`;
        textarea.style.overflowY = "hidden";
      } else {
        // Fixed height with scroll for 12+ lines
        textarea.style.height = `${minHeight + 11 * lineHeight}px`; // 12 lines total
        textarea.style.overflowY = "auto";
      }
    }
  }, [value]);

  return (
    <Sheet
      open={open}
      onOpenChange={() => handleCloseSheet && handleCloseSheet()}
    >
      <SheetContent>
        <div className="grid flex-1 auto-rows-min gap-6 px-4 place-content-center">
          <div className="flex gap-4 items-center flex-col px-5">
            <img src="/assets/imgs/icon-chat.svg" className="w-10" />
            <h4 className="text-[#787C99] text-xl text-center">
              Chat con IA,{" "}
              <span className=" text-accent-foreground">
                ¿en qué puedo ayudarte hoy?
              </span>
            </h4>
          </div>
        </div>
        <div className="border-t border-zinc-200/60 p-4 dark:border-zinc-800">
          <div
            className={clsx(
              "mx-auto flex flex-col rounded-2xl border bg-white shadow-sm dark:bg-zinc-950 transition-all duration-200",
              "max-w-3xl border-zinc-300 dark:border-zinc-700 p-3"
            )}
          >
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Escribe tu pregunta aquí..."
                rows={1}
                className={clsx(
                  "w-full resize-none bg-transparent text-sm outline-none placeholder:text-zinc-400 transition-all duration-200",
                  "px-0 py-2 min-h-[40px] text-left"
                )}
                style={{
                  height: "auto",
                  overflowY: lineCount > 12 ? "auto" : "hidden",
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    //handleSend()
                  }
                }}
              />
            </div>

            <div className="flex items-center justify-between mt-2">
              <button
                className="inline-flex shrink-0 items-center justify-center rounded-full p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-300 transition-colors"
                title="Add attachment"
              >
                <Plus className="h-4 w-4" />
              </button>
              {/* <ComposerActionsPopover>
                <button
                  className="inline-flex shrink-0 items-center justify-center rounded-full p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-300 transition-colors"
                  title="Add attachment"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </ComposerActionsPopover> */}

              <div className="flex items-center gap-1 shrink-0">
                <button
                  className="inline-flex items-center justify-center rounded-full p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-300 transition-colors"
                  title="Voice input"
                >
                  <Mic className="h-4 w-4" />
                </button>
                <button
                  //onClick={handleSend}
                  disabled={sending || !value.trim()}
                  className={clsx(
                    "inline-flex shrink-0 items-center gap-2 rounded-full bg-zinc-900 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:bg-white dark:text-zinc-900",
                    (sending || !value.trim()) &&
                      "opacity-50 cursor-not-allowed"
                  )}
                >
                  {sending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4 -ml-[3px]" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-2 max-w-3xl px-1 text-[11px] text-zinc-500 dark:text-zinc-400">
            Presione{" "}
            <kbd className="rounded border border-zinc-300 bg-zinc-50 px-1 dark:border-zinc-600 dark:bg-zinc-800">
              Enter
            </kbd>{" "}
            para enviar ·{" "}
            <kbd className="rounded border border-zinc-300 bg-zinc-50 px-1 dark:border-zinc-600 dark:bg-zinc-800">
              Shift
            </kbd>
            +
            <kbd className="rounded border border-zinc-300 bg-zinc-50 px-1 dark:border-zinc-600 dark:bg-zinc-800">
              Enter
            </kbd>{" "}
            para un salto de línea.
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default ChatIA;
