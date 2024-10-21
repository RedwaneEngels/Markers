import Tool from "./tool.js";
import G from "../global.js"

export default class SoundSource extends Tool {

    constructor(v) {
        super(v);
        this.source= G.audioCtx.createMediaElementSource(document.getElementById('sound'));
        document.getElementById('sound').play();
        this.audioOutput = this.source;
    }


    connectTo(t) {
        if (!(t instanceof SoundSource) ){
            super.connectTo(t)
        } 
    }

}