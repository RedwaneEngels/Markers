import Marker from './marker.js';
import Recognizer from './recognizer.js';

// all registered markers
export default class MarkerManager {
  constructor() {
    this.all = {}; // all registered markers {id1 : Marker1, id2 : Marker2, ...}. this.all[id] gives the marker 
  }

  // add the marker id (create a new marker in this.all)
  addMarker(id) {
    let m = new Marker(id);
    this.all[id] = m;
    return m;
  }

  // update all registered markers (in this.all) from the image contained in the given canvas 
  // in : canvas = the HTML Canvas that contains the image to process
  updateFromCanvas(sourceCanvas) {
    // recognition
    let markerQuad = Recognizer.recognizeMarker(sourceCanvas); // get all recognized id markers in the image with their corresponding quad {id1 : quad1, id2 : quad2, ...}
    this.updateFromRecognized(markerQuad);             // update all registered markers from the recognized markers
  }

  // update all markers from a list of recognized quads
  // in : allRecognized = all quads {id1 : quad1, id2 : quad2, ...} 
  updateFromRecognized(allRecognized) {
    let k = Array.from(allRecognized.keys());
    for (let i = 0; i < k.length; i++) {
      if (this.all[k[i]]) {
        this.all[k[i]].quad = allRecognized.get(k[i]);
      }
    }
  }

  draw(ctx) {
    for (const id in this.all) {
      this.all[id].quad.draw2D(ctx, 'red');
    }
  }

}
