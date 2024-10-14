import * as THREE from '../../lib/three/build/three.module.js';

export default  class Pose {
  constructor() {
    this.xAxis=new THREE.Vector3();
    this.yAxis=new THREE.Vector3();
    this.zAxis=new THREE.Vector3();
    this.position=new THREE.Vector3();
    this.matrix = new THREE.Matrix4();
  }

  // in m : THREE.Matrix4
  setFromHomography(m) {
    this.xAxis.x=m.elements[0];
    this.xAxis.y=+m.elements[1];
    this.xAxis.z=-m.elements[3];

    this.yAxis.x=m.elements[4];
    this.yAxis.y=+m.elements[5];
    this.yAxis.z=-m.elements[7];

    this.zAxis.crossVectors(this.xAxis,this.yAxis);

    this.position.x=m.elements[12];
    this.position.y=+m.elements[13];
    this.position.z=-m.elements[15];


    let lx=this.xAxis.length();
    let ly=this.yAxis.length();
    this.position.multiplyScalar(2.0/(lx+ly));

    this.xAxis.normalize();
    this.yAxis.normalize();
    this.zAxis.normalize();
}
    getMatrix4(){
    this.matrix.makeBasis(this.xAxis, this.yAxis, this.zAxis); 
    this.matrix.setPosition(this.position); 
    return this.matrix;
    }

    copyPose() {
      let newPose = new Pose();
      newPose.xAxis.x = this.xAxis.x;
      newPose.xAxis.y = this.xAxis.y;
      newPose.xAxis.z = this.xAxis.z;
      newPose.yAxis.x = this.yAxis.x;
      newPose.yAxis.y = this.yAxis.y;
      newPose.yAxis.z = this.yAxis.z;
      newPose.zAxis.crossVectors(newPose.xAxis, newPose.yAxis);
      newPose.position.x = this.position.x;
      newPose.position.y = this.position.y;
      newPose.position.z = this.position.z;

      newPose.xAxis.normalize();
      newPose.yAxis.normalize();
      newPose.zAxis.normalize();
      return newPose;
    }

}