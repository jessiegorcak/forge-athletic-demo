import express from "express";
import compression from "compression";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT, "dist");
const DATA_DIR = path.join(ROOT, "data");
const DB_PATH = path.join(DATA_DIR, "forge-db.json");

interface ClassSession {
  id: string;
  title: string;
  discipline: "Strength" | "Conditioning" | "Mobility" | "Recovery";
  day: "Today" | "Tomorrow" | "Thursday" | "Friday";
  time: string;
  durationMin: number;
  coach: string;
  zone: string;
  intensity: "Zone 2" | "Hypertrophy" | "Max Effort" | "Thermal";
  capacity: number;
  booked: number;
  description: string;
}

interface BookingRecord {
  id: string;
  confirmationCode: string;
  classId: string;
  classTitle: string;
  classTime: string;
  name: string;
  email: string;
  phone?: string;
  notes?: string;
  emailSent: boolean;
  createdAt: string;
}

interface MembershipRecord {
  id: string;
  receiptId: string;
  tierId: string;
  tierName: string;
  monthlyPrice: number;
  name: string;
  email: string;
  cardLast4: string;
  mode: "stripe_test_mode";
  emailSent: boolean;
  createdAt: string;
}

interface TrialRecord {
  id: string;
  passCode: string;
  name: string;
  email: string;
  phone?: string;
  goal: string;
  preferredTime: string;
  protocolSummary?: string;
  emailSent: boolean;
  createdAt: string;
}

interface ForgeDB {
  classes: ClassSession[];
  bookings: BookingRecord[];
  memberships: MembershipRecord[];
  trials: TrialRecord[];
}

const DEFAULT_CLASSES: ClassSession[] = [
  {
    id: "cls-01",
    title: "Barbell Biomechanics & Force",
    discipline: "Strength",
    day: "Today",
    time: "6:00 AM",
    durationMin: 60,
    coach: "Marcus Vance",
    zone: "Strength Hall — Racks 1–6",
    intensity: "Max Effort",
    capacity: 8,
    booked: 6,
    description: "Velocity-tracked compound lifts using dual force plates and calibrated competition bars.",
  },
  {
    id: "cls-02",
    title: "Zone 2 Aerobic Engine & Turf",
    discipline: "Conditioning",
    day: "Today",
    time: "7:30 AM",
    durationMin: 50,
    coach: "Kenji Takahashi",
    zone: "Conditioning Turf — 40m Track",
    intensity: "Zone 2",
    capacity: 12,
    booked: 8,
    description: "Heart-rate calibrated sled pushes, ergometer blocks, and lactate threshold pacing.",
  },
  {
    id: "cls-03",
    title: "Posterior Chain Hypertrophy",
    discipline: "Strength",
    day: "Today",
    time: "12:15 PM",
    durationMin: 55,
    coach: "Marcus Vance",
    zone: "Strength Hall",
    intensity: "Hypertrophy",
    capacity: 10,
    booked: 7,
    description: "Tempo-controlled hinge, glute, and hamstring development engineered for spinal resilience.",
  },
  {
    id: "cls-04",
    title: "Contrast Thermal Protocol",
    discipline: "Recovery",
    day: "Today",
    time: "5:30 PM",
    durationMin: 45,
    coach: "Elena Lindqvist",
    zone: "Thermal Recovery Suite",
    intensity: "Thermal",
    capacity: 6,
    booked: 4,
    description: "Guided 92°C cedar Finnish sauna rounds paired with 4°C basalt cold plunge & breathwork.",
  },
  {
    id: "cls-05",
    title: "Structural Mobility & CARs",
    discipline: "Mobility",
    day: "Tomorrow",
    time: "7:00 AM",
    durationMin: 50,
    coach: "Elena Lindqvist",
    zone: "Biomechanics Lab",
    intensity: "Zone 2",
    capacity: 10,
    booked: 5,
    description: "End-range joint articular rotations, thoracic decompression, and hip capsule torque work.",
  },
  {
    id: "cls-06",
    title: "Upper Torso Push / Pull Precision",
    discipline: "Strength",
    day: "Tomorrow",
    time: "12:00 PM",
    durationMin: 60,
    coach: "Marcus Vance",
    zone: "Strength Hall",
    intensity: "Hypertrophy",
    capacity: 8,
    booked: 5,
    description: "Scapular-aligned pressing and vertical pulling with eccentric overload tracking.",
  },
  {
    id: "cls-07",
    title: "VO2 Max Threshold Intervals",
    discipline: "Conditioning",
    day: "Thursday",
    time: "6:30 AM",
    durationMin: 45,
    coach: "Kenji Takahashi",
    zone: "Conditioning Turf & BioLab",
    intensity: "Max Effort",
    capacity: 10,
    booked: 6,
    description: "4x4 Norwegian aerobic power intervals with real-time metabolic recovery telemetry.",
  },
  {
    id: "cls-08",
    title: "Athletic Power & Sled Acceleration",
    discipline: "Conditioning",
    day: "Friday",
    time: "8:00 AM",
    durationMin: 55,
    coach: "Kenji Takahashi",
    zone: "Conditioning Turf",
    intensity: "Max Effort",
    capacity: 10,
    booked: 4,
    description: "Heavy prowler drives, rotational medicine ball throws, and plyometric landing mechanics.",
  },
];

