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
    for (let id in this.all) {
      this.all[id].isVisible = false;
    }
    this.updateFromRecognized(markerQuad);             // update all registered markers from the recognized markers
  }

  // update all markers from a list of recognized quads
  // in : allRecognized = all quads {id1 : quad1, id2 : quad2, ...} 
  updateFromRecognized(allRecognized) {
    const canvas = document.getElementById("canva1");
    const context = canvas.getContext("2d");
    const src = document.getElementById('source');
    context.drawImage(src,0,0);
    for (let id in allRecognized) {
      if (!(id in this.all)) {
        this.addMarker(id);
      }
      this.all[id].quad = allRecognized[id];
      this.all[id].isVisible = true
    }
    this.draw(context);
  }

  draw(ctx) {
    for (const id in this.all) {
      if (this.all[id].isVisible){
        this.all[id].quad.draw2D(ctx, 'red');
      }
    }
  }

}
