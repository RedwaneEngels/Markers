import * as THREE from '../../lib/three/build/three.module.js';

export default class NodePose3D {
    constructor() {
      this.node=new THREE.Group();
      this.angle = 0
    }
  
    update(marker) {
      let matrix = marker.pos.getMatrix4()
      this.updatePose(marker)
      let rot = new THREE.Euler();
      rot.setFromRotationMatrix(matrix);
      this.angle = rot.z;
    }

    updatePose(marker) {
      marker.pos.setFromHomography(this.extractImage(marker.quad))
      marker.posFilter.addPose(marker.pos.copyPose());
      let averagePose = marker.posFilter.averagePose1();
      this.node.matrix.copy(averagePose.getMatrix4());
      this.node.matrixAutoUpdate = false;
      let visible = marker.isVisible;
      this.node.traverse(child => {child.visible=visible;});
      this.node.rotateOnAxis(new THREE.Vector3(1,0,0),Math.PI/10.0)
    }

    updateFrequency(dataArray) {
      for(let i = 0; i < this.node.children.length; i++) {
        this.node.children[i].scale.set(dataArray[i]/50,1,1);
      }
    }

   extractImage(quad){
        let quadSrc = cv.matFromArray(4,1, cv.CV_32FC2, [-1,1,1,1,1,-1,-1,-1]);
        let quadDst = cv.matFromArray(4,1, cv.CV_32FC2,quad.ndc);
        let transform = cv.getPerspectiveTransform(quadSrc,quadDst);

        let res=new THREE.Matrix4();
        let m=transform.data64F; // synonym for the coefficients of transform (type cv.Mat)
        quadSrc.delete();
        quadDst.delete();
        res.fromArray(
        [
            m[0], m[3], 0 , m[6], // first column (caution : THREE is column-major, openCV is row-major)
            m[1], m[4], 0 , m[7],
                0 ,  0  , 1 , 0 , // z is ignored 
            m[2], m[5], 0 , m[8]
        ]);
        transform.delete();
        return res
   }

   normaliser_radian(valeur) {
    return (valeur + Math.PI) / (2 * Math.PI)
    }

   release() {
    console.log(this.node.name + " has been released")
    if(this.node.parent != null){
      this.node.parent.remove(this.node);
    } 
  }
}