export const MONO_DSP_PRESETS = {
  flat: {
    id: 'flat',
    label: 'Flat',
    speed: '1.00x',
    readout: '1.00x · Auto-Gain ON · Flat EQ',
    bars: [34, 48, 62, 74, 68, 56, 48, 44, 52, 60, 54, 46, 38, 30, 24, 18],
  },
  slowed: {
    id: 'slowed',
    label: 'Slowed + Reverb',
    speed: '0.84x',
    readout: '0.84x · Convolver Reverb · −3.0 st',
    bars: [72, 84, 78, 64, 52, 42, 36, 32, 28, 26, 22, 20, 18, 16, 14, 12],
  },
  nightcore: {
    id: 'nightcore',
    label: 'Nightcore',
    speed: '1.24x',
    readout: '1.24x · Fast Pitch +3.7 st',
    bars: [28, 42, 58, 70, 82, 88, 76, 68, 74, 84, 78, 66, 54, 48, 38, 28],
  },
  bass: {
    id: 'bass',
    label: 'Deep Bass',
    speed: '1.00x',
    readout: '1.00x · 32Hz +6dB · Bass Boost',
    bars: [92, 96, 88, 76, 60, 44, 34, 30, 34, 40, 36, 30, 24, 20, 16, 14],
  },
};

export function getMonoPresetState(presetId, isPlaying = true) {
  const preset = MONO_DSP_PRESETS[presetId] || MONO_DSP_PRESETS.flat;
  const bars = isPlaying
    ? preset.bars
    : preset.bars.map((val) => Math.max(10, Math.round(val * 0.35)));
  return {
    ...preset,
    isPlaying: Boolean(isPlaying),
    statusText: isPlaying ? preset.readout : `${preset.speed} · Пауза`,
    bars,
  };
}
