
export default class Tool {

    constructor(v) {
        this.view = v;
        this.marker;
    }

    setMarker(marker) {
        this.marker = marker;
    }

    update() {
        this.view.update(this.marker);
    }
}