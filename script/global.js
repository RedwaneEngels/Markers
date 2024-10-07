import MarkerManager from './marker/markerManager.js';
import * as THREE from '../lib/three/build/three.module.js';
import Image2D from './view/image2D.js'
import ToolManager from './tool/toolManager.js';

export default class G {
  // GLOBALS :

  static captureSource; // the object that contains the capture element and source context (see main.js for the initialize)
    
  static markerManager; // the marker manager (all registered marker for application)

  static camera2D;     // camera 2D (orthographic)
  static renderer;     // THREE.js renderer
  static scene2D;      // 2D scene (THREE.js) : example : texture onto 2D quad (without 3D pose)

  static planenodes = {};
  
  
  // default globals setup
  static initGlobal() {
    // manager
    G.markerManager=new MarkerManager();
    G.toolManager = new ToolManager(this);
    console.log(G.markerManager);
    console.log(G.toolManager);

    const canvas = document.getElementById("canvas2D");

    G.renderer=new THREE.WebGLRenderer({canvas:canvas});
    G.renderer.setSize(canvas.width,canvas.height);

    // scene
    G.scene2D=new THREE.Scene();

    // camera
    G.camera2D=new THREE.OrthographicCamera(-1,1,1,-1,-1,1);
    G.camera2D.position.set(0,0,0);
    // G.camera2D = new THREE.PerspectiveCamera(90 ,1 ,1 ,1000);
    // G.camera2D.position.set(0 ,0 ,5);

    // light (mandatory if we use object with MeshPhongMaterial)
    const light = new THREE.PointLight(0xffffff, 1, 100);
    light.position.set(0, 0, 10);
    G.scene2D.add(light);

    // create a axes helper
    // const axesHelper = new THREE.AxesHelper();
    // G.scene2D.add(axesHelper);

    // create a box and add it to the scene
    // const boxGeometry = new THREE.BoxGeometry();
    // const boxMat = new THREE.MeshBasicMaterial({color : 0x00FF00});
    // const box = new THREE.Mesh(boxGeometry, boxMat);
    // G.scene2D.add(box)



  }

  static update() {
    for (const marker of Object.values(G.markerManager.all)) {
      if (marker.isVisible) {
        if (!G.planenodes[marker.id]) { 
          const image2D = new Image2D();
          image2D.update(marker); 
          G.planenodes[marker.id] = image2D;
          G.scene2D.add(G.planenodes[marker.id].planenode); 
        } else {
          const existingImage2D = G.planenodes[marker.id]; 
          existingImage2D.update(marker); 
        }
      } else {
        if (G.planenodes[marker.id]) {
          G.scene2D.remove(G.planenodes[marker.id].planenode);
          delete G.planenodes[marker.id]; 
        }
      }
    }
  }

  static update2() {
    for (const marker in G.markerManager.all) {
      if (G.markerManager.all[marker].isVisible) {
        if (!G.toolManager[marker]) { 
          G.scene2D.add(G.toolManager[marker].view.planenode); 
        } else {
          const existingImage2D = G.planenodes[marker.id]; 
          existingImage2D.update(marker); 
        }
      } else {
        if (G.planenodes[marker.id]) {
          G.scene2D.remove(G.planenodes[marker.id].planenode);
          delete G.planenodes[marker.id]; 
        }
      }
    }
  }
  
  
}
