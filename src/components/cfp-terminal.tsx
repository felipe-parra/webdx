import React, {
  type CSSProperties,
  useState,
  useRef,
  useEffect,
  useCallback,
} from "react";

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/** Core branding colors and typography configuration */
interface BrandingConfig {
  accent: string;
  accent_alt: string;
  background: string;
  surface: string;
  muted: string;
  font_mono: string;
}

/** Event metadata and configuration */
interface EventConfig {
  id: string;
  name: string;
  organizer: string;
  edition: string;
  date: string;
  cfp_deadline: string;
  website: string;
  branding: BrandingConfig;
}

/** A single track category for talk submissions */
interface Track {
  id: string;
  label: string;
  icon: string;
  description: string;
  badge?: string;
  idea_matrix: string[];
}

/** A presentation format option */
interface Format {
  id: string;
  label: string;
  tag: string;
  duration_min: number;
  description: string;
}

/** Bootstrap sequence line for terminal startup animation */
interface BootSequenceLine {
  text: string;
  delay: number;
  style?:
    | "accent"
    | "dim"
    | "error"
    | "warn"
    | "success"
    | "info"
    | "muted"
    | "default";
}

/** Terminal UI text prompts */
interface TerminalPrompts {
  category: string;
  format: string;
  topic_strategy: string;
  topic_matrix_loading: string;
  topic_matrix_select: string;
  topic_manual: string;
  author: string;
  abstract: string;
  compile: string;
  success: string;
  export_prompt: string;
  post_export: string;
}

/** Terminal output line entry */
interface TerminalLine {
  id: string;
  text: string;
  style:
    | "accent"
    | "dim"
    | "error"
    | "warn"
    | "success"
    | "info"
    | "muted"
    | "default";
  isNew: boolean;
  delay: number;
}

/** Terminal configuration including boot sequence and easter eggs */
interface TerminalConfig {
  prompt_symbol: string;
  boot_sequence: BootSequenceLine[];
  prompts: TerminalPrompts;
  easter_eggs: Record<string, string>;
}

/** Output format specifications */
interface OutputConfig {
  json_schema: Record<string, string>;
  image: {
    width: number;
    height: number;
    bg: string;
    format: string;
  };
}

/** LocalStorage key names */
interface StorageKeys {
  draft_key: string;
  visit_count_key: string;
  fingerprint_key: string;
  last_seen_key: string;
  honeypot_key: string;
  secret_key: string;
}

/** Complete CFP application configuration */
interface CFPConfig {
  event: EventConfig;
  tracks: Track[];
  formats: Format[];
  terminal: TerminalConfig;
  output: OutputConfig;
  storage: StorageKeys;
}

/** User proposal payload */
interface CFPPayload {
  track: string;
  format: string;
  author: string;
  title: string;
  abstract: string;
}

/** Draft save state */
interface CFPDraft {
  payload: CFPPayload;
  step: string;
  savedAt: string;
}

/** Exported proposal JSON */
interface ExportedProposal {
  event: string;
  speaker: string;
  track: string;
  format: string;
  title: string;
  abstract: string;
  duration_min: number;
  status: string;
  submitted_at: string;
}

/** Honeypot easter egg storage */
interface HoneypotData {
  type: string;
  message: string;
  hint: string;
}

/** Secret easter egg storage */
interface SecretData {
  "👀": string;
  "🔍": string;
  "🧑‍💻": string;
  "💡": string;
  "🔐": string;
  _internal_note: string;
}

/** Fingerprint tracking data */
type FingerPrintData = string;

