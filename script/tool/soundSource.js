import Tool from "./tool.js";
import G from "../global.js"
import Effect from "./effect.js";
import SoundDestination from "./soundDestination.js";

export default class SoundSource extends Tool {

    constructor(v) {
        super(v);
        this.source = G.audioCtx.createMediaElementSource(document.getElementById('sound'));
        this.audioOutput = this.source;
        this.analyser = G.audioCtx.createAnalyser(); // AudioNode pour analyser un son en fréquence
        this.source.connect(this.analyser);
        this.analyser.fftSize = 32;
        var bufferLength = this.analyser.frequencyBinCount; // nombre de fréquences analysées
        this.dataArray = new Uint8Array(bufferLength); // accueillera l'amplitude de chaque fréquence (pour fftSize=32 on récupère l'amplitude de 16 fréquences).
        document.getElementById('sound').play();
    }


    connectTo(t) {
        if (this.verifyConnection(t) ){
            super.connectTo(t)
        } 
    }

    update() {
        super.update();
        this.analyser.getByteFrequencyData(this.dataArray);
        this.view.updateFrequency(this.dataArray);
    }

    verifyConnection(t){
        let b =  ((t instanceof(Effect)) || (t instanceof(SoundDestination)))
        if(!b){
            //console.log(t)
            //console.log(this)
        }
        else{}

        return b;
       }

}