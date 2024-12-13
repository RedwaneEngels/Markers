import MarkerManager from './marker/markerManager.js';
import * as THREE from '../lib/three/build/three.module.js';
import Image2D from './view/image2D.js'
import ToolManager from './tool/toolManager.js';
import Menu from './menu/menu.js';

import { toolsTypeList } from './tool/toolsTypeList.js';

export default class G {
  // GLOBALS :

  static captureSource; // the object that contains the capture element and source context (see main.js for the initialize)
    
  static markerManager; // the marker manager (all registered marker for application)

  static camera2D;     // camera 2D (orthographic)
  static camera3D;     // camera 3D (Perspective)
  static renderer;     // THREE.js renderer
  static scene2D;      // 2D scene (THREE.js) : example : texture onto 2D quad (without 3D pose)
  static scene3D;      // 3D scene (THREE.js) 
  static nodes = {};
  static audioCtx;
  static result;
  static menuTool; 
  static currentTool;
  static currentButton;
  
  
  // default globals setup
  static initGlobal() {
    // manager
    G.markerManager=new MarkerManager();
    G.toolManager = new ToolManager(this);
    G.menuTool = new Menu(toolsTypeList, "menuTool")
    G.currentButton = null;

    const canvas = document.getElementById("canvas2D");
    G.result =canvas;

    G.renderer=new THREE.WebGLRenderer({canvas:canvas});
    G.renderer.setSize(canvas.width,canvas.height);

    // scene
    G.scene2D=new THREE.Scene();
    G.scene3D=new THREE.Scene();

    // camera
    G.camera2D=new THREE.OrthographicCamera(-1,1,1,-1,-1,1);
    G.camera2D.position.set(0,0,0);
    G.camera3D = new THREE.PerspectiveCamera(90 ,1 ,1 ,1000);
    G.camera3D.position.set(0 ,0 ,0);

    // light (mandatory if we use object with MeshPhongMaterial)
    const light = new THREE.DirectionalLight(0xffffff, 1.0); // lumière blanche maximale
    light.position.set(0, 0, 1); 
    G.scene3D.add(light);

    // audio 
    G.audioCtx = Tone.getContext()

    // create a axes helper
    // const axesHelper = new THREE.AxesHelper(5);
    // G.scene3D.add(axesHelper);

    // create a box and add it to the scene
    // const boxGeometry = new THREE.BoxGeometry();
    // const boxMat = new THREE.MeshBasicMaterial({color : 0x00FF00});
    // const box = new THREE.Mesh(boxGeometry, boxMat);
    // G.scene2D.add(box)



  } 
}
