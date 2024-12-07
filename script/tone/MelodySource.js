
export default class MelodySource{

    constructor(){
        const notes = ["D3","A3","D3","F#3","A2","E3"]; // succession de notes
    let curNote = 0;

    this.source = new Tone.AMSynth();
    const loop = new Tone.Loop(time => {
          this.source.triggerAttackRelease(notes[curNote],0.2,time);
          curNote = (curNote+1)%notes.length;
           }, "4n"); // 4n = note noire = rythme de la séquence
    loop.start(0);
    }


}