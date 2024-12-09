import Tool from "./tool.js";
import G from "../global.js"
import * as THREE from '../../lib/three/build/three.module.js';
import SoundDestination from "./soundDestination.js";
import Volume from "../view3D/volume.js";

export default class Effect extends Tool {

    constructor() {
        super(new Volume());
        this.audioInput = G.audioCtx.createGain();
        this.volume = 0;
        this.audioOutput = this.audioInput;
        this.mapping = {"rotZ":"volumeRot","distance":"volumeDist"};
    }

    connectTo(t){
        if(((t instanceof Effect) || (t instanceof SoundDestination) )&& (t.connectedTool != this)){
            super.connectTo(t);
        }
    }

    update(){
        super.update();
        this.audioInput.gain.value = this.volume;
        let rot = new THREE.Euler();
        if (this.marker.isVisible) {
            rot.setFromRotationMatrix(this.marker.pos.getMatrix4());
            let radNorm = this.normaliser_radian(rot.z)
            this.setParameter(this.mapping["rotZ"],radNorm);
        }
       
    }

    setParameter(param,value) {
        switch(param) {
            case "volumeRot" : this.volume += value ; this.view.node.children[0].scale.set(value*3,value*3,value*3);
            case "volumeDist": if(this.value != NaN){this.volume = value; this.view.node.children[0].scale.set(this.volume/10,this.volume/10,this.volume/10) }
            break;
        }
    }

    normaliser_radian(valeur) {
    let valeur_mod = valeur % (2 * Math.PI)
    return valeur_mod / (2 * Math.PI)
    }

    verifyConnection(t){
        return t instanceof(Effect) || t instanceof(SoundDestination)
     }
}