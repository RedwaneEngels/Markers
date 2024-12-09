import Effect from "../effect";


export default class bandpassFilter extends Effect {

    constructor(v) {
        super(v);
        this.audioInput = new Tone.Filter(0,"bandpass");
    }
}