import * as THREE from '../../lib/three/build/three.module.js';

export default class NodePose2D {
    constructor() {
      this.node=new THREE.Group();
      this.is3D = false;
    }

    update(marker) {
        this.node.matrix.copy(this.extractImage(marker.quad));
        this.node.matrixAutoUpdate=false;
        let n=this.node.children[0];
        let visible = marker.isVisible;
        this.node.traverse(child => {child.visible=visible;});
        // n.setRotationFromAxisAngle(new THREE.Vector3(0,0,1),Math.PI/4.0);
        n.rotateOnAxis(new THREE.Vector3(0,0,1),Math.PI/50.0)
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
            m[0], m[3], 0 , m[6], // first column (caution : THREE is column-major, openCV is row-major)
            m[1], m[4], 0 , m[7],
                0 ,  0  , 1 ,  0  , // z is ignored 
            m[2], m[5], 0 , m[8]
        ]);
   }
}
