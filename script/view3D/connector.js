import * as THREE from '../../lib/three/build/three.module.js';
import G from '../global.js';
import NodePose3D from './nodePose3D.js';

export default class Connector extends NodePose3D {


    constructor() {
        super();
        let geometryCube= new THREE.BoxGeometry(1,1,1);
        let geometryCone = new THREE.ConeGeometry(0.5,1,14);
        let material = new THREE. MeshPhongMaterial({color : 0x00f722f, side : THREE.DoubleSide});
        let material2 = new THREE. MeshPhongMaterial({color : 0x870022f, side : THREE.DoubleSide});
        this.cube =  new THREE.Mesh(geometryCube, material);
        this.cone = new THREE.Mesh(geometryCone, material2);
        this.node.add(this.cube);
        this.node.add(this.cone);
        this.node.name = "Connector"
        G.scene3D.add(this.node);
    }

    update(marker1,marker2) {
        if (!(marker1.isVisible && marker2.isVisible)) {
            G.scene3D.remove(this.node);
        }
        else {
            G.scene3D.add(this.node)
            marker1.posFilter.addPose(marker1.pos.copyPose());
            marker2.posFilter.addPose(marker2.pos.copyPose());
            let averagePose1 = marker1.posFilter.averagePose1();
            let averagePose2 = marker2.posFilter.averagePose1();
            let position1=averagePose1.position;
            let position2=averagePose2.position;
            // place origin frame at center of [position1,position2]
            this.node.position.copy(new THREE.Vector3((position1.x+position2.x)/2.0,(position1.y+position2.y)/2.0,(position1.z+position2.z)/2.0));
            // orient the z-axis toward position2
            this.node.lookAt(position2);
            this.cone.lookAt(position2);
            // extends the cube on z-axis (length of the cube will be the distance [position1,position2])
            this.cube.scale.set(0.2,0.2,marker1.distanceTo(marker2));
            this.cone.setRotationFromAxisAngle(new THREE.Vector3(1,0,0),Math.PI/2.0);
        }
  }

}