"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { ObsidianSfxType } from "@/lib/soundEffects";

const STORAGE_KEY = "obsidian-ambient-audio";
const MUTE_STORAGE_KEY = "obsidian-audio-muted";
const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, article, .obsidian-card, .obsidian-interactive';

// Dark minimal D-minor / Bb-major9 / G-minor9 / A-sus4 harmonic progression (frequencies in Hz)
const CHORD_PROGRESSION = [
  {
    bass: 73.42, // D2
    pad: [146.83, 220.0, 261.63, 329.63], // D3, A3, C4, E4 (Dm9)
    arp: [293.66, 349.23, 440.0, 523.25, 659.25], // D4, F4, A4, C5, E5
  },
  {
    bass: 58.27, // Bb1
    pad: [116.54, 174.61, 220.0, 293.66], // Bb2, F3, A3, D4 (BbMaj7)
    arp: [293.66, 349.23, 440.0, 466.16, 587.33], // D4, F4, A4, Bb4, D5
  },
  {
    bass: 98.0, // G2
    pad: [146.83, 196.0, 233.08, 293.66], // D3, G3, Bb3, D4 (Gm)
    arp: [293.66, 392.0, 466.16, 587.33, 698.46], // D4, G4, Bb4, D5, F5
  },
  {
    bass: 55.0, // A1
    pad: [110.0, 164.81, 220.0, 293.66], // A2, E3, A3, D4 (Asus4)
    arp: [261.63, 329.63, 440.0, 523.25, 659.25], // C4, E4, A4, C5, E5
  },
] as const;

interface AudioEngine {
  ctx: AudioContext;
  masterGain: GainNode;
  ambientGain: GainNode;
  sfxGain: GainNode;
  dryBus: GainNode;
  delaySend: GainNode;
  sfxDelaySend: GainNode;
  chordTimer: number | null;
  arpTimer: number | null;
  chordIndex: number;
  arpStep: number;
  isDisposed: boolean;
}

