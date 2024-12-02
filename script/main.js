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
import { toolsTypeList } from './tool/toolsTypeList.js';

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

const setUpListener=() => {
  G.result.addEventListener("mousedown",mouseDown);
}

// initialize all data (global and specific for a given demonstration)
const initialize=()=>{
  G.initGlobal();
  setUpListener();
  // texture 
  let texture = new THREE.CanvasTexture(document.getElementById('source'));
  G.scene2D.background = texture;
  G.captureSource.capture2Source();
  G.markerManager.updateFromCanvas(G.captureSource.sourceCtx.canvas);
 //videoDemo();

}

// specific initialization for a demonstration
const initializeDemo1=()=>{
  let dst = new SoundDestination(new ViewCube());
  let source = new SoundSource(new Equalizer());
  G.toolManager.addTool('607', source);
  G.toolManager.addTool('288',dst);
}

const videoDemo=()=>{
  // audio 
  let dst = new SoundDestination(new ViewCube());
  let source = new SoundSource(new Equalizer());
  let effect = new Effect(new Volume());
  let effect2 = new Effect(new Volume());
  // let controller = new Controller(new GLTF("./data/truck_02.gltf"));
  // let dst2 = new SoundDestination(new GLTF("./data/truck_02.gltf"));
  // G.toolManager.addTool('868', dst);
  G.toolManager.addTool('447', effect);
  G.toolManager.addTool('868', effect2);
  G.toolManager.addTool('609', source);
  //G.toolManager.addTool('438',dst);
}

/* DEPRECATED 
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
}*/

const mouseDown=(event) => {
  let mouseX = event.layerX-G.result.offsetLeft;
  let mouseY = event.layerY-G.result.offsetTop;
  const x = ((2 * mouseX) / G.result.width )- 1;
  const y = 1 - ((2 * mouseY) / G.result.height);
  switch(event.button) {
    case 0: // left button

      let id = findIdOnClick(x,y);
      
      addTool(id);
      console.log(G.scene3D);
      break;
    default:break;
  }
}

const findIdOnClick=(x,y) => {
  const ids = G.markerManager.all;
  console.log(ids); 
  for(let id in ids){
    if (ids[id].isVisible){
      const minMax = ids[id].quad.minMax();
      if(x >= minMax[0] && x <= minMax[1] && y >= minMax[2] && y <= minMax[3]){
        return id; 
      }
    }

  }
}

const addTool=(id) =>{
  const idsTools =  G.toolManager.tools;
  if(Object.keys(idsTools).includes(id)){
    const marker = G.markerManager.all[id];
    let ind = toolsTypeList.indexOf(idsTools[id].constructor);
    G.toolManager.tools[id].view.release();
    G.toolManager.tools[id].disconnect();
    let newTool;
    if (ind == toolsTypeList.length-1){
      
      newTool = new toolsTypeList[0]( new ViewCube());
            newTool.setMarker(marker); 
    }
    else { newTool = new toolsTypeList[ind+1]( new ViewCube());
            newTool.setMarker(marker);          
    }
    G.toolManager.tools[id] = newTool;
    
  }
  else {G.toolManager.addTool(id,new toolsTypeList[0](new ViewCube()));}
  console.log(G.toolManager.tools)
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






