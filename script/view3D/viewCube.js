import * as THREE from '../../lib/three/build/three.module.js';
import NodePose3D from './nodePose3D.js'
import G from '../global.js'

export default class ViewCube extends NodePose3D {

    constructor() { // idImg : HTML id
        super();
        let geometry= new THREE.BoxGeometry(1,1,1);
        let material = new THREE. MeshPhongMaterial({color : 0x7f00ff, side : THREE.DoubleSide});
        let cube =  new THREE.Mesh(geometry, material);
        // cube.position.copy(new THREE.Vector3(0,0, 1))
        this.node.add(cube); // enfant du noeud de la pose 3D
        G.scene3D.add(this.node)
    }

}