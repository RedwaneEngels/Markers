import Connector from "../view3D/connector.js";
import G from "../global.js"

export default class Tool {

    constructor(v) {
        this.view = v;
        this.marker;
        this.connector = new Connector(); 
        this.audioInput = null;
        this.audioOutput = null;
        this.connectedTool = null;
    }

    setMarker(marker) {
        this.marker = marker;
    }

    update() {
        this.view.update(this.marker);
        this.updateConnexion();
    }

    updateConnexion() {
        if (this.connectedTool != null) {
            this.connector.update(this.marker, this.connectedTool.marker);
            if (!this.connectedTool.marker.isVisible || !(this.verifyConnection(this.connectedTool))  || !Object.values(G.toolManager.tools).includes(this.connectedTool) ) {
                console.log("Hello")
                this.disconnect();
            }
        }
    }

    connectTo(t) {
        this.connectedTool = t;                 // mémorise à qui on est connecté
        Tone.connect(this.audioOutput,t.audioInput); // connecte les 2 noeuds audio de la librairie WebAudio
    }

    disconnect() {
        this.connector.release();
        G.scene3D.remove(this.connector.node);
        if (this.audioOutput!= null && this.connectedTool != null) {
            Tone.disconnect(this.audioOutput,this.connectedTool.audioInput)
        }   
        this.connectedTool = null;
    }

    calculateDistance(marker) {
        let marker2Pos = marker.posFilter.averagePose1().position;
        let marker1Pos = this.marker.posFilter.averagePose1().position; // position du marker de cette Tool 
        return Math.sqrt(Math.pow((marker2Pos.x  -  marker1Pos.x), 2) + Math.pow((marker2Pos.y - marker1Pos.y), 2));
    }
    verifyConnection(){
        console.log("ff")
    }



}