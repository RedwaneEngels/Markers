import MarkerManager from "../marker/markerManager.js"

export default class ToolManager {

    constructor(global) {
        this.tools = [];
        this.global = global
    }

    addTool(id, tool) {
        let m = this.global.markerManager.addMarker(id);
        tool.setMarker(m);
        this.tools.push(tool);
    }

    update() {
        for (let i of this.tools) {
            i.update();
            this.global.scene2D.add(i.view.planenode)
        }
    }
}