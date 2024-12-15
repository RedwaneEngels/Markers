import G from "../global.js"
import * as THREE from '../../lib/three/build/three.module.js';
import Tool from "./tool.js";
import Effect from "./effect.js";
import Sphere from "../view3D/sphere.js";

export default class Controller extends Tool {

    constructor() {
        super(new Sphere());
    }

    connectTo(t) {
        if (t instanceof Effect ){
            this.connectedTool = t; 
        } 
    }

    update() {
        super.update();
        if (this.connectedTool != null && this.connectedTool.marker.isVisible) {
            let dst = this.calculateDistance(this.connectedTool.marker); 
            if (dst != NaN) {
                this.connectedTool.setParameter(this.connectedTool.mapping["distance"],dst, this.view);
            }
        }
    }

    verifyConnection(t){
         return t instanceof Effect
     }
}