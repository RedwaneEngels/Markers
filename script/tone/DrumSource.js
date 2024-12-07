
export default class DrumSource{
    constructor(){
        this.source = new Tone.Gain(1.0); // permet de fusionner la sortie des 2 sons suivants
        this.kick = new Tone.MembraneSynth().connect(this.source);
        this.snare = new Tone.NoiseSynth().connect(this.source);
    
    
        const kickPatterns =  [[1,0,0,1,0,0,1,0],[1,1,1,1,1,1,1,1]]; // 2 choix de rythme; testez avec this.kickPat = 0 ou 1
        const snarePatterns = [[0,0,0,0,1,0,0,0],[1,1,1,1,1,1,1,1]]  // 2 choix 
        let curNote = 0;
        this.kickPat = 0;
        this.snarePat = 0;
    
        this.loop = new Tone.Loop(time => {
            if(kickPatterns[this.kickPat][curNote]!=0) {
                //this.kick.triggerAttackRelease("C2","8n", time);
            }
            if(snarePatterns[this.snarePat][curNote]!=0) {
                this.snare.triggerAttackRelease(0.2, time);
            }
    
            curNote = (curNote+1)%kickPatterns[0].length;
        }, "2n").start(0);
    }
}