export function AmbientAudioPlayer() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const engineRef = useRef<AudioEngine | null>(null);
  const isPlayingRef = useRef(false);
  const isMutedRef = useRef(false);
  const lastDropletAtRef = useRef(0);
  const lastTickAtRef = useRef(0);
  const prevPathRef = useRef<string | null>(null);

  const triggerPadChord = useCallback((engine: AudioEngine) => {
    if (engine.isDisposed || engine.ctx.state !== "running") return;
    const { ctx, dryBus, delaySend } = engine;
    const chord =
      CHORD_PROGRESSION[engine.chordIndex % CHORD_PROGRESSION.length];
    engine.chordIndex += 1;

    const now = ctx.currentTime;
    const duration = 8.4;

    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(chord.bass, now);
    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.linearRampToValueAtTime(0.24, now + 2.0);
    subGain.gain.setValueAtTime(0.2, now + 5.5);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    subOsc.connect(subGain);
    subGain.connect(dryBus);
    subOsc.start(now);
    subOsc.stop(now + duration + 0.1);

    chord.pad.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const voiceGain = ctx.createGain();

      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime(idx % 2 === 0 ? -4 : 4, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(520, now);
      filter.frequency.linearRampToValueAtTime(920, now + 3.5);
      filter.frequency.linearRampToValueAtTime(480, now + duration);

      const peak = idx === 0 ? 0.075 : 0.055;
      voiceGain.gain.setValueAtTime(0.0001, now);
      voiceGain.gain.linearRampToValueAtTime(peak, now + 2.4);
      voiceGain.gain.setValueAtTime(peak * 0.85, now + 5.2);
      voiceGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(voiceGain);
      voiceGain.connect(dryBus);
      voiceGain.connect(delaySend);

      osc.start(now);
      osc.stop(now + duration + 0.1);
    });
  }, []);

  const triggerPluckNote = useCallback((engine: AudioEngine) => {
    if (engine.isDisposed || engine.ctx.state !== "running") return;
    const { ctx, dryBus, delaySend } = engine;
    const chord =
      CHORD_PROGRESSION[
        Math.max(0, engine.chordIndex - 1) % CHORD_PROGRESSION.length
      ];
    const pattern = [0, 2, 4, 1, 3, 2];
    const noteIdx = pattern[engine.arpStep % pattern.length];
    engine.arpStep += 1;

    if (engine.arpStep % 7 === 0) return;

    const freq = chord.arp[noteIdx % chord.arp.length];
    const now = ctx.currentTime;
    const duration = 2.6;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();
    const env = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(0.18, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.055, now + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(dryBus);
    env.connect(delaySend);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }, []);

  // Acoustic water-droplet-in-pond synthesis (reduced by 20% amplitude per user request)
  const triggerDropletSound = useCallback(
    (engine: AudioEngine, isInteractive: boolean) => {
      if (engine.isDisposed || engine.ctx.state !== "running" || isMutedRef.current) {
        return;
      }
      const { ctx, sfxGain, sfxDelaySend } = engine;
      const now = ctx.currentTime;

      const baseFreq = (isInteractive ? 620 : 510) * (0.92 + Math.random() * 0.16);
      const endFreq = baseFreq * (isInteractive ? 2.45 : 2.15);

      const dropOsc = ctx.createOscillator();
      const dropGain = ctx.createGain();
      dropOsc.type = "sine";
      dropOsc.frequency.setValueAtTime(baseFreq, now);
      dropOsc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.068);

      // 20% quieter than previous 0.17 / 0.12 -> 0.136 / 0.096
      dropGain.gain.setValueAtTime(0.0001, now);
      dropGain.gain.linearRampToValueAtTime(
        isInteractive ? 0.136 : 0.096,
        now + 0.007
      );
      dropGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.125);

      dropOsc.connect(dropGain);
      dropGain.connect(sfxGain);
      dropGain.connect(sfxDelaySend);
      dropOsc.start(now);
      dropOsc.stop(now + 0.14);

      // Soft water surface impact body (20% quieter: 0.075 -> 0.06)
      const thumpOsc = ctx.createOscillator();
      const thumpGain = ctx.createGain();
      thumpOsc.type = "sine";
      thumpOsc.frequency.setValueAtTime(195, now);
      thumpOsc.frequency.exponentialRampToValueAtTime(88, now + 0.032);

      thumpGain.gain.setValueAtTime(0.0001, now);
      thumpGain.gain.linearRampToValueAtTime(0.06, now + 0.003);
      thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

      thumpOsc.connect(thumpGain);
      thumpGain.connect(sfxGain);
      thumpOsc.start(now);
      thumpOsc.stop(now + 0.045);
    },
    []
  );

  // Subtle Obsidian UI & countdown sound effects (tick, tab, open, close, file, unlock)
  const triggerUiSound = useCallback(
    (engine: AudioEngine, type: ObsidianSfxType) => {
      if (engine.isDisposed || engine.ctx.state !== "running" || isMutedRef.current) {
        return;
      }
      const { ctx, sfxGain, sfxDelaySend } = engine;
      const now = ctx.currentTime;

      if (type === "tick") {
        const nowMs = performance.now();
        if (nowMs - lastTickAtRef.current < 850) return;
        lastTickAtRef.current = nowMs;

        // Precision horological glass tick
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(1240, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.022);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.034, now + 0.003);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

        osc.connect(gain);
        gain.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 0.038);
        return;
      }

      if (type === "open") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(740, now + 0.11);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.075, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

        osc.connect(gain);
        gain.connect(sfxGain);
        gain.connect(sfxDelaySend);
        osc.start(now);
        osc.stop(now + 0.15);
        return;
      }

      if (type === "close") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + 0.1);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.065, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

        osc.connect(gain);
        gain.connect(sfxGain);
        osc.start(now);
        osc.stop(now + 0.14);
        return;
      }

      if (type === "tab") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(480, now);
        osc.frequency.exponentialRampToValueAtTime(720, now + 0.075);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.055, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

        osc.connect(gain);
        gain.connect(sfxGain);
        gain.connect(sfxDelaySend);
        osc.start(now);
        osc.stop(now + 0.12);
        return;
      }

      if (type === "file") {
        // Crystalline two-tone file / external tab chime
        [659.25, 987.77].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const t0 = now + idx * 0.045;
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, t0);

          gain.gain.setValueAtTime(0.0001, t0);
          gain.gain.linearRampToValueAtTime(0.065, t0 + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.16);

          osc.connect(gain);
          gain.connect(sfxGain);
          gain.connect(sfxDelaySend);
          osc.start(t0);
          osc.stop(t0 + 0.18);
        });
        return;
      }

      if (type === "unlock") {
        // Ascending D-minor9 reveal chord chime
        [587.33, 880.0, 1174.66].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const t0 = now + idx * 0.08;
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, t0);

          gain.gain.setValueAtTime(0.0001, t0);
          gain.gain.linearRampToValueAtTime(0.08, t0 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.45);

          osc.connect(gain);
          gain.connect(sfxGain);
          gain.connect(sfxDelaySend);
          osc.start(t0);
          osc.stop(t0 + 0.48);
        });
      }
    },
    []
  );

  const ensureEngine = useCallback(
    async (withAmbientLoops: boolean): Promise<AudioEngine | null> => {
      if (typeof window === "undefined") return null;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;

      if (!engineRef.current) {
        const ctx = new AudioCtx();

        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(isMutedRef.current ? 0 : 1, ctx.currentTime);

        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-18, ctx.currentTime);
        compressor.ratio.setValueAtTime(4, ctx.currentTime);

        const ambientGain = ctx.createGain();
        ambientGain.gain.setValueAtTime(0, ctx.currentTime);

        const warmthFilter = ctx.createBiquadFilter();
        warmthFilter.type = "lowpass";
        warmthFilter.frequency.setValueAtTime(1650, ctx.currentTime);

        const dryBus = ctx.createGain();
        dryBus.gain.setValueAtTime(0.85, ctx.currentTime);

        const delaySend = ctx.createGain();
        delaySend.gain.setValueAtTime(0.35, ctx.currentTime);

        const delayNode = ctx.createDelay(1.0);
        delayNode.delayTime.setValueAtTime(0.42, ctx.currentTime);

        const delayFeedback = ctx.createGain();
        delayFeedback.gain.setValueAtTime(0.32, ctx.currentTime);

        const delayFilter = ctx.createBiquadFilter();
        delayFilter.type = "lowpass";
        delayFilter.frequency.setValueAtTime(1100, ctx.currentTime);

        delaySend.connect(delayNode);
        delayNode.connect(delayFilter);
        delayFilter.connect(delayFeedback);
        delayFeedback.connect(delayNode);
        delayFilter.connect(warmthFilter);

        dryBus.connect(warmthFilter);
        warmthFilter.connect(ambientGain);
        ambientGain.connect(compressor);

        // Water-droplet & UI SFX bus with subtle pond echo
        const sfxGain = ctx.createGain();
        sfxGain.gain.setValueAtTime(0.95, ctx.currentTime);

        const sfxDelaySend = ctx.createGain();
        sfxDelaySend.gain.setValueAtTime(0.42, ctx.currentTime);

        const sfxDelay = ctx.createDelay(1.0);
        sfxDelay.delayTime.setValueAtTime(0.19, ctx.currentTime);

        const sfxFeedback = ctx.createGain();
        sfxFeedback.gain.setValueAtTime(0.28, ctx.currentTime);

        const sfxFilter = ctx.createBiquadFilter();
        sfxFilter.type = "lowpass";
        sfxFilter.frequency.setValueAtTime(1900, ctx.currentTime);

        sfxDelaySend.connect(sfxDelay);
        sfxDelay.connect(sfxFilter);
        sfxFilter.connect(sfxFeedback);
        sfxFeedback.connect(sfxDelay);
        sfxFilter.connect(sfxGain);

        sfxGain.connect(compressor);
        compressor.connect(masterGain);
        masterGain.connect(ctx.destination);

        engineRef.current = {
          ctx,
          masterGain,
          ambientGain,
          sfxGain,
          dryBus,
          delaySend,
          sfxDelaySend,
          chordTimer: null,
          arpTimer: null,
          chordIndex: 0,
          arpStep: 0,
          isDisposed: false,
        };
      }

      const engine = engineRef.current;
      if (engine.ctx.state === "suspended") {
        try {
          await engine.ctx.resume();
        } catch {
          return null;
        }
      }

      if (engine.ctx.state !== "running") {
        return null;
      }

      if (withAmbientLoops) {
        if (engine.chordTimer === null) {
          triggerPadChord(engine);
          engine.chordTimer = window.setInterval(() => {
            triggerPadChord(engine);
          }, 7500);
        }

        if (engine.arpTimer === null) {
          engine.arpTimer = window.setInterval(() => {
            triggerPluckNote(engine);
          }, 1500);
        }
      }

      return engine;
    },
    [triggerPadChord, triggerPluckNote]
  );

  const startPlayback = useCallback(async (): Promise<boolean> => {
    const engine = await ensureEngine(true);
    if (!engine) return false;

    isPlayingRef.current = true;
    setIsPlaying(true);
    setHasInteracted(true);

    const now = engine.ctx.currentTime;
    engine.ambientGain.gain.cancelScheduledValues(now);
    engine.ambientGain.gain.setValueAtTime(engine.ambientGain.gain.value, now);
    engine.ambientGain.gain.linearRampToValueAtTime(0.24, now + 1.4);
    return true;
  }, [ensureEngine]);

  const pausePlayback = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    setHasInteracted(true);

    const engine = engineRef.current;
    if (!engine) return;
    const now = engine.ctx.currentTime;
    engine.ambientGain.gain.cancelScheduledValues(now);
    engine.ambientGain.gain.setValueAtTime(engine.ambientGain.gain.value, now);
    engine.ambientGain.gain.linearRampToValueAtTime(0, now + 0.4);
  }, []);

  const togglePlay = useCallback(async () => {
    if (isPlayingRef.current) {
      pausePlayback();
      try {
        window.localStorage.setItem(STORAGE_KEY, "paused");
      } catch {
        // Ignore storage restrictions
      }
    } else {
      try {
        window.localStorage.setItem(STORAGE_KEY, "playing");
      } catch {
        // Ignore storage restrictions
      }
      if (isMutedRef.current) {
        isMutedRef.current = false;
        setIsMuted(false);
        try {
          window.localStorage.setItem(MUTE_STORAGE_KEY, "0");
        } catch {
          // Ignore
        }
        if (engineRef.current) {
          const now = engineRef.current.ctx.currentTime;
          engineRef.current.masterGain.gain.cancelScheduledValues(now);
          engineRef.current.masterGain.gain.setValueAtTime(
            engineRef.current.masterGain.gain.value,
            now
          );
          engineRef.current.masterGain.gain.linearRampToValueAtTime(1, now + 0.2);
        }
      }
      await startPlayback();
    }
  }, [pausePlayback, startPlayback]);

  const toggleMute = useCallback(() => {
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    try {
      window.localStorage.setItem(MUTE_STORAGE_KEY, nextMuted ? "1" : "0");
    } catch {
      // Ignore storage restrictions
    }

    const engine = engineRef.current;
    if (!engine) return;
    const now = engine.ctx.currentTime;
    engine.masterGain.gain.cancelScheduledValues(now);
    engine.masterGain.gain.setValueAtTime(engine.masterGain.gain.value, now);
    engine.masterGain.gain.linearRampToValueAtTime(nextMuted ? 0 : 1, now + 0.25);
  }, []);

  // Play crisp tab sound when navigating between routes
  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    if (isMutedRef.current || !engineRef.current) return;
    if (engineRef.current.ctx.state === "running") {
      triggerUiSound(engineRef.current, "tab");
    }
  }, [pathname, triggerUiSound]);

  // Listen for custom UI & countdown sound events (tick, open, close, file, unlock)
  useEffect(() => {
    const onSfx = (e: Event) => {
      if (isMutedRef.current) return;
      const custom = e as CustomEvent<{ type?: ObsidianSfxType }>;
      const sfxType = custom.detail?.type;
      if (!sfxType) return;

      const engine = engineRef.current;
      if (!engine || engine.ctx.state !== "running") return;
      triggerUiSound(engine, sfxType);
    };

    window.addEventListener("obsidian:sfx", onSfx);
    return () => window.removeEventListener("obsidian:sfx", onSfx);
  }, [triggerUiSound]);

  // Auto-start sound immediately (or on first browser-permitted gesture) + water-droplet & file/tab SFX
  useEffect(() => {
    let savedPref: string | null = null;
    let savedMute: string | null = null;
    try {
      savedPref = window.localStorage.getItem(STORAGE_KEY);
      savedMute = window.localStorage.getItem(MUTE_STORAGE_KEY);
    } catch {
      savedPref = null;
      savedMute = null;
    }

    if (savedMute === "1") {
      isMutedRef.current = true;
      queueMicrotask(() => setIsMuted(true));
    }

    let ambientStarted = savedPref === "paused" || savedMute === "1";

    // Attempt immediate autoplay if browser permits it right away
    let autoplayTimer: number | null = null;
    if (!ambientStarted) {
      autoplayTimer = window.setTimeout(() => {
        void startPlayback().then((started) => {
          if (started) {
            ambientStarted = true;
          }
        });
      }, 0);
    }

    const handleInteraction = async (target: EventTarget | null) => {
      const nowMs = performance.now();
      if (nowMs - lastDropletAtRef.current < 90) return;
      lastDropletAtRef.current = nowMs;

      const el = target instanceof Element ? target : null;
      const isControl = Boolean(el?.closest("[data-obsidian-audio-control]"));

      if (!ambientStarted && !isMutedRef.current) {
        ambientStarted = true;
        if (!isControl) {
          await startPlayback();
        }
      }

      if (isMutedRef.current) return;

      const engine = await ensureEngine(isPlayingRef.current);
      if (!engine) return;

      // File / PDF / external tab sound when clicking downloads or external links
      const fileLink = el?.closest(
        'a[download], a[href$=".pdf"], a[target="_blank"]'
      );
      if (fileLink) {
        triggerUiSound(engine, "file");
        return;
      }

      const isInteractive = Boolean(el?.closest(INTERACTIVE_SELECTOR));
      triggerDropletSound(engine, isInteractive);
    };

    const onPointerDown = (e: PointerEvent) => {
      void handleInteraction(e.target);
    };

    const onTouchStart = (e: TouchEvent) => {
      void handleInteraction(e.target);
    };

    const onKeyDown = () => {
      if (!ambientStarted && !isMutedRef.current) {
        ambientStarted = true;
        void startPlayback();
      }
    };

    document.addEventListener("pointerdown", onPointerDown, {
      passive: true,
      capture: true,
    });
    document.addEventListener("touchstart", onTouchStart, {
      passive: true,
      capture: true,
    });
    window.addEventListener("keydown", onKeyDown, { passive: true });

    return () => {
      if (autoplayTimer !== null) window.clearTimeout(autoplayTimer);
      document.removeEventListener("pointerdown", onPointerDown, {
        capture: true,
      });
      document.removeEventListener("touchstart", onTouchStart, {
        capture: true,
      });
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [ensureEngine, startPlayback, triggerDropletSound, triggerUiSound]);

  // Clean up Web Audio resources on unmount
  useEffect(() => {
    return () => {
      const engine = engineRef.current;
      if (!engine) return;
      engine.isDisposed = true;
      if (engine.chordTimer !== null) window.clearInterval(engine.chordTimer);
      if (engine.arpTimer !== null) window.clearInterval(engine.arpTimer);
      void engine.ctx.close();
      engineRef.current = null;
    };
  }, []);

  const bars = [0.45, 0.9, 0.6, 0.8];
  const activeVisual = isPlaying && !isMuted;

  return (
    <div
      data-obsidian-audio-control="true"
      className="no-print fixed right-4 bottom-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-sm border border-[#282D2B] bg-[#101214]/92 px-3 py-2 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.9)] backdrop-blur-md sm:right-6 sm:bottom-6"
    >
      {/* Equalizer indicator */}
      <div aria-hidden="true" className="flex h-4 items-end gap-[3px] px-0.5">
        {bars.map((heightRatio, idx) => (
          <motion.span
            key={idx}
            animate={
              activeVisual && !prefersReduced
                ? {
                    scaleY: [heightRatio, 0.28, 1, heightRatio * 0.65],
                  }
                : { scaleY: activeVisual ? heightRatio : 0.24 }
            }
            transition={
              activeVisual && !prefersReduced
                ? {
                    duration: 0.95 + idx * 0.16,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                  }
                : { duration: 0.25 }
            }
            style={{ originY: 1 }}
            className={`h-4 w-[2px] rounded-full ${
              activeVisual ? "bg-[#C5F467]" : "bg-[#969B99]/50"
            }`}
          />
        ))}
      </div>

      {/* Track label */}
      <div className="min-w-0 pr-1">
        <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#F4F5F3] uppercase">
          OBSIDIAN AUDIO
        </p>
        <p className="truncate font-mono text-[10px] text-[#969B99]">
          {isMuted
            ? "Sound Off (Muted)"
            : activeVisual
            ? "Ambient + Pond SFX"
            : hasInteracted
            ? "Music Paused · SFX On"
            : "Auto-starts on tap"}
        </p>
      </div>

      {/* Play / Pause ambient music */}
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        aria-pressed={isPlaying}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#282D2B] bg-[#08090A] text-[#C5F467] transition-colors hover:border-[#C5F467] hover:bg-[#171A1C] active:scale-95"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
        )}
      </button>

      {/* Master Sound Off / On */}
      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? "Turn sound on" : "Turn all sound off"}
        aria-pressed={isMuted}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[#282D2B] bg-[#08090A] text-[#969B99] transition-colors hover:border-[#C5F467] hover:text-[#F4F5F3] active:scale-95"
      >
        {isMuted ? (
          <VolumeX className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
        ) : (
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
