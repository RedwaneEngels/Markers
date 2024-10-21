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

let c = new Connector();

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
  G.scene3D.background = texture;
  G.captureSource.capture2Source();
  G.markerManager.updateFromCanvas(G.captureSource.sourceCtx.canvas);

  G.toolManager.addTool('607', new Tool(new Image21D()));
  // G.toolManager.addTool('447', new Tool(new GLTF("./data/truck_02.gltf")));

  // audio 
  let dst = new SoundDestination(new ViewCube());
  let source = new SoundSource(new ViewCube())
  G.toolManager.addTool('447', dst);
  G.toolManager.addTool('607', source);
  source.connectTo(dst);
  G.scene3D.add(c.node);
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

  G.renderer.render(G.scene2D,G.camera2D);

  G.renderer3D.autoClear=true;
  G.renderer3D.render(G.scene2D,G.camera2D);
  G.renderer3D.autoClear=false;
  G.renderer3D.render(G.scene3D,G.camera3D);
  
  G.update2();
  G.toolManager.update();
  G.scene2D.background.needsUpdate = true;
  G.scene3D.background.needsUpdate = true;
  c.update(G.markerManager.all[447], G.markerManager.all[607])
  window.requestAnimationFrame(mainLoop);
}






