import G from "../global.js"
import ViewCube from "../view3D/viewCube.js";
import Tool from "./tool.js";


export default class SoundDestination extends Tool {

    constructor() {
        super(new ViewCube());
        this.audioInput = G.audioCtx.destination;
    }

    connectTo(t) {
    }
}