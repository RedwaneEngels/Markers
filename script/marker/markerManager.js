import { PredefMarker } from '../utils/predef.js';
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
    //console.log(id in PredefMarker);
    console.log(PredefMarker.includes(id))
    if(PredefMarker.includes(id)){
      m.setPersistence(true);
    }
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
    for (let id in this.all) {
      if(this.all[id].getPersistence()){
        console.log(id);
      this.all[id].countNoVisible++;
      if (this.all[id].countNoVisible>this.all[id].maxNoVisible){
        this.all[id].isVisible = false;
        this.all[id].countNoVisible = 0;
      }
    }
    else{this.all[id].isVisible = false;
      this.all[id].countNoVisible = 0;
    }
    
    }
    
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
        this.all[id].quad.draw2D(ctx, 'red', true);

        ctx.fillStyle = 'green'
        let x = (this.all[id].quad.t[0] + this.all[id].quad.t[2] + this.all[id].quad.t[4] + this.all[id].quad.t[6])/4
        let y = (this.all[id].quad.t[1] + this.all[id].quad.t[3] + this.all[id].quad.t[5] + this.all[id].quad.t[7])/4
        ctx.font = "30px serif";
        ctx.fillText(id, x, y);

      }
    }
  }

}