function ensureDb(): ForgeDB {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_PATH)) {
    const initial: ForgeDB = {
      classes: DEFAULT_CLASSES,
      bookings: [],
      memberships: [],
      trials: [],
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as ForgeDB;
    if (!Array.isArray(parsed.classes) || parsed.classes.length === 0) {
      parsed.classes = DEFAULT_CLASSES;
    }
    return parsed;
  } catch {
    const fallback: ForgeDB = {
      classes: DEFAULT_CLASSES,
      bookings: [],
      memberships: [],
      trials: [],
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(fallback, null, 2), "utf8");
    return fallback;
  }
}

let db: ForgeDB = ensureDb();

function saveDb() {
  const tmp = DB_PATH + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), "utf8");
  fs.renameSync(tmp, DB_PATH);
}

async function sendResendEmail(to: string, subject: string, html: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "ClutchScale AI <noreply@clutchscale.com>",
        to: [to],
        subject,
        html,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

function makeCode(prefix: string): string {
  return prefix + "-" + crypto.randomBytes(3).toString("hex").toUpperCase();
}

const app = express();
app.disable("x-powered-by");
app.use(compression());
app.use(express.json({ limit: "256kb" }));

app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "forge-athletic-club",
    resendConfigured: Boolean(process.env.RESEND_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/classes", (_req, res) => {
  res.json({
    classes: db.classes.map((c) => ({
      ...c,
      spotsLeft: Math.max(0, c.capacity - c.booked),
    })),
  });
});

app.post("/api/bookings", async (req, res) => {
  const { classId, name, email, phone, notes } = req.body || {};
  if (!classId || typeof name !== "string" || name.trim().length < 2 || typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ error: "Please provide a valid class, full name, and email address." });
  }

  const cls = db.classes.find((c) => c.id === classId);
  if (!cls) {
    return res.status(404).json({ error: "Selected class was not found." });
  }
  if (cls.booked >= cls.capacity) {
    return res.status(409).json({ error: "This session is currently at full capacity." });
  }

  cls.booked += 1;
  const confirmationCode = makeCode("FRG");
  const html = [
    '<div style="font-family:Georgia,serif;background:#070709;color:#F4F1EA;padding:32px;border:1px solid #2A2722;">',
    '<p style="letter-spacing:0.2em;font-size:11px;color:#D4AF6A;text-transform:uppercase;margin:0 0 12px;">FORGE ATHLETIC CLUB</p>',
    '<h1 style="font-weight:400;margin:0 0 16px;">Your Session Is Reserved</h1>',
    '<p style="color:#B8B4AC;font-family:sans-serif;line-height:1.6;">Hello ' + name.trim() + ', your spot in <strong>' + cls.title + '</strong> with ' + cls.coach + ' is confirmed.</p>',
    '<div style="margin:20px 0;padding:16px;background:#111216;border-left:2px solid #D4AF6A;font-family:monospace;font-size:13px;">',
    '<div>CONFIRMATION: ' + confirmationCode + '</div>',
    '<div>SCHEDULE: ' + cls.day + ' · ' + cls.time + ' (' + cls.durationMin + ' min)</div>',
    '<div>STUDIO ZONE: ' + cls.zone + '</div>',
    '</div>',
    '<p style="color:#8B877E;font-family:sans-serif;font-size:12px;">410 Water Street, Waterfront District · Arrive 10 minutes early for locker &amp; thermal access.</p>',
    '</div>',
  ].join("");

  const emailSent = await sendResendEmail(
    email.trim(),
    "Forge Athletic Club — Spot Confirmed (" + confirmationCode + ")",
    html
  );

  const record: BookingRecord = {
    id: crypto.randomUUID(),
    confirmationCode,
    classId: cls.id,
    classTitle: cls.title,
    classTime: cls.day + " · " + cls.time,
    name: name.trim(),
    email: email.trim(),
    phone: typeof phone === "string" ? phone.trim() : undefined,
    notes: typeof notes === "string" ? notes.trim() : undefined,
    emailSent,
    createdAt: new Date().toISOString(),
  };

  db.bookings.unshift(record);
  saveDb();

  return res.status(201).json({
    booking: record,
    spotsLeft: Math.max(0, cls.capacity - cls.booked),
  });
});

