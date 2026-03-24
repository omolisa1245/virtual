import { useEffect, useRef } from "react";

export default function AudioMeter({ analyser }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!analyser) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      requestAnimationFrame(draw);

      analyser.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const barWidth = canvas.width / bufferLength;

      const segmentHeight = 4;   // height of each LED block
      const segmentGap = 2;      // gap between blocks
      const totalSegments = Math.floor(
        canvas.height / (segmentHeight + segmentGap)
      );

      dataArray.forEach((value, i) => {
        const normalized = value / 255;
        const activeSegments = Math.floor(normalized * totalSegments);

        for (let j = 0; j < totalSegments; j++) {
          const y =
            canvas.height -
            (j + 1) * (segmentHeight + segmentGap);

          // Decide color based on position (not value)
          let color = "#22c55e"; // green

          if (j > totalSegments * 0.7) color = "#FF350D"; // red
          else if (j > totalSegments * 0.4) color = "#facc15"; // yellow

          // Dim inactive segments
          ctx.fillStyle =
            j < activeSegments ? color : "rgba(50,50,50,0.3)";

          ctx.fillRect(
            i * barWidth,
            y,
            barWidth - 2,
            segmentHeight
          );
        }
      });
    };

    draw();
  }, [analyser]);

  return (
    <canvas
      ref={canvasRef}
      width={80}   // narrower = more like your image
      height={200} // taller = better vertical meter
      className="bg-black rounded"
    />
  );
}