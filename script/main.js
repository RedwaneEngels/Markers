import MarkerManager from './marker/markerManager.js';

import CaptureSource from './utils/captureSource.js';

import Recognizer from './marker/recognizer.js';

import G from './global.js';
 
import * as THREE from '../lib/three/build/three.module.js';

import Quad  from './marker/quad.js';
import Tool from './tool/tool.js';
import Image2D from './view/image2D.js';


/**
 * main (loading, launch) 
 * 
 */

const main=()=> {
  // waiting for openCV loading and stream setup
  // then call the function start if ok (start can be considered as the application entry point)
  G.captureSource = new CaptureSource('capture','source','fixedImage'); // id capture, id source, 'fixedImage' | 'webcam' | 'video'
  G.captureSource.initializeCapture().then(start);
  
}

window.addEventListener("DOMContentLoaded",main);

// Application entry point (initialize application then mainLoop)
const start=()=> {
  initialize();
  window.requestAnimationFrame(mainLoop);
}

// initialize all data (global and specific for a given demonstration)
const initialize=()=>{
  G.initGlobal();
  initializeDemo1();
  // texture 
  let texture = new THREE.CanvasTexture(document.getElementById('source'));
  G.scene2D.background = texture;
  G.captureSource.capture2Source();
  G.markerManager.updateFromCanvas(G.captureSource.sourceCtx.canvas);

  G.toolManager.addTool('609', new Tool(new Image2D()));

  // G.markerManager.addMarker(609)
  // const canvas = document.getElementById("canva1");
  // const context = canvas.getContext("2d");
  // context.drawImage(G.captureSource.captureElt,0,0,canvas.width,canvas.height);
  // Recognizer.recognizeMarker(canvas)
  // G.markerManager.updateFromCanvas(canvas);
  // G.markerManager.draw(context)
}

// specific initialization for a demonstration
const initializeDemo1=()=>{

}

const QuadTracing = () => {
  const canvas = document.getElementById("canva1");
  const context = canvas.getContext("2d");
  // canvas.width = G.captureSource.captureElt.width;
  // canvas.height = G.captureSource.captureElt.height;
  context.drawImage(G.captureSource.captureElt,0,0,canvas.width,canvas.height);
  let quads = Array.from(Recognizer.recognizeMarker(canvas).values());
  for (let i = 0; i < quads.length; i++){
    let quad = quads[i];
    if (quad) {
      quad.draw2D(context,"red");
    }
  }
}

// mainLoop (copy the capture to the source image then the source image is analyzed)
const mainLoop=() => {
  G.captureSource.capture2Source();
  G.markerManager.updateFromCanvas(G.captureSource.sourceCtx.canvas);
  // QuadTracing()
  G.renderer.render(G.scene2D,G.camera2D);
  // G.update();
  G.toolManager.update();
  G.scene2D.background.needsUpdate = true;
  window.requestAnimationFrame(mainLoop);
}