app.post("/api/memberships", async (req, res) => {
  const { tierId, tierName, monthlyPrice, name, email, cardLast4 } = req.body || {};
  if (!tierId || !tierName || typeof monthlyPrice !== "number" || typeof name !== "string" || name.trim().length < 2 || typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ error: "Please complete all required membership fields." });
  }

  const receiptId = makeCode("INV-FRG");
  const cleanLast4 = String(cardLast4 || "4242").replace(/\D/g, "").slice(-4) || "4242";
  const html = [
    '<div style="font-family:Georgia,serif;background:#070709;color:#F4F1EA;padding:32px;border:1px solid #2A2722;">',
    '<p style="letter-spacing:0.2em;font-size:11px;color:#D4AF6A;text-transform:uppercase;margin:0 0 12px;">FORGE ATHLETIC CLUB · TEST MODE RECEIPT</p>',
    '<h1 style="font-weight:400;margin:0 0 16px;">Welcome to ' + tierName + '</h1>',
    '<p style="color:#B8B4AC;font-family:sans-serif;line-height:1.6;">Hello ' + name.trim() + ', your Stripe Test-Mode membership reservation has been recorded. No real card charge was made.</p>',
    '<div style="margin:20px 0;padding:16px;background:#111216;border-left:2px solid #D4AF6A;font-family:monospace;font-size:13px;">',
    '<div>RECEIPT: ' + receiptId + '</div>',
    '<div>TIER: ' + tierName + ' ($' + monthlyPrice + '/mo)</div>',
    '<div>PAYMENT METHOD: Test Card •••• ' + cleanLast4 + '</div>',
    '</div>',
    '</div>',
  ].join("");

  const emailSent = await sendResendEmail(
    email.trim(),
    "Forge Athletic Club — " + tierName + " Membership (" + receiptId + ")",
    html
  );

  const record: MembershipRecord = {
    id: crypto.randomUUID(),
    receiptId,
    tierId,
    tierName,
    monthlyPrice,
    name: name.trim(),
    email: email.trim(),
    cardLast4: cleanLast4,
    mode: "stripe_test_mode",
    emailSent,
    createdAt: new Date().toISOString(),
  };

  db.memberships.unshift(record);
  saveDb();

  return res.status(201).json({ membership: record });
});

app.post("/api/trials", async (req, res) => {
  const { name, email, phone, goal, preferredTime, protocolSummary } = req.body || {};
  if (typeof name !== "string" || name.trim().length < 2 || typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ error: "Please provide your full name and a valid email address." });
  }

  const passCode = makeCode("PASS");
  const html = [
    '<div style="font-family:Georgia,serif;background:#070709;color:#F4F1EA;padding:32px;border:1px solid #2A2722;">',
    '<p style="letter-spacing:0.2em;font-size:11px;color:#D4AF6A;text-transform:uppercase;margin:0 0 12px;">FORGE ATHLETIC CLUB</p>',
    '<h1 style="font-weight:400;margin:0 0 16px;">Private Concierge Pass Issued</h1>',
    '<p style="color:#B8B4AC;font-family:sans-serif;line-height:1.6;">Hello ' + name.trim() + ', our membership director has received your request for a private facility walkthrough and complimentary biomechanical assessment.</p>',
    '<div style="margin:20px 0;padding:16px;background:#111216;border-left:2px solid #D4AF6A;font-family:monospace;font-size:13px;">',
    '<div>GUEST PASS: ' + passCode + '</div>',
    '<div>PRIMARY GOAL: ' + (goal || "Strength & Longevity") + '</div>',
    '<div>PREFERRED WINDOW: ' + (preferredTime || "Morning (6–10 AM)") + '</div>',
    protocolSummary ? '<div>MACRO PROTOCOL: ' + protocolSummary + '</div>' : '',
    '</div>',
    '</div>',
  ].join("");

  const emailSent = await sendResendEmail(
    email.trim(),
    "Forge Athletic Club — Private Tour & 7-Day Pass (" + passCode + ")",
    html
  );

  const record: TrialRecord = {
    id: crypto.randomUUID(),
    passCode,
    name: name.trim(),
    email: email.trim(),
    phone: typeof phone === "string" ? phone.trim() : undefined,
    goal: typeof goal === "string" ? goal : "Strength & Longevity",
    preferredTime: typeof preferredTime === "string" ? preferredTime : "Morning (6–10 AM)",
    protocolSummary: typeof protocolSummary === "string" ? protocolSummary : undefined,
    emailSent,
    createdAt: new Date().toISOString(),
  };

  db.trials.unshift(record);
  saveDb();

  return res.status(201).json({ trial: record });
});

app.get("/api/activity", (_req, res) => {
  res.json({
    counts: {
      bookings: db.bookings.length,
      memberships: db.memberships.length,
      trials: db.trials.length,
    },
    recentBookings: db.bookings.slice(0, 5).map((b) => ({
      confirmationCode: b.confirmationCode,
      classTitle: b.classTitle,
      classTime: b.classTime,
      createdAt: b.createdAt,
    })),
  });
});

app.use(
  "/assets",
  express.static(path.join(DIST_DIR, "assets"), {
    maxAge: "1y",
    immutable: true,
  })
);
app.use(
  "/media",
  express.static(path.join(DIST_DIR, "media"), {
    maxAge: "30d",
    immutable: true,
  })
);
app.use(express.static(DIST_DIR, { maxAge: "1h" }));

app.get("*", (_req, res) => {
  res.sendFile(path.join(DIST_DIR, "index.html"));
});

const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, "0.0.0.0", () => {
  console.log("[FORGE] Listening on http://0.0.0.0:" + PORT);
});
