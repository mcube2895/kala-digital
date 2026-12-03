import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {BrandChrome} from '../components/BrandChrome';
import {KalaNarrator} from '../components/KalaNarrator';
import {SubtitleBar} from '../components/SubtitleBar';
import {VIDEO1_CAPTIONS} from '../data/video1Script';
import {Scene1Hook} from '../scenes/Scene1Hook';
import {Scene2Pain} from '../scenes/Scene2Pain';
import {Scene3SetupDashboard} from '../scenes/Scene3SetupDashboard';
import {Scene4OverBudget} from '../scenes/Scene4OverBudget';
import {Scene5AllTabs} from '../scenes/Scene5AllTabs';
import {Scene6CTA} from '../scenes/Scene6CTA';

export type Video1Props = {
  hasVoiceover: boolean;
  hasBgm: boolean;
  hasSfx: boolean;
};

const SCENE_SEGMENTS = [
  {from: 0, duration: 240, label: '01 • Masalah Gaji'},
  {from: 240, duration: 300, label: '02 • Kebocoran Halus'},
  {from: 540, duration: 465, label: '03 • Pembagi Otomatis'},
  {from: 1005, duration: 390, label: '04 • Alarm Over Budget'},
  {from: 1395, duration: 420, label: '05 • 7 Tab Lengkap'},
  {from: 1815, duration: 465, label: '06 • Promo Lynk.id'},
] as const;

export const Video1GajiNumpangLewat: React.FC<Video1Props> = ({
  hasVoiceover,
  hasBgm,
  hasSfx,
}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const currentSec = frame / fps;

  // Determine active caption cue and narrator expression
  const activeCue = VIDEO1_CAPTIONS.find(
    (c) => currentSec >= c.startSec && currentSec <= c.endSec
  );

  const activeSegment =
    SCENE_SEGMENTS.find((s) => frame >= s.from && frame < s.from + s.duration) ??
    SCENE_SEGMENTS[SCENE_SEGMENTS.length - 1];

  const narratorExpression = activeCue ? activeCue.expression : 'explaining';
  const isNarratorTalking = Boolean(activeCue);

  // Smooth BGM volume with fade-in, auto-ducking during voiceover, and fade-out
  const bgmVolume = (f: number) => {
    const fadeIn = interpolate(f, [0, 30], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const fadeOut = interpolate(f, [durationInFrames - 45, durationInFrames], [1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    // Duck BGM cleanly when user voiceover is present so narration is crystal clear
    const baseLevel = hasVoiceover ? 0.14 : 0.34;
    return baseLevel * fadeIn * fadeOut;
  };

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {/* Background & Persistent KalaDigital Brand Chrome */}
      <BrandChrome sceneLabel={activeSegment.label} />

      {/* 6 Animated Marketing Scenes (Total: 2280 frames = 76 seconds @ 30fps, synced to vo_video1.m4a) */}
      <Sequence from={0} durationInFrames={240}>
        <Scene1Hook />
      </Sequence>

      <Sequence from={240} durationInFrames={300}>
        <Scene2Pain />
      </Sequence>

      <Sequence from={540} durationInFrames={465}>
        <Scene3SetupDashboard />
      </Sequence>

      <Sequence from={1005} durationInFrames={390}>
        <Scene4OverBudget />
      </Sequence>

      <Sequence from={1395} durationInFrames={420}>
        <Scene5AllTabs />
      </Sequence>

      <Sequence from={1815} durationInFrames={465}>
        <Scene6CTA />
      </Sequence>

      {/* Neat Cartoon Male Narrator ("Raka") positioned cleanly at bottom-right */}
      <div
        style={{
          position: 'absolute',
          right: 26,
          bottom: 430,
          zIndex: 35,
          pointerEvents: 'none',
        }}
      >
        <KalaNarrator expression={narratorExpression} talking={isNarratorTalking} scale={0.94} />
      </div>

      {/* Synced Kinetic Subtitles (TikTok / IG Reels safe zone) */}
      <SubtitleBar cue={activeCue} />

      {/* AUDIO LAYER 1: Background Music (Auto-generated or custom public/audio/bgm.mp3) */}
      {hasBgm && (
        <Audio src={staticFile('audio/bgm_ready.mp3')} volume={bgmVolume} loop />
      )}

      {/* AUDIO LAYER 2: User's Own Voiceover Narration (public/audio/vo_video1.*) */}
      {hasVoiceover && (
        <Audio src={staticFile('audio/vo_video1_ready.mp3')} volume={1} />
      )}

      {/* AUDIO LAYER 3: Subtle Studio SFX at Key Visual Beats (synced to vo_video1.m4a) */}
      {hasSfx && (
        <>
          {/* Scene 1 balance alert */}
          <Sequence from={60} durationInFrames={35}>
            <Audio src={staticFile('audio/sfx_alert.mp3')} volume={0.32} />
          </Sequence>
          {/* Scene transitions */}
          <Sequence from={238} durationInFrames={24}>
            <Audio src={staticFile('audio/sfx_whoosh.mp3')} volume={0.28} />
          </Sequence>
          <Sequence from={538} durationInFrames={24}>
            <Audio src={staticFile('audio/sfx_whoosh.mp3')} volume={0.28} />
          </Sequence>
          {/* Yellow cell salary update chime */}
          <Sequence from={700} durationInFrames={35}>
            <Audio src={staticFile('audio/sfx_chime.mp3')} volume={0.35} />
          </Sequence>
          <Sequence from={1003} durationInFrames={24}>
            <Audio src={staticFile('audio/sfx_whoosh.mp3')} volume={0.28} />
          </Sequence>
          {/* OVER BUDGET alarm */}
          <Sequence from={1270} durationInFrames={35}>
            <Audio src={staticFile('audio/sfx_alert.mp3')} volume={0.38} />
          </Sequence>
          <Sequence from={1393} durationInFrames={24}>
            <Audio src={staticFile('audio/sfx_whoosh.mp3')} volume={0.28} />
          </Sequence>
          <Sequence from={1813} durationInFrames={24}>
            <Audio src={staticFile('audio/sfx_whoosh.mp3')} volume={0.28} />
          </Sequence>
          {/* Rp 49.000 Offer reveal chime */}
          <Sequence from={1850} durationInFrames={40}>
            <Audio src={staticFile('audio/sfx_chime.mp3')} volume={0.4} />
          </Sequence>
        </>
      )}
    </AbsoluteFill>
  );
};
