import MarkerManager from './marker/markerManager.js';


export default class G {
  // GLOBALS :

  static captureSource; // the object that contains the capture element and source context (see main.js for the initialize)
    
  static markerManager; // the marker manager (all registered marker for application)
  
  
  // default globals setup
  static initGlobal() {
    G.markerManager=new MarkerManager();
  }
}
