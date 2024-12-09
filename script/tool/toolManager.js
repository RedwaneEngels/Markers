import MarkerManager from "../marker/markerManager.js"

export default class ToolManager {

    constructor(global) {
        this.tools = {};
        this.global = global
    }

    addTool(id, tool) {
        let m = this.global.markerManager.addMarker(id);
        tool.setMarker(m);
        console.log(m);
        this.tools[id] = tool;
    }

    update() {
        let tool;
        for (let id in this.tools) {
            tool = this.tools[id];
            tool.update();
            if (Object.entries(this.tools).length > 1) {
                this.connectWithCloseToolFor(tool);
            }
        }
    }


    connectWithCloseToolFor(tool) {
        let toolDst = {tool : null, dst : null};
        for (let id in this.tools) {
            if (this.tools[id] != tool && this.tools[id].marker.isVisible) {
                if (toolDst.tool == null) {
                    toolDst.tool = this.tools[id];
                    toolDst.dst = tool.calculateDistance(this.tools[id].marker); 
                }
                else {
                    let dst_calculated = tool.calculateDistance(this.tools[id].marker); 
                    if (dst_calculated < toolDst.dst) {
                        toolDst.tool = this.tools[id];
                        toolDst.dst = dst_calculated
                    }
                }
            }
        }
        this.connect(tool, toolDst.tool);
    }

    connect(tool, withTool) {
        if (tool.connectedTool != withTool) {
            tool.connectTo(withTool);
        }
    }
}