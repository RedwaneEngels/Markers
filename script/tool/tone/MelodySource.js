import SoundSource from "../soundSource.js";
import G from "../../global.js"
import Equalizer from "../../view3D/equalizer.js";

export default class MelodySource extends SoundSource {

    constructor(){
        super(new Equalizer());
        const notes = ["D4","D4","D5","A4","G4","F#4", "D4", "D4", "D5", "A4", "G4", "F#4", "E4","E4","E5","A4","G4","F4"]; // succession de notes
    let curNote = 0;

    this.source = new Tone.AMSynth();
    this.audioOutput = this.source;

    
    this.analyser = G.audioCtx.createAnalyser(); // AudioNode pour analyser un son en fréquence
    this.source.connect(this.analyser);
    this.analyser.fftSize = 32;
    var bufferLength = this.analyser.frequencyBinCount; // nombre de fréquences analysées
    this.dataArray = new Uint8Array(bufferLength);

    const loop = new Tone.Loop(time => {
          this.source.triggerAttackRelease(notes[curNote],0.2,time);
          curNote = (curNote+1)%notes.length;
           }, "4n"); // 4n = note noire = rythme de la séquence
    loop.start(0);
    }



}