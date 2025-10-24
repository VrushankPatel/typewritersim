import { useEffect, useRef, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";

const MAX_LINE_LENGTH = 70;

type KeystrokeType = "hard" | "soft";

export const Typewriter = () => {
  const [text, setText] = useState("");
  const [cursorPosition, setCursorPosition] = useState(0);
  const [keystrokeType, setKeystrokeType] = useState<KeystrokeType>("hard");
  const textareaRef = useRef<HTMLDivElement>(null);
  const keyStrikeAudioRef = useRef<HTMLAudioElement | null>(null);
  const carriageReturnAudioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio elements with authentic typewriter sounds
  useEffect(() => {
    const soundFile = keystrokeType === "hard" 
      ? '/sounds/keystrike-hard.mp3' 
      : '/sounds/keystrike-soft.mp3';
    
    keyStrikeAudioRef.current = new Audio(soundFile);
    keyStrikeAudioRef.current.volume = 0.3;
    
    carriageReturnAudioRef.current = new Audio('/sounds/carriage-return.mp3');
    carriageReturnAudioRef.current.volume = 0.4;
  }, [keystrokeType]);

  const playKeyStrike = useCallback(() => {
    if (keyStrikeAudioRef.current) {
      keyStrikeAudioRef.current.currentTime = 0;
      keyStrikeAudioRef.current.play().catch(() => {});
    }
  }, []);

  const playCarriageReturn = useCallback(() => {
    if (carriageReturnAudioRef.current) {
      carriageReturnAudioRef.current.currentTime = 0;
      carriageReturnAudioRef.current.play().catch(() => {});
    }
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Prevent default for Enter to control line breaks
      if (e.key === "Enter") {
        e.preventDefault();
        const newText = text.slice(0, cursorPosition) + "\n" + text.slice(cursorPosition);
        setText(newText);
        setCursorPosition(cursorPosition + 1);
        playCarriageReturn();
        return;
      }

      // Handle backspace - move cursor back (typewriter style)
      if (e.key === "Backspace") {
        e.preventDefault();
        if (cursorPosition > 0) {
          setCursorPosition(cursorPosition - 1);
          playKeyStrike();
        }
        return;
      }

      // Handle regular characters
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        
        // Get text before and after cursor
        const before = text.slice(0, cursorPosition);
        const after = text.slice(cursorPosition + 1); // Skip the character at cursor (overwrite it)
        
        // Check current line length
        const lines = (before + e.key).split("\n");
        const currentLine = lines[lines.length - 1] || "";
        
        // Check if we've reached max line length
        if (currentLine.length > MAX_LINE_LENGTH) {
          // Auto-wrap to next line
          const newText = before + "\n" + e.key + after;
          setText(newText);
          setCursorPosition(before.length + 2);
          playCarriageReturn();
        } else {
          const newText = before + e.key + after;
          setText(newText);
          setCursorPosition(cursorPosition + 1);
          playKeyStrike();
        }
      }
    },
    [text, cursorPosition, playKeyStrike, playCarriageReturn]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    // Auto-scroll to bottom when text changes
    if (textareaRef.current) {
      textareaRef.current.scrollTop = textareaRef.current.scrollHeight;
    }
  }, [text]);

  const handleClear = () => {
    setText("");
    setCursorPosition(0);
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Paper texture overlay */}
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: 'var(--paper-texture)',
          backgroundSize: '100px 100px',
        }}
      />
      
      {/* Main typewriter content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Controls - positioned absolutely */}
        <div className="absolute top-6 right-6 flex gap-2">
          <div className="flex gap-1 bg-background/80 border border-primary/20 rounded-md p-1">
            <Button
              onClick={() => setKeystrokeType("hard")}
              variant={keystrokeType === "hard" ? "default" : "ghost"}
              size="sm"
              className="text-xs"
            >
              Hard Stroke
            </Button>
            <Button
              onClick={() => setKeystrokeType("soft")}
              variant={keystrokeType === "soft" ? "default" : "ghost"}
              size="sm"
              className="text-xs"
            >
              Soft Stroke
            </Button>
          </div>
          <Button
            onClick={handleClear}
            variant="outline"
            size="sm"
            className="bg-background/80 hover:bg-background border-primary/20 hover:border-primary/40 transition-all"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Clear
          </Button>
        </div>

        {/* Typing area */}
        <div 
          ref={textareaRef}
          className="flex-1 p-12 md:p-20 overflow-y-auto cursor-text"
          onClick={() => textareaRef.current?.focus()}
        >
          <div className="max-w-4xl mx-auto">
            <pre className="font-typewriter text-lg md:text-xl leading-relaxed text-foreground whitespace-pre-wrap break-words">
              {text.slice(0, cursorPosition)}
              <span className="inline-block w-0.5 h-6 bg-foreground/70 animate-blink ml-0.5" />
              {text.slice(cursorPosition)}
            </pre>
          </div>
        </div>

        {/* Subtle instructions at bottom */}
        <div className="text-center py-4 text-xs text-muted-foreground/60 font-typewriter">
          Start typing to experience the vintage typewriter • {MAX_LINE_LENGTH} characters per line
        </div>
      </div>

      {/* Custom styles for blinking cursor */}
      <style>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s infinite;
        }
      `}</style>
    </div>
  );
};
