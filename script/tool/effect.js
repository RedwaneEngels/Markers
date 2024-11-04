import Tool from "./tool.js";
import G from "../global.js"
import SoundSource from "./soundSource.js";
import * as THREE from '../../lib/three/build/three.module.js';

export default class Effect extends Tool {

    constructor(v) {
        super(v);
        this.audioInput = G.audioCtx.createGain();
        this.volume = 0;
        this.audioOutput = this.audioInput;
        this.mapping = {"rotZ":"volume","distance":"volume"};
    }

    connectTo(t){
        if(!(t instanceof SoundSource)){
            super.connectTo(t);
        }
    }

    update(){
        super.update();
        console.log(this.volume)
        this.audioInput.gain.value = this.volume;
        let rot = new THREE.Euler();
        if (this.marker.isVisible) {
            rot.setFromRotationMatrix(this.marker.pos.getMatrix4());
            let radNorm = this.normaliser_radian(rot.z)
            this.setParameter(this.mapping["rotZ"],radNorm);
            this.view.node.children[0].scale.set(radNorm*3,radNorm*3, radNorm*3)
        }
    }

    setParameter(param,value) {
        switch(param) {
            case "volume" : this.volume = value * 10;
            case "distance" : this.volume = value;console.log("1");
            break;
        }
    }

    normaliser_radian(valeur) {
    let valeur_mod = valeur % (2 * Math.PI)
    return valeur_mod / (2 * Math.PI)
    }
}