import G from "../global.js"
import * as THREE from '../../lib/three/build/three.module.js';
import Tool from "./tool.js";
import Effect from "./effect.js";

export default class Controller extends Tool {

    constructor(v) {
        super(v);
        this.mapping = {"distance":"volume"};
    }

    connectTo(t) {
        if (t instanceof Effect ){
            this.connectedTool = t; 
        } 
    }

    update() {
        super.update();
        if (this.connectedTool.marker.isVisible  && this.connectedTool != null) {
            this.connectedTool.setParameter(this.connectedTool.mapping["distance"],this.calculateDistance());
        }
    }

    calculateDistance() {
        let effectPosition = this.connectedTool.marker.posFilter.averagePose1().position;
        let controllerPosition = this.marker.posFilter.averagePose1().position
        return Math.sqrt(Math.pow((effectPosition.x  -  controllerPosition.x), 2) + Math.pow((effectPosition.y - controllerPosition.y), 2));
    }
}