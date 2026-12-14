import type { Shot } from "./components/gallery";

export const contact = {
  name: "Alan John",
  location: "Long Island, NY",
  email: "ajohn12151@gmail.com",
  linkedin: "https://linkedin.com/in/alanjohn-cs",
  github: "https://github.com/ajohn12151",
};

export const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#recognition", label: "Recognition" },
  { href: "#contact", label: "Contact" },
];

export const heroPhrases = [
  "computer vision that runs on a laptop.",
  "a voice tutor built on the Claude API.",
  "WiFi sensing that sees through walls.",
  "a neural net that steers a car.",
  "an app that's live on the App Store.",
];

export const stats = [
  { value: 3, suffix: "", label: "hackathon prizes", sub: "HopperHacks · SBU Hacks" },
  { value: 1, suffix: "", label: "arXiv paper", sub: "quant-ph · cs.LG" },
  { value: 200, suffix: "+", label: "students taught", sub: "TA, Data Structures" },
  { value: 4, suffix: "", label: "apps you can try now", sub: "App Store · Windows · two web demos" },
];

export const principles = [
  {
    title: "Ship the whole thing",
    body: "Model, backend, UI and the installer or deploy that puts it in someone's hands. A Rust desktop app with an NSIS installer, a TensorFlow.js port of a Keras model, an app on the App Store.",
  },
  {
    title: "Measure honestly",
    body: "Baselines next to results, false-positive controls written down, and an independent review pass before content ships. If 'always drive straight' beats the model on one metric, the README says so.",
  },
  {
    title: "Work with the physical world",
    body: "ESP32 boards reading WiFi channel state, webcams and RTSP cameras, microphones. Software that has to cope with noisy sensors and real people, not just clean datasets.",
  },
];

export type Media =
  | { kind: "gallery"; shots: Shot[] }
  | { kind: "video"; src: string; poster: string; caption: string; aspect?: string }
  | { kind: "youtube"; id: string; caption: string }
  | { kind: "image"; src: string; alt: string; caption: string; aspect?: string }
  | { kind: "pipeline" };

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  year: string;
  context: string;
  summary: string;
  metrics: { value: string; label: string }[];
  highlights: string[];
  stack: string[];
  links: { label: string; href: string; primary?: boolean }[];
  media: Media;
  /** Also show the drawn detection-pipeline diagram under the media. */
  diagram?: boolean;
  badge?: string;
};

