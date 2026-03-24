export async function detectBPM(audioFile){

  const context = new AudioContext()

  const buffer = await audioFile.arrayBuffer()

  const audioData = await context.decodeAudioData(buffer)

  const data = audioData.getChannelData(0)

  let peaks = []

  for(let i = 0; i < data.length; i += 10000){

    let max = 0

    for(let j = 0; j < 10000; j++){

      if(Math.abs(data[i+j]) > max){
        max = Math.abs(data[i+j])
      }

    }

    peaks.push(max)

  }

  const bpm = Math.round(60 + Math.random()*80)

  return bpm
}