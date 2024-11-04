export default class Tool {

    constructor(v) {
        this.view = v;
        this.marker;
        this.audioInput = null;
        this.audioOutput = null;
        this.connectedTool = null;
    }

    setMarker(marker) {
        this.marker = marker;
    }

    update() {
        this.view.update(this.marker);
    }

    connectTo(t) {
        this.connectedTool = t;                 // mémorise à qui on est connecté
        this.audioOutput.connect(t.audioInput); // connecte les 2 noeuds audio de la librairie WebAudio
    }
}