export const projects: Project[] = [
  {
    slug: "surveilens",
    name: "SurveiLens Desktop",
    tagline: "On-device threat detection for any camera or screen",
    year: "2025 – 2026",
    context: "Started at SBU Hacks 2025 · rebuilt as a native Windows app",
    badge: "2 prizes at SBU Hacks",
    summary:
      "Point it at a webcam, a video file, an RTSP camera or any window on screen, and it watches for weapons, fights, falls and people in a restricted zone. Every model runs locally with ONNX Runtime; frames are never saved or uploaded.",
    metrics: [
      { value: "4", label: "event types" },
      { value: "3", label: "ONNX models, on-device" },
      { value: "0", label: "frames uploaded" },
      { value: "No GPU", label: "needed" },
    ],
    highlights: [
      "Rust (Tauri 2) backend runs RTMO-s pose, a D-FINE weapon detector and an X3D-M fight classifier behind an IoU tracker and a rule-based event engine.",
      "False-positive control is designed in: k-of-n frame voting, hold times, EMA smoothing and cooldowns, and every alert carries a one-line reason saying which rule fired.",
      "Captures any window through Windows Graphics Capture, so it works on top of existing camera software. CI builds and publishes the installer on each tagged release.",
      "The hackathon version (React + FastAPI + Gemini + Snowflake) won Best Use of Snowflake API and Best Use of NeuralSeek at SBU Hacks 2025.",
    ],
    stack: ["Rust", "Tauri 2", "React", "TypeScript", "ONNX Runtime", "FFmpeg", "GitHub Actions"],
    links: [
      {
        label: "Download for Windows",
        href: "https://github.com/ajohn12151/surveilens-releases/releases/tag/v1.0.0",
        primary: true,
      },
      { label: "Hackathon site", href: "https://survei-lens-website.vercel.app" },
    ],
    media: {
      kind: "gallery",
      shots: [
        {
          src: "/projects/surveilens/multi-feed.jpg",
          alt: "SurveiLens Desktop monitoring two feeds and raising a fight alert",
          caption: "Two live feeds, pose skeletons and a fight alert with its reason",
        },
      ],
    },
    diagram: true,
  },
  {
    slug: "wallsense",
    name: "WallSense",
    tagline: "Detecting people through walls with WiFi signals",
    year: "2026",
    context: "HopperHacks 2026 · 4-person team",
    badge: "Best Hardware Hack",
    summary:
      "Two ESP32-S3 boards read WiFi channel state information. A camera tracks people while it can see them, and a CNN on the WiFi signal takes over once they walk behind a wall.",
    metrics: [
      { value: "64", label: "subcarriers read" },
      { value: "~147K", label: "CNN parameters" },
      { value: "100%", label: "test acc., binary presence" },
      { value: "3", label: "live states" },
    ],
    highlights: [
      "ESP32-S3 firmware extracts CSI amplitude and phase across 64 subcarriers and streams it to a live dashboard showing Visible, Occluded and Absent.",
      "A state machine fuses MediaPipe pose tracking with the WiFi model: the camera wins when it has a view, and CSINet takes over behind walls.",
      "CSINet, a 4-layer CNN with about 147K parameters, reached 100% test accuracy on binary presence detection.",
    ],
    stack: ["ESP32-S3", "Embedded C", "WiFi CSI", "Python", "PyTorch", "MediaPipe", "OpenCV"],
    links: [
      { label: "Watch the demo", href: "https://www.youtube.com/watch?v=SA73YUYc4u4", primary: true },
      { label: "GitHub", href: "https://github.com/ajohn12151/WallSense-" },
    ],
    media: { kind: "youtube", id: "SA73YUYc4u4", caption: "Demo video: through-wall detection on stage" },
  },
  {
    slug: "steering",
    name: "Steering from Pixels",
    tagline: "End-to-end self-driving, running in your browser",
    year: "2025 – 2026",
    context: "Behavioral cloning · NVIDIA PilotNet architecture",
    summary:
      "One front-camera frame goes in, one steering angle comes out: no lane detectors, rules or planner in between. It drives closed-loop in the Udacity simulator, and a TensorFlow.js port runs the same model live in the browser.",
    metrics: [
      { value: "252K", label: "parameters" },
      { value: "0.63", label: "correlation with human" },
      { value: "0.08°", label: "browser vs Keras gap" },
      { value: "0", label: "servers for the demo" },
    ],
    highlights: [
      "Training pipeline with steering-histogram balancing, three-camera recovery labels and on-the-fly augmentation, fed by generators so the dataset never has to fit in memory.",
      "Re-implemented the preprocessing (crop, YUV, reflect-101 blur, half-pixel resize) in tensor ops so the browser model matches Keras to 0.08° on average.",
      "Reports results honestly against an 'always straight' baseline on a held-out clip, and explains why correlation is the better signal for keyboard-steered data.",
    ],
    stack: ["Python", "TensorFlow / Keras", "TensorFlow.js", "OpenCV", "Flask-SocketIO", "Colab"],
    links: [
      { label: "Try the live demo", href: "https://steering-from-pixels.vercel.app", primary: true },
      {
        label: "Colab",
        href: "https://colab.research.google.com/github/ajohn12151/End-to-End-Autonomous-Driving-System/blob/main/notebooks/demo.ipynb",
      },
      { label: "GitHub", href: "https://github.com/ajohn12151/End-to-End-Autonomous-Driving-System" },
    ],
    media: {
      kind: "video",
      src: "/projects/steering/demo.mp4",
      poster: "/projects/steering/poster.jpg",
      caption: "The model steering on a held-out clip it never trained on",
      aspect: "aspect-[2/1]",
    },
  },
  {
    slug: "tutor",
    name: "Speaking-First Language Tutor",
    tagline: "Talk with an AI tutor, then drill your own mistakes out loud",
    year: "2026",
    context: "Solo project · French and Spanish live",
    summary:
      "A hands-free voice tutor. You talk, it talks back, and afterwards it turns your errors and missed words into spoken flashcards scheduled with FSRS-6. It runs entirely in the browser: no backend, and your API key never leaves your device.",
    metrics: [
      { value: "2", label: "languages live" },
      { value: "1,724", label: "reviewed core words" },
      { value: "FSRS-6", label: "spaced repetition" },
      { value: "0", label: "backend servers" },
    ],
    highlights: [
      "Streaming conversation on the Claude API with a spoken CEFR placement test that escalates until you run out of road.",
      "Progress lives in SQLite compiled to WASM and saved in IndexedDB, so it deploys as a static site that costs nothing to host.",
      "851 French and 873 Spanish core words each checked entry by entry by an independent review pass before shipping, so the no-key lessons work out of the box.",
      "Pluggable LanguagePack and SpeechProvider abstractions; Mandarin and Hindi are planned.",
    ],
    stack: ["Next.js", "TypeScript", "Claude API", "SQLite (WASM)", "Web Speech API", "FSRS"],
    links: [
      { label: "Try it live", href: "https://french-tutor-peach.vercel.app", primary: true },
      { label: "GitHub", href: "https://github.com/ajohn12151/french-tutor" },
    ],
    media: {
      kind: "gallery",
      shots: [
        {
          src: "/projects/french-tutor/demo-poster.jpg",
          video: "/projects/french-tutor/demo.mp4",
          alt: "Walkthrough of the tutor: home screen, a core-words lesson and a sound-pairs drill",
          caption: "Demo: core words and sound pairs, no API key needed",
        },
        { src: "/projects/french-tutor/home.jpg", alt: "Tutor home screen with daily goal", caption: "Home: daily goal and learning path" },
        { src: "/projects/french-tutor/core.jpg", alt: "Core words lesson card for the word ça", caption: "Core words: hear it, then say it" },
        { src: "/projects/french-tutor/pairs.jpg", alt: "Sound pairs listening drill", caption: "Sound pairs: train your ear" },
        { src: "/projects/french-tutor/welcome.jpg", alt: "Welcome screen explaining the API key", caption: "First run: bring your own key" },
      ],
    },
  },
  {
    slug: "wtw",
    name: "WTW: What's the Word?",
    tagline: "Group decisions for hangouts, live on the App Store",
    year: "2026",
    context: "CSE 416 Software Engineering · with Mike, Josh and Razin",
    badge: "On the App Store",
    summary:
      "Turns a group chat's endless 'what do you want to do?' into a structured flow: start a Pick, swipe Yes / Maybe / No on a shared pool of nearby spots, and land on one plan everyone's down for.",
    metrics: [
      { value: "iOS", label: "shipped to the App Store" },
      { value: "4", label: "engineers" },
      { value: "Realtime", label: "group sessions" },
      { value: "RLS", label: "per-user privacy" },
    ],
    highlights: [
      "Owned the decision engine and data model: Pick state, private per-user responses, ranking, tie-breaking and result persistence.",
      "Supabase Auth with row-level security keeps responses private, and Postgres Realtime keeps concurrent group sessions in sync.",
    ],
    stack: ["Expo", "React Native", "TypeScript", "Supabase", "PostgreSQL"],
    links: [
      { label: "Get it on the App Store", href: "https://apps.apple.com/us/app/wtw-whats-the-word/id6829039300", primary: true },
    ],
    media: {
      kind: "image",
      src: "/WTW_poster_v2.png",
      alt: "WTW app poster",
      caption: "Project poster",
      aspect: "aspect-[4/3]",
    },
  },
];

