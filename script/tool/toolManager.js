import MarkerManager from "../marker/markerManager.js"

export default class ToolManager {

    constructor(global) {
        this.tools = {};
        this.global = global
    }

    addTool(id, tool) {
        let m = this.global.markerManager.addMarker(id);
        tool.setMarker(m);
        this.tools[id] = tool;
    }

    update() {
        for (let id in this.tools) {
            this.tools[id].update();
        }
    }
}