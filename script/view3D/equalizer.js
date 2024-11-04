import * as THREE from '../../lib/three/build/three.module.js';
import NodePose3D from './nodePose3D.js'
import G from '../global.js'

export default class Equalizer extends NodePose3D{

    constructor() {
        super()
        this.createCube(8);
        G.scene3D.add(this.node);
        // this.node.children[0].scale.set(10,1,1)
    }

    createCube(nb) {
        const geometry= new THREE.BoxGeometry(0.25,0.25,1);
        const material = new THREE. MeshPhongMaterial({color : 0xff6664, side : THREE.DoubleSide});
        for (let i = 0; i < nb; i++) {
            let cube = new THREE.Mesh(geometry, material);
            cube.position.copy(new THREE.Vector3(0, 1 -i/3, 0));
            this.node.add(cube);
        }
    }

}