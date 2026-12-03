import React from 'react';
import {Composition, Still} from 'remotion';
import {loadFont} from '@remotion/google-fonts/PlusJakartaSans';
import {
  Video1GajiNumpangLewat,
  Video1Props,
} from './compositions/Video1GajiNumpangLewat';
import {CoverVideo1} from './compositions/CoverVideo1';
import {
  VIDEO1_DURATION_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from './theme';

loadFont('normal', {
  weights: ['600', '700', '800'],
  subsets: ['latin'],
});

const defaultVideo1Props: Video1Props = {
  hasVoiceover: false,
  hasBgm: true,
  hasSfx: true,
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Video1GajiNumpangLewat"
        component={Video1GajiNumpangLewat}
        durationInFrames={VIDEO1_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={defaultVideo1Props}
        calculateMetadata={({props}) => {
          return {
            durationInFrames: props.totalFrames ?? VIDEO1_DURATION_FRAMES,
          };
        }}
      />

      <Still
        id="CoverVideo1"
        component={CoverVideo1}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
