import MarkerManager from './marker/markerManager.js';

import CaptureSource from './utils/captureSource.js';

import Recognizer from './marker/recognizer.js';

import G from './global.js';
 
import * as THREE from '../lib/three/build/three.module.js';

import Quad  from './marker/quad.js';
import Tool from './tool/tool.js';
import Image2D from './view/image2D.js';
import Image21D from './view/Image21D.js';
import ViewCube from './view3D/viewCube.js';
import GLTF from './view3D/GLTF.js';
import SoundDestination from './tool/soundDestination.js';
import SoundSource from './tool/soundSource.js';
import Connector from './view3D/connector.js';
import Equalizer from './view3D/equalizer.js';
import Effect from './tool/effect.js';
import Sphere from './view3D/sphere.js';
import Volume from './view3D/volume.js';
import Controller from './tool/controller.js';

/**
 * main (loading, launch) 
 * 
 */

const main=()=> {
  // waiting for openCV loading and stream setup
  // then call the function start if ok (start can be considered as the application entry point)
  G.captureSource = new CaptureSource('capture','source','video'); // id capture, id source, 'fixedImage' | 'webcam' | 'video'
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

  // G.toolManager.addTool('607', new Tool(new Image21D()));
  // G.toolManager.addTool('447', new Tool(new GLTF("./data/truck_02.gltf")));

  // audio 
  let dst = new SoundDestination(new ViewCube());
  let source = new SoundSource(new Equalizer());
  let effect = new Effect(new Volume());
  let controller = new Controller(new GLTF("./data/truck_02.gltf"));
  G.toolManager.addTool('868', dst);
  G.toolManager.addTool('607', source);
  G.toolManager.addTool('689', effect);
  G.toolManager.addTool('447', controller);

  // equalizer 
  // G.toolManager.addTool('288', new Tool(new Equalizer()));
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

  G.toolManager.update();

  G.scene2D.background.needsUpdate = true;

  G.renderer.autoClear = true; 
  G.renderer.render(G.scene2D, G.camera2D);

  G.renderer.autoClear = false;
  G.renderer.render(G.scene3D, G.camera3D);

  window.requestAnimationFrame(mainLoop);
}






