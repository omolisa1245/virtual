import React, { useState, useEffect } from "react";
import EQKnob from "./EQKnob";
import Crossfader from "./Crossfader";
import AudioMeter from "./AudioMeter";
import Volume from "./Volume";

const Mixer = ({ analyserA, analyserB, gainA, gainB, eqA, eqB, masterGainRef, audioCtx }) => {
    const [cross, setCross] = useState(0.5); // 0 → 1

    // Update deck gains based on crossfader
    useEffect(() => {
        if (!gainA || !gainB) return;

        const a = Math.cos(cross * 0.5 * Math.PI);
        const b = Math.cos((1 - cross) * 0.5 * Math.PI);

        gainA.gain.value = a;
        gainB.gain.value = b;
    }, [cross, gainA, gainB]);

    return (
        <div className="bg-gray-950 p-4 -ml-4 lg:ml-5 shadow-xl">
            <h2 className="text-center text-gray-400 mb-4">MIXER</h2>

            {/* EQ Knobs */}
            <div className="flex gap-7">
                {/* Deck A */}
                <div className="grid grid-cols-2 gap-7">
                    <EQKnob label="LOW" filter={eqA?.low} />
                    <EQKnob label="MID" filter={eqA?.mid} />
                    <EQKnob label="HIGH" filter={eqA?.high} />
                    <EQKnob label="Filter" filter={eqA?.high} />
                </div>
                <div className="grid grid-cols-1 gap-4">
                    <EQKnob label="Delay" filter={eqA?.mid} />
                    <EQKnob label="Noise" filter={eqA?.high} />
                </div>

                {/* Deck B */}
                <div className="grid grid-cols-2 gap-7">
                    <EQKnob label="LOW" filter={eqB?.low} />
                    <EQKnob label="MID" filter={eqB?.mid} />
                    <EQKnob label="HIGH" filter={eqB?.high} />
                    <EQKnob label="Filter" filter={eqB?.high} />
                </div>
            </div>

            {/* Audio Meters + MASTER Volume */}
            <div className="flex gap-12 ml-6 lg:ml-0 lg:justify-between my-4">
                <AudioMeter analyser={analyserA} style={{ opacity: gainA?.gain.value }} />

                <Volume
                    label="MASTER"
                    color="#69B34C"
                    gainNode={masterGainRef}
                    audioCtx={{ current: audioCtx }}
                />

                <AudioMeter analyser={analyserB} style={{ opacity: gainB?.gain.value }} />
            </div>

            {/* Crossfader */}
            <div className="mt-4">
                <Crossfader deckAGain={gainA} deckBGain={gainB} value={cross} onChange={setCross} />
            </div>
        </div>
    );
};

export default Mixer;