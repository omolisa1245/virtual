export function createEQ(context){

  const bass = context.createBiquadFilter()
  bass.type = "lowshelf"
  bass.frequency.value = 200

  const mid = context.createBiquadFilter()
  mid.type = "peaking"
  mid.frequency.value = 1000

  const treble = context.createBiquadFilter()
  treble.type = "highshelf"
  treble.frequency.value = 3000

  bass.connect(mid)
  mid.connect(treble)

  return { bass, mid, treble }

}