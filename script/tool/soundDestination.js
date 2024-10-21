import G from "../global.js"
import Tool from "./tool.js";


export default class SoundDestination extends Tool {

    constructor(v) {
        super(v);
        this.audioInput = G.audioCtx.destination;
    }

    connectTo(t) {
    }
}