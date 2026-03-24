let context;
let masterGain;

export function initAudioContext() {
  if (!context) {
    context = new AudioContext();

    // MASTER OUTPUT
    masterGain = context.createGain();
    masterGain.gain.value = 1;
    masterGain.connect(context.destination);
  }
}

export function getContext() {
  if (!context) initAudioContext();
  return context;
}

export function getMasterGain() {
  if (!masterGain) initAudioContext();
  return masterGain;
}