import { useEffect, useRef, useState } from "react";

/* ============ SETTINGS ============
   Leave MUSIC_FILE empty to use the built-in 8-bit tune (no file needed).
   To use your own music, put an .mp3 in  public/audio/  and set e.g.
     const MUSIC_FILE = "/audio/theme.mp3";
   Only use music you own or that is royalty-free / properly licensed.
================================== */
const MUSIC_FILE = "";
const VOLUME = 0.35; // 0 to 1

/* ---------- tiny chiptune engine (Web Audio) ---------- */
const STEP = 0.17; // seconds per note
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

// 4 bars of 8 steps: C – Am – F – G
const MELODY = [
  72, 76, 79, 76, 72, 76, 79, 84,
  69, 72, 76, 72, 69, 72, 76, 81,
  65, 69, 72, 69, 65, 69, 72, 77,
  67, 71, 74, 71, 67, 71, 74, 79,
];
const BASS_ROOTS = [48, 45, 41, 43];

function createChiptune() {
  const AC = window.AudioContext || window.webkitAudioContext;
  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  let timer = null;
  let step = 0;
  let nextTime = 0;

  const note = (freq, time, dur, type, vol) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(vol, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(time);
    osc.stop(time + dur + 0.02);
  };

  const playStep = (s, time) => {
    note(midi(MELODY[s]), time, STEP * 0.9, "square", 0.1);
    if (s % 2 === 0) {
      const root = BASS_ROOTS[Math.floor(s / 8)];
      const n = s % 4 === 2 ? root + 7 : root;
      note(midi(n), time, STEP * 1.8, "triangle", 0.22);
    }
  };

  const schedule = () => {
    while (nextTime < ctx.currentTime + 0.3) {
      playStep(step, nextTime);
      nextTime += STEP;
      step = (step + 1) % MELODY.length;
    }
  };

  return {
    async start() {
      await ctx.resume();
      nextTime = ctx.currentTime + 0.05;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(VOLUME, ctx.currentTime, 0.05);
      timer = setInterval(schedule, 50);
    },
    stop() {
      clearInterval(timer);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
      setTimeout(() => ctx.suspend(), 300);
    },
    close() {
      clearInterval(timer);
      ctx.close();
    },
  };
}

/* ---------- uses your own audio file instead ---------- */
function createFilePlayer(src) {
  const audio = new Audio(src);
  audio.loop = true;
  audio.volume = VOLUME;
  return {
    start: () => audio.play(),
    stop: () => audio.pause(),
    close: () => audio.pause(),
  };
}

export default function Music() {
  const [on, setOn] = useState(false);
  const player = useRef(null);

  useEffect(() => () => player.current && player.current.close(), []);

  const toggle = async () => {
    if (!player.current) {
      player.current = MUSIC_FILE ? createFilePlayer(MUSIC_FILE) : createChiptune();
    }
    try {
      if (on) {
        player.current.stop();
        setOn(false);
      } else {
        await player.current.start();
        setOn(true);
      }
    } catch {
      setOn(false); // the browser refused to play (or the file is missing)
    }
  };

  return (
    <button
      className={"sound-btn" + (on ? " on" : "")}
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Turn background music off" : "Turn background music on"}
    >
      <span className="eq" aria-hidden="true"><i /><i /><i /></span>
      {on ? "Sound on" : "Sound off"}
    </button>
  );
}