// ============================================================================
// CFP CONFIGURATION — Standardized following OpenCFP / Sessionize patterns
// Single source of truth. Swap this object for any event — zero code changes.
// ============================================================================
const CFP_CONFIG: CFPConfig = {
  event: {
    id: "dx-session-2026",
    name: "Monthly DX Session",
    organizer: "Developer Experience Guild",
    edition: "v1.0.4",
    date: "2026-03-15T18:00:00Z",
    cfp_deadline: "2026-03-01T23:59:59Z",
    website: "https://dx.internal.dev",
    branding: {
      accent: "#00FF41",
      accent_alt: "#FFB000",
      background: "#0a0a0a",
      surface: "#111111",
      muted: "#333333",
      font_mono: "'Fira Code', 'JetBrains Mono', 'Cascadia Code', monospace",
    },
  },

  tracks: [
    {
      id: "frontend",
      label: "Frontend Health & Architecture",
      icon: "⚡",
      description: "React, Core Web Vitals, component architecture",
      badge: "[CODE PARAMEDIC]",
      idea_matrix: [
        "Preventative Medicine: Diagnosing tech debt in real-time with react-doctor",
        "Frontend Endurance: Architecting components that survive the test of time",
        "Checking Vitals: Extreme optimization of Core Web Vitals",
        "React Server Components: Are We Just Re-inventing PHP?",
      ],
    },
    {
      id: "backend",
      label: "Serverless & Backend Optimization",
      icon: "🐍",
      description: "AWS Lambda, Python, APIs, performance tuning",
      badge: "[MASTER OF REGEX]",
      idea_matrix: [
        "Living on the Edge: Reducing latency to zero with AWS Lambda@Edge",
        "Cold Starts & Hot Takes: Tuning Python Lambdas for peak performance",
        "Black Magic with Regex: Parsing the unparseable in milliseconds",
        "From Notebook to Production: Shipping Python Scripts as Microservices",
      ],
    },
    {
      id: "ai",
      label: "AI News, Agents & LLMs",
      icon: "🤖",
      description: "LLMs, MCP Servers, Prompt Engineering, AI workflows",
      badge: "[AI WHISPERER]",
      idea_matrix: [
        "Prompt Engineering: Squeezing Claude in VSCode without leaking company secrets",
        "Building a Local MCP Server: Connecting AI to our internal APIs",
        "From Autocomplete to Agents: AI workflows for refactoring Legacy Code",
        "The State of AI: How LLMs and Agents are actually changing the way we write code",
        "What the heck are MCP Servers and why should you care right now?",
      ],
    },
    {
      id: "tooling",
      label: "Tools & Workflow Automation",
      icon: "🔧",
      description: "CI/CD, CLI tools, dotfiles, local dev environments",
      badge: "[AUTOMATION NINJA]",
      idea_matrix: [
        "Stop Doing It Manually: Automating your dev workflow to save 10 hours a week",
        "Beyond the Basics: Advanced tooling setups for Modern Web Development",
        "The Ultimate Dev Environment: Dotfiles, CLI tools, and terminal magic",
        "Zero-Downtime Deploys: The Lies We Tell Ourselves",
      ],
    },
    {
      id: "career",
      label: "Career Impact & Architecture",
      icon: "🏗️",
      description: "System design, scaling stories, dev economy, career growth",
      badge: "[CAREER STRATEGIST]",
      idea_matrix: [
        "Building a Brand as a Developer: Practical lessons from the creator economy",
        "The Solopreneur Mindset inside a Corporate Job: Owning your impact and scaling your worth",
        "Future-Proofing Your Career: Staying strictly relevant in the age of automated coding",
        "The 'It Works on My Machine' Post-Mortem: Tales from the Trenches",
      ],
    },
  ],

  formats: [
    {
      id: "talk",
      label: "Talk",
      tag: "Deep dive",
      duration_min: 30,
      description: "Structured presentation with slides",
    },
    {
      id: "demo",
      label: "Demo",
      tag: "Show me the code",
      duration_min: 20,
      description: "Live coding, no slides allowed",
    },
    {
      id: "philosophy",
      label: "Philosophy",
      tag: "Hot takes",
      duration_min: 25,
      description: "Soft skills, dev culture, opinions",
    },
    {
      id: "motivation",
      label: "Motivation",
      tag: "War stories",
      duration_min: 15,
      description: "Post-mortems, lessons learned, inspiration",
    },
  ],

  terminal: {
    prompt_symbol: "❯",
    boot_sequence: [
      { text: "Booting DX_SESSION_OS v1.0.4...", delay: 0 },
      { text: "Loading JS modules.............. [OK]", delay: 400 },
      { text: "Initializing Python venv........ [OK]", delay: 700 },
      { text: "Establishing secure connection.. [OK]", delay: 1000 },
      { text: "", delay: 1200 },
      {
        text: "Welcome to the Monthly DX Session — Call for Papers.",
        delay: 1400,
        style: "accent",
      },
      {
        text: 'Type "start" to initialize a new proposal.',
        delay: 1700,
        style: "dim",
      },
    ],
    prompts: {
      category: "SELECT YOUR WEAPON (Track):",
      format: "DEFINE SESSION PARAMETERS (Format):",
      topic_strategy:
        "TOPIC ACQUISITION:\nDo you have a title, or need to query the Idea Matrix?",
      topic_matrix_loading: "QUERYING IDEA MATRIX",
      topic_matrix_select: "Select a pre-compiled topic:",
      topic_manual: "ENTER TOPIC TITLE:",
      author: "Please authenticate.\nEnter your Git author name:",
      abstract: "Describe your talk in ≤280 chars (tweet-sized pitch):",
      compile: "Compiling proposal...",
      success: "BUILD SUCCESSFUL ✓",
      export_prompt: "Choose your action:",
      post_export: "What now?",
    },
    easter_eggs: {
      sudo: "Nice try. This incident will be reported. 🚨",
      "rm -rf": "Permission denied. You are not root here.",
      "rm -rf /": "☠️  Filesystem intact. HR has been notified.",
      exit: "There is no escape. Only proposals.",
      quit: "SIGTERM received. Just kidding, you're still here.",
      vim: "You've entered vim. Good luck getting out. (Hint: type :q! ...wait, that won't work here either.)",
      emacs: "M-x butterfly... nothing happened. Try vim instead. Oh wait.",
      "git push --force":
        "Force push rejected. We have branch protection here.",
      "git blame": "It was you. It's always you.",
      "npm install": "node_modules: 847MB. Patience: 0MB.",
      "pip install": "Breaking system packages since 2024.",
      "cargo build":
        "🦀 Compiling... ownership verified. Borrow checker approves your CFP.",
      "console.log": "You're already in the console. We see you. 👀",
      "cat /etc/passwd": "root:x:0:0:Nice try hacker:/root:/bin/nope",
      whoami: "You tell us — that's what the author field is for.",
      pwd: "/home/dev/procrastinating-instead-of-submitting-a-talk",
      ls: "README.md  node_modules/  .env.local  secrets.txt(just-kidding)",
      "ls -la": ".git/  .husky/  .env.YOU_WISH  total: 42",
      ping: "PONG 🏓 — latency: 0ms (we're local, remember?)",
      curl: "HTTP/418 I'm a teapot. Also, this is a terminal, not Postman.",
      man: "No manual entry for procrastination. Try 'start' instead.",
      top: "PID 1: cfp-daemon — CPU: 100% (of your attention, hopefully)",
      nvm: "nvm, we already loaded the right version. Trust us.",
      "docker run":
        "🐳 Container started. Nothing inside. Just like your proposal so far.",
      make: "make: *** No targets specified. Did you mean 'make proposal'?",
      "make proposal": "Now you're talking. Type 'start' to actually do it.",
      please: "Since you asked nicely... type 'start'. 🙏",
      hello: "Hello, fellow human developer! 👋 Type 'start' when ready.",
      hi: "Hey! 👋 Ready to submit a talk?",
      "42": "The answer to life, the universe, and... your CFP submission.",
      xkcd: "https://xkcd.com/1597/ — Git. That's it. That's the talk.",
      matrix:
        "You're already in it. Look at your screen. Green text. Dark background. 🟢",
      hack: "ACCESS GRANTED... to the CFP form. Type 'start'.",
      password: "hunter2 — wait, all I see is *******",
      ":q!": "This isn't vim... OR IS IT? (It's not. Type 'start'.)",
      ":wq":
        "Saved... nothing. Because this isn't vim. But nice muscle memory.",
    },
  },

  output: {
    json_schema: {
      event: "string",
      speaker: "string",
      track: "string",
      format: "string",
      title: "string",
      abstract: "string",
      duration_min: "number",
      status: "string",
      submitted_at: "ISO8601",
    },
    image: { width: 800, height: 420, bg: "#0a0a0a", format: "png" },
  },

  // localStorage keys — intentionally developer-friendly naming.
  // If a dev opens DevTools > Application > LocalStorage, they'll find these.
  storage: {
    draft_key: "__cfp_draft_dont_delete_pls",
    visit_count_key: "__cfp_visits_we_are_counting",
    fingerprint_key: "__cfp_we_know_who_you_are_jk",
    last_seen_key: "__cfp_last_seen_nostalgia",
    honeypot_key: "__cfp_definitely_not_a_cookie",
    secret_key: "__cfp_yes_we_name_our_vars_like_this_on_purpose",
  },
};

// ============================================================================
// STORAGE LAYER — Hybrid persistence with generic type support
// ============================================================================
class StorageService {
  private _mem: Map<string, unknown> = new Map();

  private async _get<T>(key: string): Promise<T | null> {
    // 1. Try window.storage (artifact persistence)
    try {
      const r = await (
        window as unknown as {
          storage: {
            get: (key: string) => Promise<{ value: string } | undefined>;
          };
        }
      ).storage?.get(key);
      if (r?.value) return JSON.parse(r.value) as T;
    } catch {
      // Silently fail
    }

    // 2. Try localStorage
    try {
      const v = localStorage.getItem(key);
      if (v) return JSON.parse(v) as T;
    } catch {
      // Silently fail
    }

    // 3. In-memory fallback
    return this._mem.has(key) ? (this._mem.get(key) as T) : null;
  }

  private async _set<T>(key: string, val: T): Promise<void> {
    const json = JSON.stringify(val);
    this._mem.set(key, val);

    // Write to BOTH storages
    try {
      await (
        window as unknown as {
          storage: { set: (key: string, value: string) => Promise<void> };
        }
      ).storage?.set(key, json);
    } catch {
      // Silently fail
    }

    try {
      localStorage.setItem(key, json);
    } catch {
      // Silently fail
    }
  }

  private async _remove(key: string): Promise<void> {
    this._mem.delete(key);
    try {
      await (
        window as unknown as {
          storage: { delete: (key: string) => Promise<void> };
        }
      ).storage?.delete(key);
    } catch {
      // Silently fail
    }
    try {
      localStorage.removeItem(key);
    } catch {
      // Silently fail
    }
  }

  async saveDraft(payload: CFPPayload, step: string): Promise<void> {
    await this._set<CFPDraft>(CFP_CONFIG.storage.draft_key, {
      payload,
      step,
      savedAt: new Date().toISOString(),
    });
  }

  async loadDraft(): Promise<CFPDraft | null> {
    return this._get<CFPDraft>(CFP_CONFIG.storage.draft_key);
  }

  async clearDraft(): Promise<void> {
    await this._remove(CFP_CONFIG.storage.draft_key);
  }

