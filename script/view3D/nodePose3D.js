import * as THREE from '../../lib/three/build/three.module.js';

export default class NodePose3D {
    constructor() {
      this.node=new THREE.Group();
    }
  
    update(marker) {
    // sera à compléter lorque l'estimation de la pose sera disponible
    }

    extractImage(quad){
        let quadSrc = cv.matFromArray(4,1, cv.CV_32FC2, [-1,1,1,1,1,-1,-1,-1]);
        let quadDst = cv.matFromArray(4,1, cv.CV_32FC2,quad.ndc);
        let transform = cv.getPerspectiveTransform(quadSrc,quadDst);

        let res=new THREE.Matrix4();
        let m=transform.data64F; // synonym for the coefficients of transform (type cv.Mat)
        quadSrc.delete();
        quadDst.delete();
        transform.delete();
        return res.fromArray(
        [
            m[0], m[4], m[8], m[12], // first column (caution : THREE is column-major, openCV is row-major)
            m[1], m[5], m[9], m[13],
            m[2], m[6], m[10],m[14], // z is ignored 
            m[3], m[7], m[11],m[15]
        ]);
   }
  }