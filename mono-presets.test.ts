import test from 'node:test';
import assert from 'node:assert/strict';
import { MONO_DSP_PRESETS, getMonoPresetState } from './mono-presets.js';

test('returns requested DSP preset with active bars when playing', () => {
  const state = getMonoPresetState('slowed', true);
  assert.equal(state.id, 'slowed');
  assert.equal(state.speed, '0.84x');
  assert.match(state.statusText, /Convolver Reverb/);
  assert.deepEqual(state.bars, MONO_DSP_PRESETS.slowed.bars);
});

test('falls back to flat preset for unknown ids', () => {
  const state = getMonoPresetState('unknown-preset', true);
  assert.equal(state.id, 'flat');
  assert.equal(state.speed, '1.00x');
});

test('attenuates spectrum bars and updates status when paused', () => {
  const state = getMonoPresetState('bass', false);
  assert.equal(state.isPlaying, false);
  assert.equal(state.statusText, '1.00x · Пауза');
  assert.ok(state.bars.every((v: number, idx: number) => v < MONO_DSP_PRESETS.bass.bars[idx] && v >= 10));
});
