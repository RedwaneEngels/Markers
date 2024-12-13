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

    initValueRotation(matrix) {
        if (this.view.valueRotation == 0) {
            let rot = new THREE.Euler();
            rot.setFromRotationMatrix(matrix);
            this.view.valueRotation = rot.z;
        }
    }

    connectTo(t){
        if(((t instanceof Effect) || (t instanceof SoundDestination) )&& (t.connectedTool != this)){
            super.connectTo(t);
        }
    }

    update(){
        super.update();
        let matrix = this.marker.pos.getMatrix4()
        this.initValueRotation(matrix)

        if (Number.isFinite(this.volume)) {
            this.audioInput.gain.value = this.volume;
        } 

        let rot = new THREE.Euler();
        if (this.marker.isVisible) {
            rot.setFromRotationMatrix(matrix);
            let valueRotation = this.normaliser_radian(rot.z - this.view.valueRotation)
            // console.log(valueRotation);
            this.setParameter(this.mapping["rotZ"],valueRotation);
        }
       
    }

    setParameter(param,value) {
        switch(param) {
            case "volumeRot" : 
                this.volume += value; 
                this.view.node.children[0].scale.set(value,value,value);
                break;
            case "volumeDist": 
            if(this.value != NaN){
                this.volume += value;  
                this.view.node.children[0].scale.set(this.volume,this.volume,this.volume) 
            }
            break;
        }
    }

    normaliser_radian(valeur) {
    return (valeur + Math.PI) / (2 * Math.PI)
    }

    verifyConnection(t){
        return t instanceof(Effect) || t instanceof(SoundDestination)
     }
}