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
        this.last_rot = 0;
        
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

        // let rot = new THREE.Euler();
        if (this.marker.isVisible) {
            // rot.setFromRotationMatrix(matrix);
            // let valueRotation = this.normaliser_radian(rot.z - this.view.valueRotation)
            // console.log(valueRotation);
            // this.setParameter(this.mapping["rotZ"],valueRotation);
            let valueRotation;
            if (this.last_rot != 0) {
                valueRotation = (this.view.angle - this.last_rot)
            } else {
                valueRotation = 0;
            }
            this.setParameter(this.mapping['rotZ'], valueRotation, this.view);
            this.last_rot = this.view.angle;
        }
       
    }

    setParameter(param,value, view) {
        value = this.normaliser_radian(value)
        switch(param) {
            case "volumeRot" : 
                this.volume = value; 
                view.node.children[0].scale.set(value,value,value);
                console.log("here")
                break;
            case "volumeDist":
                this.volume = value;  
                view.node.children[0].scale.set(value,value,value)  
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