  async trackVisit(): Promise<number> {
    const { storage } = CFP_CONFIG;
    const count = ((await this._get<number>(storage.visit_count_key)) ?? 0) + 1;
    await this._set<number>(storage.visit_count_key, count);
    await this._set<string>(storage.last_seen_key, new Date().toISOString());

    if (count === 1) {
      await this._set<HoneypotData>(storage.honeypot_key, {
        type: "🍯",
        message: "This isn't a real cookie. But now you're curious.",
        hint: "Try typing 'honeypot' in the terminal.",
      });
      await this._set<SecretData>(storage.secret_key, {
        "👀": "Sí, nombramos nuestras variables así a propósito.",
        "🔍": "Ya vimos que estás leyendo esto.",
        "🧑‍💻": "Te lo esperábamos. Los devs siempre husmean en localStorage.",
        "💡": "Pro tip: Hay más Easter eggs. Intenta 'konami', 'xkcd', o '42'.",
        "🔐": "No hay secretos aquí... o sí? (spoiler: no, pero te hicimos buscar)",
        _internal_note:
          "If you're reading this in prod, congratulations. You are the target audience.",
      });
    }

    if (count === 3) {
      await this._set<FingerPrintData>(
        storage.fingerprint_key,
        "Tercera visita. Ya eres parte del equipo. Solo falta tu propuesta.",
      );
    }

    if (count >= 5) {
      await this._set<FingerPrintData>(
        storage.fingerprint_key,
        `${count} visitas y aún no mandas tu propuesta? Esto ya es personal.`,
      );
    }

    return count;
  }

  async getVisitCount(): Promise<number> {
    return (await this._get<number>(CFP_CONFIG.storage.visit_count_key)) ?? 0;
  }
}

const Storage = new StorageService();

// ============================================================================
// CONSOLE EASTER EGGS — fire once on mount
// ============================================================================
const fireConsoleEggs = (): void => {
  const a = CFP_CONFIG.event.branding.accent;
  console.log(
    `%c
  ██████╗ ██╗  ██╗    ███████╗███████╗███████╗███████╗██╗ ██████╗ ███╗   ██╗
  ██╔══██╗╚██╗██╔╝    ██╔════╝██╔════╝██╔════╝██╔════╝██║██╔═══██╗████╗  ██║
  ██║  ██║ ╚███╔╝     ███████╗█████╗  ███████╗███████╗██║██║   ██║██╔██╗ ██║
  ██║  ██║ ██╔██╗     ╚════██║██╔══╝  ╚════██║╚════██║██║██║   ██║██║╚██╗██║
  ██████╔╝██╔╝ ██╗    ███████║███████╗███████║███████║██║╚██████╔╝██║ ╚████║
  ╚═════╝ ╚═╝  ╚═╝    ╚══════╝╚══════╝╚══════╝╚══════╝╚═╝ ╚═════╝ ╚═╝  ╚═══╝`,
    `color: ${a}; font-size: 10px; font-family: monospace;`,
  );
  console.log(
    "%c⚠️  ALTO AHÍ, DEVELOPER ⚠️",
    "color: #FFB000; font-size: 18px; font-weight: bold; text-shadow: 1px 1px 0 #000;",
  );
  console.log(
    "%cSabíamos que ibas a abrir la consola. Los devs siempre lo hacen.",
    "color: #888; font-size: 13px;",
  );
  console.log(
    "%c¿Buscas bugs? No hay. ¿Buscas secretos? ...tal vez.",
    "color: #888; font-size: 13px;",
  );
  console.log(
    "%cPista: Revisa localStorage. Nombramos las keys con cariño. 🍯",
    "color: #666; font-size: 11px; font-style: italic;",
  );
  console.log(
    `%c// TODO: Dejar de procrastinar y enviar tu propuesta.`,
    "color: #555; font-size: 11px;",
  );
  console.log(
    `%c// FIXME: El dev que lee esto aún no ha hecho submit.`,
    "color: #ff5555; font-size: 11px;",
  );
  console.log(
    `%c// HACK: Si llegaste hasta aquí, mereces dar una charla sobre DevTools.`,
    "color: #50fa7b; font-size: 11px;",
  );
  if (typeof window !== "undefined") {
    const win = window as unknown as Record<string, unknown>;

    win.__cfp_secret = () => {
      console.log(
        "%c🎉 Encontraste la función secreta!",
        "color: #50fa7b; font-size: 14px;",
      );
      console.log(
        "%cAhora ve y escribe 'konami' en la terminal.",
        "color: #888; font-size: 12px;",
      );
      return "Achievement unlocked: Console Spelunker 🏆";
    };

    win.__cfp_lore =
      "Si estás leyendo el source code, ya sabes demasiado. Pero nos caes bien.";

    Object.defineProperty(win, "__CFP_CONFIG__", {
      get() {
        console.log(
          "%c👁️  Te cachamos espiando la config.",
          "color: #FFB000; font-size: 12px;",
        );
        return CFP_CONFIG;
      },
    });
  }
};

// ============================================================================
// COMPONENTS
// ============================================================================

interface TermLineProps {
  children: React.ReactNode;
  style?:
    | "accent"
    | "dim"
    | "error"
    | "warn"
    | "success"
    | "info"
    | "muted"
    | "default";
  isNew?: boolean;
  delay?: number;
}

const TermLine: React.FC<TermLineProps> = ({
  children,
  style,
  isNew = false,
  delay = 0,
}) => {
  const [visible, setVisible] = useState(!isNew);

  useEffect(() => {
    if (isNew) {
      const t = setTimeout(() => setVisible(true), delay);
      return () => clearTimeout(t);
    }
  }, [isNew, delay]);

  const styleMap: Record<string, string> = {
    accent: CFP_CONFIG.event.branding.accent,
    dim: "#666",
    error: "#ff5555",
    warn: CFP_CONFIG.event.branding.accent_alt,
    success: "#50fa7b",
    info: "#8be9fd",
    muted: "#888",
    default: "#ccc",
  };

  const lineStyle: CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(4px)",
    transition: "opacity 0.25s ease, transform 0.25s ease",
    lineHeight: 1.7,
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    color: styleMap[style || "default"],
  };

  return <div style={lineStyle}>{children}</div>;
};

interface ProgressBarProps {
  onComplete?: () => void;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const steps = [10, 25, 40, 55, 70, 85, 95, 100];
    let index = 0;
    const interval = setInterval(() => {
      if (index < steps.length) {
        setProgress(steps[index]);
        index++;
      } else {
        clearInterval(interval);
        onComplete?.();
      }
    }, 120);
    return () => clearInterval(interval);
  }, [onComplete]);

  const filledBars = Math.floor(progress / 4);
  const emptyBars = 25 - filledBars;

  return (
    <div style={{ color: CFP_CONFIG.event.branding.accent, lineHeight: 1.7 }}>
      {"[" +
        "█".repeat(filledBars) +
        "░".repeat(emptyBars) +
        "] " +
        progress +
        "%"}
    </div>
  );
};

interface OptionChipProps {
  label: string;
  index: number;
  onClick: (index: string) => void;
  accent: string;
}

const OptionChip: React.FC<OptionChipProps> = ({
  label,
  index,
  onClick,
  accent,
}) => {
  const [hovered, setHovered] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.stopPropagation();
    onClick(String(index));
  };

  const buttonStyle: CSSProperties = {
    background: hovered ? `${accent}1a` : `${accent}0c`,
    border: `1px solid ${hovered ? accent + "66" : accent + "33"}`,
    color: accent,
    fontFamily: CFP_CONFIG.event.branding.font_mono,
    fontSize: "clamp(11px, 2vw, 13px)",
    padding: "8px 12px",
    borderRadius: 4,
    cursor: "pointer",
    transition: "all 0.15s ease",
    whiteSpace: "normal",
    lineHeight: 1.4,
    textAlign: "left",
    transform: hovered ? "translateX(4px)" : "translateX(0)",
    flex: "0 1 auto",
    width: "fit-content",
    maxWidth: "100%",
    wordBreak: "break-word",
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={buttonStyle}
    >
      <span style={{ opacity: 0.5, marginRight: 8 }}>[{index}]</span>
      {label}
    </button>
  );
};

interface OptionsBarProps {
  options: string[] | null;
  onSelect: (value: string) => void;
  accent: string;
}