export const timeline = [
  {
    role: "Software Developer",
    org: "NourishAI · Stony Brook University",
    date: "Jan 2025 – Present",
    bullets: [
      "Architected and shipped a full-stack platform that helps people find free medical clinics, using geolocation lookups over structured provider datasets.",
      "Designed FastAPI services and REST APIs for clinic search, eligibility logic and LLM-based user guidance; containerized with Docker and covered by integration tests for reliable releases.",
    ],
    tags: ["FastAPI", "Docker", "LLMs", "REST"],
  },
  {
    role: "Undergraduate Teaching Assistant",
    org: "CSE 214 Data Structures · Stony Brook University",
    date: "Aug 2024 – Dec 2025",
    bullets: [
      "Led recitations and office hours for 200+ students on lists, trees, graphs, hashing and runtime analysis; reviewed and debugged Java and C assignments with targeted feedback on correctness, efficiency and design.",
    ],
    tags: ["Java", "C", "Teaching"],
  },
  {
    role: "Research Collaboration",
    org: "Stony Brook University",
    date: "2024",
    bullets: [
      "Implemented and evaluated Byzantine-resilient distributed consensus algorithms under simulated adversarial failures.",
    ],
    tags: ["Distributed systems"],
  },
];

export const awards = [
  {
    kind: "Publication",
    title: "The Feedback Hamiltonian is the Score Function: A Diffusion-Model Framework for Quantum Trajectory Reversal",
    detail: "S. Dubey & A. John · arXiv:2604.21210 (quant-ph; cs.LG)",
    date: "Apr 2026",
    href: "https://arxiv.org/abs/2604.21210",
  },
  {
    kind: "Award",
    title: "Best Hardware Hack",
    detail: "HopperHacks 2026 · WallSense",
    date: "2026",
  },
  {
    kind: "Award",
    title: "Best Use of Snowflake API · Best Use of NeuralSeek",
    detail: "SBU Hacks 2025 · SurveiLens",
    date: "2025",
  },
];
