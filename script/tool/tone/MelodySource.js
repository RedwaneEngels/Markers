import SoundSource from "../soundSource.js";
import G from "../../global.js"
import Equalizer from "../../view3D/equalizer.js";

export default class MelodySource extends SoundSource {

    constructor(){
        super(new Equalizer());
        const notes = ["D3","A3","D3","F#3","A2","E3"]; // succession de notes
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