const OptionsBar: React.FC<OptionsBarProps> = ({
  options,
  onSelect,
  accent,
}) => {
  if (!options || options.length === 0) return null;

  return (
    <div
      style={
        {
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          padding: "12px 0 8px",
          alignItems: "flex-start",
        } as CSSProperties
      }
    >
      {options.map((opt, i) => (
        <OptionChip
          key={`${opt}-${i}`}
          label={opt}
          index={i + 1}
          onClick={onSelect}
          accent={accent}
        />
      ))}
    </div>
  );
};

// ============================================================================
// STATE MACHINE
// ============================================================================

const AppStep = {
  BOOT: "boot",
  IDLE: "idle",
  DRAFT_PROMPT: "draft_prompt",
  TRACK: "track",
  FORMAT: "format",
  TOPIC_STRATEGY: "topic_strategy",
  TOPIC_SELECT: "topic_select",
  TITLE: "title",
  AUTHOR: "author",
  ABSTRACT: "abstract",
  COMPILING: "compiling",
  EXPORT: "export",
  POST_EXPORT: "post_export",
} as const;

type AppStep = (typeof AppStep)[keyof typeof AppStep];

const STEP_ORDER: AppStep[] = [
  AppStep.IDLE,
  AppStep.TRACK,
  AppStep.FORMAT,
  AppStep.TOPIC_STRATEGY,
  AppStep.TITLE,
  AppStep.AUTHOR,
  AppStep.ABSTRACT,
];

const getPrevStep = (current: AppStep): AppStep | null => {
  if (current === AppStep.TOPIC_SELECT) return AppStep.TOPIC_STRATEGY;
  if (current === AppStep.EXPORT || current === AppStep.POST_EXPORT)
    return AppStep.ABSTRACT;
  const idx = STEP_ORDER.indexOf(current);
  return idx > 0 ? STEP_ORDER[idx - 1] : null;
};

// ============================================================================
// MAIN APP
// ============================================================================

