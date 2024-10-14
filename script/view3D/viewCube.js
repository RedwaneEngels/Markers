import * as THREE from '../../lib/three/build/three.module.js';
import NodePose3D from './nodePose3D.js'

export default class ViewCube extends NodePose3D {

    constructor() { // idImg : HTML id
        super();
        let geometry= new THREE.BoxGeometry(5 ,5, 5);
        let material = new THREE. MeshPhongMaterial({color : 0x7f00ff, side : THREE.DoubleSide});
        let cube =  new THREE.Mesh(geometry, material);
        this.node.add(cube); // enfant du noeud de la pose 3D
    }

}