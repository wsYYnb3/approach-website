import { useState, useEffect } from "react";

// USER JOURNEY — Approach app navigation
export const UserJourneyAnimation = () => {
  const [step, setStep] = useState(0);
  const pages = ["Sign Up", "Verify ID", "Send Signal", "Approach"];

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % pages.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-gradient-to-br from-primary/5 to-accent/10 rounded-lg p-4 flex flex-col items-center justify-center gap-4">
      <div className="w-full max-w-[200px] bg-card rounded-lg shadow-lg overflow-hidden border">
        <div className="h-4 bg-muted flex items-center gap-1 px-2">
          <div className="w-2 h-2 rounded-full bg-destructive/60" />
          <div className="w-2 h-2 rounded-full bg-accent" />
          <div className="w-2 h-2 rounded-full bg-primary/60" />
        </div>
        <div className="h-24 bg-background p-2 flex flex-col gap-2">
          <div className="h-3 bg-primary/20 rounded w-3/4 animate-pulse" />
          <div className="h-2 bg-muted rounded w-full" />
          <div className="h-2 bg-muted rounded w-2/3" />
          <div className="flex gap-1 mt-auto">
            <div className="h-4 bg-primary rounded px-2 text-[6px] text-primary-foreground flex items-center">
              {pages[step]}
            </div>
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        {pages.map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === step ? "bg-primary scale-125" : "bg-muted-foreground/30"
            }`}
          />
        ))}
      </div>
      <div className="text-xs font-medium text-foreground">{pages[step]}</div>
    </div>
  );
};

// SIGNAL & ALLOW — chat-style consent flow
export const AICoachingAnimation = () => {
  const [messages, setMessages] = useState<number[]>([]);

  useEffect(() => {
    const sequence = [0, 1, 2];
    let index = 0;
    const interval = setInterval(() => {
      if (index < sequence.length) {
        setMessages((prev) => [...prev, sequence[index]]);
        index++;
      } else {
        setMessages([]);
        index = 0;
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-gradient-to-br from-accent/5 to-primary/10 rounded-lg p-4 flex flex-col justify-end gap-2">
      <div className="flex flex-col gap-2 overflow-hidden">
        {messages.includes(0) && (
          <div className="animate-fade-in flex justify-end">
            <div className="bg-primary text-primary-foreground text-[8px] px-2 py-1 rounded-lg max-w-[70%]">
              Signal sent at The Rooftop
            </div>
          </div>
        )}
        {messages.includes(1) && (
          <div className="animate-fade-in flex justify-start">
            <div className="bg-muted text-foreground text-[8px] px-2 py-1 rounded-lg max-w-[70%]">
              James would like to approach
            </div>
          </div>
        )}
        {messages.includes(2) && (
          <div className="animate-fade-in flex justify-end">
            <div className="bg-primary text-primary-foreground text-[8px] px-2 py-1 rounded-lg max-w-[70%]">
              Allowed ✓
            </div>
          </div>
        )}
      </div>
      <div className="flex gap-1 pl-2">
        <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "0ms" }} />
        <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "150ms" }} />
        <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  );
};

// AI MATCHMAKER — vibe selector + progress
export const BoardGenerationAnimation = () => {
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const styles = ["Cocktails", "Coffee", "Dinner"];
  const [selectedStyle, setSelectedStyle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setGenerating(true);
      setProgress(0);
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(progressInterval);
            setTimeout(() => {
              setGenerating(false);
              setSelectedStyle((s) => (s + 1) % styles.length);
            }, 500);
            return 100;
          }
          return prev + 10;
        });
      }, 150);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/5 rounded-lg p-4 flex flex-col items-center justify-center gap-3">
      <div className="flex gap-1">
        {styles.map((style, i) => (
          <div
            key={style}
            className={`text-[7px] px-2 py-1 rounded-full transition-all duration-300 ${
              i === selectedStyle ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            }`}
          >
            {style}
          </div>
        ))}
      </div>
      <div className="w-20 h-20 rounded-lg border-2 border-dashed border-primary/30 flex items-center justify-center overflow-hidden bg-card">
        {generating ? (
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/30 animate-pulse flex items-center justify-center">
            <div className="text-[8px] font-medium text-foreground">{progress}%</div>
          </div>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/40 to-accent/50 flex items-center justify-center">
            <span className="text-[8px] text-foreground/70">✨</span>
          </div>
        )}
      </div>
      <div className="w-full max-w-[120px] h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-150 rounded-full"
          style={{ width: `${generating ? progress : 100}%` }}
        />
      </div>
    </div>
  );
};

// CONNECTION COMPLETED
export const GoalCompletionAnimation = () => {
  const [completed, setCompleted] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCompleted(true);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1500);
      setTimeout(() => setCompleted(false), 3000);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-gradient-to-br from-muted to-accent/5 rounded-lg p-4 flex flex-col items-center justify-center gap-3 relative overflow-hidden">
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 animate-bounce"
              style={{
                left: `${10 + i * 7}%`,
                top: `${Math.random() * 50}%`,
                animationDelay: `${i * 100}ms`,
                backgroundColor: `hsl(var(${["--primary", "--accent", "--primary", "--accent"][i % 4]}))`,
                borderRadius: i % 2 === 0 ? "50%" : "0",
              }}
            />
          ))}
        </div>
      )}
      <div className={`w-16 h-16 rounded-lg border shadow-lg transition-all duration-700 overflow-hidden ${completed ? "scale-110" : ""}`}>
        <div
          className={`w-full h-full transition-all duration-700 ${
            completed
              ? "bg-gradient-to-br from-primary via-accent to-primary/70"
              : "bg-gradient-to-br from-muted-foreground/30 to-muted-foreground/60 grayscale"
          }`}
        />
      </div>
      <div className="flex items-center gap-2">
        <div
          className={`w-4 h-4 rounded border-2 transition-all duration-300 flex items-center justify-center ${
            completed ? "bg-primary border-primary" : "border-muted-foreground/30"
          }`}
        >
          {completed && <span className="text-[8px] text-primary-foreground">✓</span>}
        </div>
        <span className="text-[8px] text-foreground">Approach Allowed</span>
      </div>
      <div className={`text-[8px] font-medium transition-colors duration-300 ${completed ? "text-primary" : "text-muted-foreground"}`}>
        {completed ? "Connected!" : "Awaiting consent..."}
      </div>
    </div>
  );
};

// SAFETY DASHBOARD
export const AdminWorkflowAnimation = () => {
  const [stats, setStats] = useState([12, 45, 89]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats([
        Math.floor(Math.random() * 20) + 10,
        Math.floor(Math.random() * 50) + 30,
        Math.floor(Math.random() * 30) + 70,
      ]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-gradient-to-br from-accent/10 to-primary/5 rounded-lg p-3 flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded bg-primary" />
        <span className="text-[8px] font-semibold text-foreground">Safety Center</span>
      </div>
      <div className="flex gap-2 flex-1">
        {[
          { label: "Verified", color: "bg-primary" },
          { label: "Active Signals", color: "bg-accent" },
          { label: "Trust Score", color: "bg-primary/70" },
        ].map((stat, i) => (
          <div key={stat.label} className="flex-1 bg-card rounded p-1.5 border">
            <div className="text-[10px] font-bold text-foreground transition-all duration-500">{stats[i]}</div>
            <div className="text-[6px] text-muted-foreground">{stat.label}</div>
            <div className={`h-1 ${stat.color} rounded-full mt-1`} style={{ width: `${stats[i]}%` }} />
          </div>
        ))}
      </div>
      <div className="bg-card rounded border p-1">
        {[1, 2, 3].map((row) => (
          <div key={row} className="flex gap-1 py-0.5 border-b last:border-0">
            <div className="w-2 h-2 rounded-full bg-muted" />
            <div className="flex-1 h-1.5 bg-muted rounded" />
            <div className="w-8 h-1.5 bg-primary/30 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
};