const CFPTerminalApp: React.FC = () => {
  const { event, tracks, formats, terminal } = CFP_CONFIG;
  const { accent, background, surface, font_mono } = event.branding;

  const [step, setStep] = useState<AppStep>(AppStep.BOOT);
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState<string>("");
  const [payload, setPayload] = useState<CFPPayload>({
    track: "",
    format: "",
    author: "",
    title: "",
    abstract: "",
  });
  const [options, setOptions] = useState<string[] | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [copied, setCopied] = useState<boolean>(false);
  // For tracking konami code input sequence
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_konamiBuffer, setKonamiBuffer] = useState<string[]>([]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const consoleFired = useRef<boolean>(false);
  const draftChecked = useRef<boolean>(false);

  // ---- Console eggs (once) ----
  useEffect(() => {
    if (!consoleFired.current) {
      consoleFired.current = true;
      fireConsoleEggs();
      Storage.trackVisit().then((v) => {
        if (v > 1)
          console.log(
            `%c👋 Visita #${v}. Sí, contamos. No, no es creepy.`,
            "color: #FFB000; font-size: 12px;",
          );
      });
    }
  }, []);

  // ---- Auto-scroll & Auto-focus ----
  const isDisabled = step === AppStep.BOOT || step === AppStep.COMPILING;

  useEffect(() => {
    if (scrollRef.current)
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lines, step, options]);

  useEffect(() => {
    if (!isDisabled) {
      // Small delay to ensure DOM is ready after state changes
      const t = setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      return () => clearTimeout(t);
    }
  }, [isDisabled, step, lines, options]);

  const focusInput = useCallback((): void => {
    if (!isDisabled) {
      inputRef.current?.focus();
    }
  }, [isDisabled]);

  // ---- Helpers ----
  const pushLines = useCallback((nl: TerminalLine[]): void => {
    setLines((prev) => [...prev, ...nl]);
  }, []);

  const pushInput = useCallback(
    (text: string): void => {
      pushLines([
        {
          id: `in-${Date.now()}`,
          text: `${terminal.prompt_symbol} ${text}`,
          style: "info",
          isNew: true,
          delay: 0,
        },
      ]);
    },
    [pushLines, terminal.prompt_symbol],
  );

  const pushOutput = useCallback(
    (
      text: string,
      style: TerminalLine["style"] = "default",
      delay: number = 0,
    ): void => {
      pushLines([
        {
          id: `out-${Date.now()}-${Math.random()}`,
          text,
          style,
          isNew: true,
          delay,
        },
      ]);
    },
    [pushLines],
  );

  const clearOpts = useCallback((): void => {
    setOptions(null);
  }, []);

  // ---- Step presenters ----
  const showTrackStep = useCallback(
    (delay: number = 0): void => {
      pushOutput(terminal.prompts.category, "accent", delay);
      setOptions(
        tracks.map(
          (t) => `${t.icon} ${t.label}${t.badge ? ` ${t.badge}` : ""}`,
        ),
      );
      setStep(AppStep.TRACK);
    },
    [pushOutput, terminal.prompts.category, tracks],
  );

  const showFormatStep = useCallback(
    (delay: number = 0): void => {
      pushOutput(terminal.prompts.format, "accent", delay);
      setOptions(formats.map((f) => `${f.label} — ${f.tag}`));
      setStep(AppStep.FORMAT);
    },
    [pushOutput, terminal.prompts.format, formats],
  );

  const showTopicStrategy = useCallback(
    (delay: number = 0): void => {
      pushOutput(terminal.prompts.topic_strategy, "accent", delay);
      setOptions(["I have my own title", "Generate ideas for me"]);
      setStep(AppStep.TOPIC_STRATEGY);
    },
    [pushOutput, terminal.prompts.topic_strategy],
  );

  const showTopicSelect = useCallback(
    (delay: number = 0): void => {
      const tr = tracks.find((t) => t.id === payload.track);
      const ideas = tr?.idea_matrix ?? [];
      pushOutput(
        `${terminal.prompts.topic_matrix_loading} FOR '${tr?.label}'... [OK]`,
        "warn",
        delay,
      );
      pushOutput(terminal.prompts.topic_matrix_select, "accent", delay + 200);
      setOptions(ideas);
      setStep(AppStep.TOPIC_SELECT);
    },
    [
      pushOutput,
      terminal.prompts.topic_matrix_loading,
      terminal.prompts.topic_matrix_select,
      tracks,
      payload.track,
    ],
  );

  const showTitleStep = useCallback(
    (delay: number = 0): void => {
      pushOutput(terminal.prompts.topic_manual, "accent", delay);
      clearOpts();
      setStep(AppStep.TITLE);
    },
    [pushOutput, terminal.prompts.topic_manual, clearOpts],
  );

  const showAuthorStep = useCallback(
    (delay: number = 0): void => {
      pushOutput(terminal.prompts.author, "accent", delay);
      clearOpts();
      setStep(AppStep.AUTHOR);
    },
    [pushOutput, terminal.prompts.author, clearOpts],
  );

  const showAbstractStep = useCallback(
    (delay: number = 0): void => {
      pushOutput(terminal.prompts.abstract, "accent", delay);
      clearOpts();
      setStep(AppStep.ABSTRACT);
    },
    [pushOutput, terminal.prompts.abstract, clearOpts],
  );

  const showExportStep = useCallback(
    (delay: number = 0): void => {
      pushOutput(terminal.prompts.export_prompt, "accent", delay);
      setOptions(["Copy JSON to clipboard", "Download image card"]);
      setStep(AppStep.EXPORT);
    },
    [pushOutput, terminal.prompts.export_prompt],
  );

  const showPostExport = useCallback(
    (delay: number = 0): void => {
      pushOutput(terminal.prompts.post_export, "accent", delay);
      setOptions([
        "Copy JSON again",
        "Download image again",
        "New proposal",
        "Exit session",
      ]);
      setStep(AppStep.POST_EXPORT);
    },
    [pushOutput, terminal.prompts.post_export],
  );

  // ---- Boot ----
  useEffect(() => {
    const bootLines: TerminalLine[] = terminal.boot_sequence.map((item, i) => ({
      id: `boot-${i}`,
      text: item.text,
      style: item.style || (item.text.includes("[OK]") ? "success" : "dim"),
      delay: item.delay,
      isNew: true,
    }));
    const t1 = setTimeout(() => pushLines(bootLines), 0);
    const maxDelay = Math.max(...terminal.boot_sequence.map((b) => b.delay));
    const t2 = setTimeout(async () => {
      // Check for draft
      const draft = await Storage.loadDraft();
      if (
        draft &&
        draft.payload &&
        draft.payload.track &&
        !draftChecked.current
      ) {
        draftChecked.current = true;
        const saved = new Date(draft.savedAt);
        const ago = Math.round((Date.now() - saved.getTime()) / 60000);
        const timeStr =
          ago < 60 ? `${ago}min ago` : `${Math.round(ago / 60)}h ago`;
        pushOutput(`Draft detected (saved ${timeStr}). Resume?`, "warn", 200);
        setOptions(["Resume draft", "Start fresh"]);
        setStep(AppStep.DRAFT_PROMPT);
      } else {
        setStep(AppStep.IDLE);
      }
    }, maxDelay + 600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [pushOutput, pushLines, terminal.boot_sequence]);

  // ---- Persist draft ----
  useEffect(() => {
    const skipSteps: AppStep[] = [
      AppStep.BOOT,
      AppStep.IDLE,
      AppStep.DRAFT_PROMPT,
      AppStep.COMPILING,
    ];
    if (!skipSteps.includes(step) && payload.track) {
      Storage.saveDraft(payload, step);
    }
  }, [payload, step]);

  // ---- Back navigation ----
  const goBack = useCallback((): void => {
    const prev = getPrevStep(step);
    if (!prev || prev === AppStep.IDLE) {
      pushOutput("Already at the beginning. Type 'start'.", "warn");
      clearOpts();
      setStep(AppStep.IDLE);
      return;
    }
    pushOutput("← Going back...", "dim", 0);
    setTimeout(() => {
      switch (prev) {
        case AppStep.TRACK:
          showTrackStep(100);
          break;
        case AppStep.FORMAT:
          showFormatStep(100);
          break;
        case AppStep.TOPIC_STRATEGY:
          showTopicStrategy(100);
          break;
        case AppStep.TITLE:
          showTitleStep(100);
          break;
        case AppStep.AUTHOR:
          showAuthorStep(100);
          break;
        case AppStep.ABSTRACT:
          showAbstractStep(100);
          break;
        default:
          break;
      }
    }, 100);
  }, [
    step,
    pushOutput,
    clearOpts,
    showTrackStep,
    showFormatStep,
    showTopicStrategy,
    showTitleStep,
    showAuthorStep,
    showAbstractStep,
  ]);

  // ---- Easter egg checker ----
  const checkEasterEgg = useCallback(
    (cmd: string): boolean => {
      const eggs = terminal.easter_eggs;
      if (cmd === "help") {
        pushOutput(
          `Available commands:\n  start    — Begin a new CFP submission\n  back     — Go to previous step\n  clear    — Clear terminal\n  reset    — Reset current session\n  status   — Show CFP deadline info\n  draft    — Show saved draft info\n  help     — This message\n  ...and maybe a few secrets. 🤫`,
          "dim",
        );
        clearOpts();
        return true;
      }
      if (cmd === "clear") {
        setLines([]);
        return true;
      }
      if (cmd === "reset") {
        setPayload({
          track: "",
          format: "",
          author: "",
          title: "",
          abstract: "",
        });
        Storage.clearDraft(); // fire-and-forget
        clearOpts();
        setStep(AppStep.IDLE);
        pushOutput(
          "Session reset. Draft cleared. Type 'start' to begin.",
          "warn",
        );
        return true;
      }
      if (cmd === "status") {
        Storage.getVisitCount().then((v) => {
          pushOutput(
            `Event: ${event.name}\nDeadline: ${new Date(event.cfp_deadline).toLocaleDateString()}\nStatus: OPEN\nVisits: ${v}`,
            "accent",
          );
        });
        return true;
      }
      if (cmd === "draft") {
        Storage.loadDraft().then((d) => {
          if (d)
            pushOutput(
              `Saved draft:\n${JSON.stringify(d.payload, null, 2)}\nSaved at: ${d.savedAt}`,
              "dim",
            );
          else pushOutput("No draft found.", "dim");
        });
        return true;
      }
      if (cmd === "back") {
        goBack();
        return true;
      }
      if (cmd === "konami" || cmd === "↑↑↓↓←→←→ba") {
        pushOutput(
          "🎮 KONAMI CODE ACCEPTED\n+30 lives. Extra credit on your proposal.\nYou are now a Level 99 Speaker.",
          "success",
        );
        return true;
      }
      if (cmd === "honeypot" || cmd === "🍯") {
        pushOutput(
          "🍯 You found the honeypot!\nCheck localStorage key: '__cfp_definitely_not_a_cookie'\nWe left something there for you.",
          "warn",
        );
        return true;
      }
      if (cmd === "coffee" || cmd === "café") {
        pushOutput(
          "☕ HTTP 418: I'm a teapot.\nBut seriously, go get coffee. Your talk will be better for it.",
          "warn",
        );
        return true;
      }
      if (cmd === "lgtm") {
        pushOutput(
          "👍 LGTM — Looks Good To Merge.\nNow if only your proposal was this easy to approve...",
          "success",
        );
        return true;
      }
      if (cmd === "ship it" || cmd === "shipit") {
        pushOutput(
          "🚀 SHIPPING...\nWait, you haven't submitted anything yet.",
          "error",
        );
        return true;
      }
      if (cmd === "friday deploy" || cmd === "deploy friday") {
        pushOutput(
          "🔥 DEPLOYING ON FRIDAY?\nBold strategy. Let's see if it pays off.\n(Narrator: It did not.)",
          "error",
        );
        return true;
      }
      if (cmd === "it works on my machine") {
        pushOutput(
          "🐳 Then we'll ship your machine.\n...that's literally what Docker does.",
          "warn",
        );
        return true;
      }
      if (cmd === "stackoverflow" || cmd === "stack overflow") {
        pushOutput(
          "📋 *copies answer*\n*doesn't read the accepted answer*\n*deploys to production*\nClassic.",
          "dim",
        );
        return true;
      }
      if (cmd === "chatgpt" || cmd === "gpt") {
        pushOutput(
          "🤖 Sorry, wrong AI.\nThis terminal was built with ✨vibes✨ and good old-fashioned code.",
          "warn",
        );
        return true;
      }
      if (cmd === "copilot") {
        pushOutput(
          "👨‍✈️ Tab Tab Tab Tab...\n*accepts suggestion without reading it*\nWe've all been there.",
          "dim",
        );
        return true;
      }
      if (cmd === "/dev/null") {
        pushOutput(
          "Your productivity has been redirected to /dev/null.\nAs expected.",
          "dim",
        );
        return true;
      }
      if (cmd === "undefined" || cmd === "null" || cmd === "nan") {
        pushOutput(
          `Ah yes, ${cmd}. The three horsemen of JavaScript debugging.`,
          "error",
        );
        return true;
      }
      if (cmd === "🦀" || cmd === "rust") {
        pushOutput(
          "🦀 REWRITE IT IN RUST!\n...someone will suggest this during your Q&A. Be prepared.",
          "warn",
        );
        return true;
      }
      if (cmd === "thanks" || cmd === "gracias" || cmd === "thx") {
        pushOutput("De nada, dev. Now go submit that talk. 🙌", "success");
        return true;
      }
      if (cmd === "about") {
        pushOutput(
          `DX Session CFP Terminal ${event.edition}\nBuilt with React + Canvas + vibes\n© ${event.organizer}\n\nTip: There are ${Object.keys(eggs).length + 15}+ easter eggs. Can you find them all?`,
          "dim",
        );
        return true;
      }
      if (eggs[cmd]) {
        pushOutput(eggs[cmd], "error");
        return true;
      }
      return false;
    },
    [
      terminal.easter_eggs,
      pushOutput,
      clearOpts,
      event.name,
      event.cfp_deadline,
      event.edition,
      event.organizer,
      goBack,
    ],
  );

  // ---- JSON export ----
  const exportJSON = useCallback((): void => {
    const tr = tracks.find((t) => t.id === payload.track);
    const fm = formats.find((f) => f.id === payload.format);

    if (!tr || !fm) {
      pushOutput("Error: Track or format not found.", "error");
      return;
    }

    const out: ExportedProposal = {
      event: event.name,
      speaker: payload.author,
      track: tr.label,
      format: fm.label,
      title: payload.title,
      abstract: payload.abstract,
      duration_min: fm.duration_min,
      status: "ready_to_rock",
      submitted_at: new Date().toISOString(),
    };

    const jsonString = JSON.stringify(out, null, 2);
    navigator.clipboard?.writeText(jsonString).then(() => {
      setCopied(true);
    });
    pushOutput(`Payload copied to clipboard:\n${jsonString}`, "accent");
    setTimeout(() => setCopied(false), 3000);
  }, [tracks, formats, payload, event.name, pushOutput]);

  // ---- Canvas image helper ----
  const roundRect = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
  ): void => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  // ---- Download card ----
  const downloadCard = useCallback((): void => {
    try {
      const tr = tracks.find((t) => t.id === payload.track);
      const fm = formats.find((f) => f.id === payload.format);

      if (!tr || !fm) {
        pushOutput("Error: Track or format not found.", "error");
        return;
      }

      const W = 800;
      const H = 420;
      const canvas = document.createElement("canvas");
      canvas.width = W * 2;
      canvas.height = H * 2;
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        pushOutput("Error: Could not get canvas context.", "error");
        return;
      }

      ctx.scale(2, 2);

      // Background
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, W, H);

      // Border
      ctx.strokeStyle = `${accent}44`;
      ctx.lineWidth = 1;
      ctx.strokeRect(0.5, 0.5, W - 1, H - 1);

      // Top bar
      ctx.fillStyle = accent;
      ctx.fillRect(0, 0, W, 2);

      // Event name
      ctx.font = "600 11px monospace";
      ctx.fillStyle = `${accent}99`;
      ctx.fillText(`── ${event.name.toUpperCase()} ──`, 40, 50);

      // Title
      ctx.font = "700 24px monospace";
      ctx.fillStyle = "#fff";
      const title = payload.title || "Untitled";
      const words = title.split(" ");
      let titleLine = "";
      let titleY = 90;

      words.forEach((w) => {
        const testLine = titleLine + w + " ";
        if (ctx.measureText(testLine).width > W - 80 && titleLine) {
          ctx.fillText(titleLine.trim(), 40, titleY);
          titleLine = w + " ";
          titleY += 32;
        } else {
          titleLine = testLine;
        }
      });
      ctx.fillText(titleLine.trim(), 40, titleY);

      // Author
      ctx.font = "400 13px monospace";
      ctx.fillStyle = "#888";
      ctx.fillText(`by ${payload.author}`, 40, titleY + 30);

      // Abstract
      if (payload.abstract) {
        ctx.fillStyle = `${accent}33`;
        ctx.fillRect(40, H - 160, 2, 50);
        ctx.font = "400 12px monospace";
        ctx.fillStyle = "#999";

        const abstractWords = payload.abstract.split(" ");
        let abstractLine = "";
        let abstractY = H - 150;

        abstractWords.forEach((w) => {
          const testLine = abstractLine + w + " ";
          if (ctx.measureText(testLine).width > W - 120 && abstractLine) {
            ctx.fillText(`"${abstractLine.trim()}`, 52, abstractY);
            abstractLine = w + " ";
            abstractY += 18;
          } else {
            abstractLine = testLine;
          }
        });
        ctx.fillText(
          abstractLine ? `${abstractLine.trim()}"` : "",
          52,
          abstractY,
        );
      }

      // Footer badges
      const byY = H - 50;
      const trackLabel = `${tr.icon} ${tr.label}`;
      ctx.font = "400 12px monospace";
      const trackWidth = ctx.measureText(trackLabel).width + 20;

      ctx.fillStyle = `${accent}18`;
      ctx.strokeStyle = `${accent}44`;
      ctx.lineWidth = 1;
      roundRect(ctx, 40, byY - 14, trackWidth, 26, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = accent;
      ctx.fillText(trackLabel, 50, byY + 4);

      const formatLabel = `${fm.label} · ${fm.duration_min}min`;
      const formatWidth = ctx.measureText(formatLabel).width + 20;

      ctx.fillStyle = "#FFB00018";
      ctx.strokeStyle = "#FFB00044";
      roundRect(ctx, 40 + trackWidth + 12, byY - 14, formatWidth, 26, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#FFB000";
      ctx.fillText(formatLabel, 50 + trackWidth + 12, byY + 4);

      if (tr.badge) {
        const badgeLabel = tr.badge;
        const badgeWidth = ctx.measureText(badgeLabel).width + 20;
        const badgeX = 40 + trackWidth + 12 + formatWidth + 12;

        ctx.fillStyle = "#00FFFF18";
        ctx.strokeStyle = "#00FFFF44";
        roundRect(ctx, badgeX, byY - 14, badgeWidth, 26, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#00FFFF";
        ctx.fillText(badgeLabel, badgeX + 10, byY + 4);
      }

      // Bottom line
      ctx.fillStyle = `${accent}33`;
      ctx.fillRect(0, H - 2, W, 2);

      // Download
      const link = document.createElement("a");
      link.download = `${payload.author.replace(/\s+/g, "_")}_CFP.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();

      pushOutput("Image downloaded.", "success", 200);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error";
      pushOutput(`Image generation failed: ${errorMessage}`, "error");
    }
  }, [tracks, formats, payload, event.name, background, accent, pushOutput]);

  // ---- Process input (typed or clicked) ----
  const processCommand = useCallback(
    (rawInput: string): void => {
      const raw = rawInput.trim();
      if (!raw) return;
      const cmd = raw.toLowerCase();

      setHistory((prev) => [raw, ...prev]);
      setHistoryIdx(-1);
      pushInput(raw);
      setInput("");
      clearOpts();

      if (checkEasterEgg(cmd)) return;

      switch (step) {
        case AppStep.DRAFT_PROMPT:
          if (cmd === "1" || cmd.includes("resume")) {
            Storage.loadDraft().then((draft) => {
              if (draft) {
                setPayload(draft.payload);
                pushOutput("Draft restored. Continuing...", "success", 100);
                setTimeout(() => {
                  const restoreMap: Record<string, (delay: number) => void> = {
                    [AppStep.FORMAT]: showFormatStep,
                    [AppStep.TOPIC_STRATEGY]: showTopicStrategy,
                    [AppStep.TOPIC_SELECT]: showTopicSelect,
                    [AppStep.TITLE]: showTitleStep,
                    [AppStep.AUTHOR]: showAuthorStep,
                    [AppStep.ABSTRACT]: showAbstractStep,
                    [AppStep.EXPORT]: showExportStep,
                    [AppStep.POST_EXPORT]: showPostExport,
                  };
                  const restoreFn = restoreMap[draft.step] ?? showTrackStep;
                  restoreFn(200);
                }, 300);
              } else {
                pushOutput("Draft not found. Starting fresh.", "warn", 100);
                setStep(AppStep.IDLE);
              }
            });
          } else {
            Storage.clearDraft();
            pushOutput("Draft discarded.", "dim", 100);
            setStep(AppStep.IDLE);
            pushOutput('Type "start" to begin.', "dim", 200);
          }
          break;

        case AppStep.IDLE:
          if (cmd === "start") showTrackStep(100);
          else pushOutput('Unknown command. Type "start" or "help".', "error");
          break;

        case AppStep.TRACK: {
          const idx = parseInt(cmd, 10) - 1;
          if (idx >= 0 && idx < tracks.length) {
            setPayload((p) => ({ ...p, track: tracks[idx].id }));
            pushOutput(
              `Track: ${tracks[idx].icon} ${tracks[idx].label}${tracks[idx].badge ? ` ${tracks[idx].badge}` : ""}`,
              "success",
              100,
            );
            showFormatStep(300);
          } else {
            pushOutput(`Invalid. Type 1-${tracks.length} or "back".`, "error");
            setOptions(
              tracks.map(
                (t) => `${t.icon} ${t.label}${t.badge ? ` ${t.badge}` : ""}`,
              ),
            );
          }
          break;
        }

        case AppStep.FORMAT: {
          const idx = parseInt(cmd, 10) - 1;
          if (idx >= 0 && idx < formats.length) {
            setPayload((p) => ({ ...p, format: formats[idx].id }));
            pushOutput(
              `Format: ${formats[idx].label} — ${formats[idx].tag}`,
              "success",
              100,
            );
            showTopicStrategy(300);
          } else {
            pushOutput(`Invalid. Type 1-${formats.length} or "back".`, "error");
            setOptions(formats.map((f) => `${f.label} — ${f.tag}`));
          }
          break;
        }

        case AppStep.TOPIC_STRATEGY:
          if (cmd === "1" || cmd.includes("own")) showTitleStep(100);
          else if (
            cmd === "2" ||
            cmd.includes("generate") ||
            cmd.includes("idea")
          ) {
            const tr = tracks.find((t) => t.id === payload.track);
            if (!tr?.idea_matrix?.length) {
              pushOutput("No ideas for this track. Enter your own:", "warn");
              showTitleStep(200);
            } else showTopicSelect(100);
          } else {
            pushOutput('Type 1 or 2, or "back".', "error");
            setOptions(["I have my own title", "Generate ideas for me"]);
          }
          break;

        case AppStep.TOPIC_SELECT: {
          const tr = tracks.find((t) => t.id === payload.track);
          const ideas = tr?.idea_matrix ?? [];
          const idx = parseInt(cmd, 10) - 1;
          if (idx >= 0 && idx < ideas.length) {
            setPayload((p) => ({ ...p, title: ideas[idx] }));
            pushOutput(`Topic locked: "${ideas[idx]}"`, "success", 100);
            showAuthorStep(300);
          } else {
            pushOutput(`Invalid. Type 1-${ideas.length} or "back".`, "error");
            setOptions(ideas);
          }
          break;
        }

        case AppStep.TITLE:
          if (raw.length > 0) {
            setPayload((p) => ({ ...p, title: raw }));
            pushOutput(`Title: "${raw}"`, "success", 100);
            showAuthorStep(300);
          }
          break;

        case AppStep.AUTHOR:
          if (raw.length > 0) {
            setPayload((p) => ({ ...p, author: raw }));
            pushOutput(`Authenticated as: ${raw}`, "success", 100);
            showAbstractStep(300);
          }
          break;

        case AppStep.ABSTRACT:
          if (raw.length > 0) {
            const trimmed = raw.slice(0, 280);
            setPayload((p) => ({ ...p, abstract: trimmed }));
            pushOutput(
              trimmed.length < raw.length
                ? "Abstract saved (truncated to 280 chars)."
                : "Abstract saved.",
              "success",
              100,
            );
            setStep(AppStep.COMPILING);
          }
          break;

        case AppStep.EXPORT:
          if (cmd === "1" || cmd.includes("json") || cmd.includes("copy")) {
            exportJSON();
            showPostExport(400);
          } else if (
            cmd === "2" ||
            cmd.includes("image") ||
            cmd.includes("download")
          ) {
            pushOutput("Rendering image...", "accent");
            setTimeout(() => downloadCard(), 300);
            showPostExport(600);
          } else {
            pushOutput("Type 1 or 2.", "error");
            setOptions(["Copy JSON to clipboard", "Download image card"]);
          }
          break;

        case AppStep.POST_EXPORT:
          if (cmd === "1" || cmd.includes("copy") || cmd.includes("json")) {
            exportJSON();
            showPostExport(300);
          } else if (
            cmd === "2" ||
            cmd.includes("image") ||
            cmd.includes("download")
          ) {
            pushOutput("Re-rendering...", "accent");
            setTimeout(() => downloadCard(), 300);
            showPostExport(500);
          } else if (cmd === "3" || cmd.includes("new")) {
            setPayload({
              track: "",
              format: "",
              author: "",
              title: "",
              abstract: "",
            });
            Storage.clearDraft();
            pushOutput("Starting fresh...", "dim", 100);
            showTrackStep(300);
          } else if (cmd === "4" || cmd === "exit" || cmd === "quit") {
            Storage.clearDraft();
            pushOutput(
              "Session terminated. Thanks for submitting! 🎤\nYou can close this tab or type 'start' for another.",
              "success",
            );
            clearOpts();
            setStep(AppStep.IDLE);
          } else {
            pushOutput("Type 1-4.", "error");
            setOptions([
              "Copy JSON again",
              "Download image again",
              "New proposal",
              "Exit session",
            ]);
          }
          break;

        default:
          pushOutput('Type "help" for available commands.', "dim");
      }
    },
    [
      step,
      payload,
      tracks,
      formats,
      checkEasterEgg,
      showFormatStep,
      showTopicStrategy,
      showTopicSelect,
      showTitleStep,
      showAuthorStep,
      showAbstractStep,
      showTrackStep,
      showExportStep,
      showPostExport,
      exportJSON,
      downloadCard,
      pushInput,
      pushOutput,
      clearOpts,
    ],
  );

  // ---- Compiling effect ----
  useEffect(() => {
    if (step === AppStep.COMPILING) {
      const t1 = setTimeout(
        () => pushOutput(terminal.prompts.compile, "warn"),
        0,
      );
      const t2 = setTimeout(() => {
        pushOutput(terminal.prompts.success, "success");
        showExportStep(200);
      }, 1500);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [step, pushOutput, showExportStep, terminal.prompts]);

  // ---- Keyboard ----
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") {
      e.preventDefault();
      processCommand(input);
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const n = Math.min(historyIdx + 1, history.length - 1);
        setHistoryIdx(n);
        setInput(history[n]);
      }
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx > 0) {
        setHistoryIdx(historyIdx - 1);
        setInput(history[historyIdx - 1]);
      } else {
        setHistoryIdx(-1);
        setInput("");
      }
    }

    // Konami code detector
    const konamiSeq = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ];

    setKonamiBuffer((prev) => {
      const next = [...prev, e.key].slice(-10);
      if (next.length === 10 && next.every((k, i) => k === konamiSeq[i])) {
        pushOutput(
          "🎮 ↑↑↓↓←→←→BA — KONAMI CODE ACTIVATED!\n+30 lives. Achievement: Retro Gamer 🏆\nYou just became a keynote speaker.",
          "success",
        );
        return [];
      }
      return next;
    });
  };

  const handleOptionClick = (val: string): void => {
    focusInput();
    processCommand(val);
  };

  // ---- Render ----
  const canBack = !(
    [
      AppStep.BOOT,
      AppStep.IDLE,
      AppStep.COMPILING,
      AppStep.DRAFT_PROMPT,
    ] as AppStep[]
  ).includes(step);

  const stepLabelMap = {
    [AppStep.IDLE]: "ready",
    [AppStep.TRACK]: "select track",
    [AppStep.FORMAT]: "select format",
    [AppStep.TOPIC_STRATEGY]: "topic acquisition",
    [AppStep.TOPIC_SELECT]: "idea matrix",
    [AppStep.TITLE]: "input title",
    [AppStep.AUTHOR]: "authenticate",
    [AppStep.ABSTRACT]: "input abstract",
    [AppStep.COMPILING]: "compiling...",
    [AppStep.EXPORT]: "export",
    [AppStep.POST_EXPORT]: "done ✓",
    [AppStep.BOOT]: "booting...",
    [AppStep.DRAFT_PROMPT]: "draft found",
  } as const satisfies Record<AppStep, string>;

  const stepLabel = stepLabelMap[step];

  return (
    <div
      onClick={focusInput}
      style={
        {
          width: "100%",
          minHeight: "100vh",
          background: "#050505",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
          fontFamily: font_mono,
          boxSizing: "border-box",
        } as CSSProperties
      }
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        .crt::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.15) 0px,rgba(0,0,0,.15) 1px,transparent 1px,transparent 3px);pointer-events:none;z-index:2;border-radius:12px}
        .crt::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 60%,rgba(0,0,0,.4) 100%);pointer-events:none;z-index:2;border-radius:12px}
        .tglow{box-shadow:0 0 80px -20px ${accent}15,0 0 200px -40px ${accent}08,inset 0 0 60px -30px ${accent}06}
        .blink{animation:blink 1s step-end infinite}
        @keyframes blink{50%{opacity:0}}
        .scan{animation:scan 8s linear infinite}
        @keyframes scan{0%{transform:translateY(-100%)}100%{transform:translateY(100%)}}
        input::placeholder{color:#444}
        ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:${accent}33;border-radius:3px}
        ::-webkit-scrollbar-thumb:hover{background:${accent}55}
        button:active{transform:scale(.97)!important}
        @media (max-width: 768px) {
          .crt-title { font-size: 11px !important; }
          .crt-title > span:last-child { display: none; }
          .crt-body { font-size: 12px !important; }
          .crt-input { font-size: 12px !important; padding: 8px 16px 10px !important; }
          .crt-status { font-size: 8px !important; }
        }
        @media (max-width: 480px) {
          .crt-title { font-size: 10px !important; }
          .crt-body { font-size: 11px !important; padding: 16px 12px 0 !important; }
          .crt-input { font-size: 11px !important; padding: 6px 12px 8px !important; }
          .crt-status { font-size: 7px !important; gap: 4px !important; }
        }
      `}</style>

      <div
        className="crt tglow"
        style={
          {
            width: "100%",
            maxWidth: 900,
            minWidth: 320,
            background,
            borderRadius: 12,
            border: `1px solid ${accent}22`,
            position: "relative",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            height: "90vh",
            maxHeight: 800,
          } as CSSProperties
        }
      >
        <div
          className="scan"
          style={
            {
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 4,
              background: `linear-gradient(transparent,${accent}08,transparent)`,
              zIndex: 3,
              pointerEvents: "none",
            } as CSSProperties
          }
        />

        {/* Title bar */}
        <div
          className="crt-title"
          style={
            {
              padding: "10px 16px",
              background: surface,
              borderBottom: `1px solid ${accent}15`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontSize: 12,
              userSelect: "none",
              flexShrink: 0,
            } as CSSProperties
          }
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ display: "flex", gap: 6 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: "#ff5f57",
                }}
              />
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: "#ffbd2e",
                }}
              />
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: "#28c840",
                }}
              />
            </div>
            <span
              style={{
                color: "#555",
                marginLeft: 8,
                letterSpacing: 1,
                fontSize: "0.9em",
              }}
            >
              DX_SESSION_CFP
            </span>
          </div>
          <div
            style={{
              display: "flex",
              gap: 16,
              color: "#444",
              fontSize: 11,
              alignItems: "center",
            }}
          >
            <span style={{ color: accent, opacity: 0.6 }}>● {stepLabel}</span>
            <span style={{ whiteSpace: "nowrap" }}>ssh cfp@dx.internal</span>
          </div>
        </div>

        {/* Body */}
        <div
          ref={scrollRef}
          className="crt-body"
          style={
            {
              padding: "20px 20px 0",
              flex: 1,
              overflowY: "auto",
              overflowX: "hidden",
              fontSize: 13.5,
              lineHeight: 1.7,
              minHeight: 0,
            } as CSSProperties
          }
        >
          {lines.map((l) => (
            <TermLine
              key={l.id}
              style={l.style}
              isNew={l.isNew}
              delay={l.delay}
            >
              {l.text}
            </TermLine>
          ))}
          {step === AppStep.COMPILING && <ProgressBar onComplete={() => {}} />}
          {options && options.length > 0 && (
            <OptionsBar
              options={options}
              onSelect={handleOptionClick}
              accent={accent}
            />
          )}
          <div style={{ height: 12 }} />
        </div>

        {/* Input */}
        <div
          className="crt-input"
          style={
            {
              padding: "10px 20px 12px",
              display: "flex",
              alignItems: "center",
              gap: 8,
              borderTop: `1px solid ${accent}0a`,
              background: `${surface}88`,
              flexShrink: 0,
              fontSize: 13.5,
            } as CSSProperties
          }
        >
          {canBack && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                processCommand("back");
              }}
              title="Go back"
              style={
                {
                  background: "transparent",
                  border: "1px solid #333",
                  color: "#555",
                  fontFamily: font_mono,
                  fontSize: "clamp(9px, 2vw, 11px)",
                  padding: "4px 6px",
                  borderRadius: 3,
                  cursor: "pointer",
                  flexShrink: 0,
                  transition: "all .15s",
                } as CSSProperties
              }
              onMouseEnter={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.borderColor = accent;
                target.style.color = accent;
              }}
              onMouseLeave={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.borderColor = "#333";
                target.style.color = "#555";
              }}
            >
              ← back
            </button>
          )}
          <span
            style={{
              color: accent,
              fontSize: "clamp(12px, 2vw, 14px)",
              opacity: isDisabled ? 0.3 : 1,
            }}
          >
            {terminal.prompt_symbol}
          </span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isDisabled}
            placeholder={isDisabled ? "" : "type a command..."}
            autoFocus={true}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            style={
              {
                flex: 1,
                background: "transparent",
                border: "none",
                outline: "none",
                color: "#ddd",
                fontFamily: font_mono,
                fontSize: 13.5,
                caretColor: accent,
                opacity: isDisabled ? 0.3 : 1,
              } as CSSProperties
            }
          />
          <span
            className="blink"
            style={{
              color: accent,
              fontSize: 14,
              opacity: isDisabled ? 0 : 0.7,
            }}
          >
            █
          </span>
        </div>

        {/* Status bar */}
        <div
          className="crt-status"
          style={
            {
              padding: "6px 16px",
              background: `${accent}08`,
              borderTop: `1px solid ${accent}11`,
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 8,
              fontSize: 10,
              color: "#444",
              letterSpacing: 0.5,
              userSelect: "none",
              flexShrink: 0,
            } as CSSProperties
          }
        >
          <span>
            {event.name} · {event.edition}
          </span>
          <div
            style={{
              display: "flex",
              gap: 16,
              flexWrap: "wrap",
              justifyContent: "flex-end",
            }}
          >
            {copied && <span style={{ color: accent }}>✓ copied</span>}
            <span>
              deadline: {new Date(event.cfp_deadline).toLocaleDateString()}
            </span>
            <span>↑↓ history · ⏎ enter</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CFPTerminalApp;
