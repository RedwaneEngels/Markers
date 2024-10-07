import * as THREE from '../../lib/three/build/three.module.js';
import NodePose3D from './nodePose3D.js'

export default class ViewCube extends NodePose3D {

    constructor() { // idImg : HTML id
        super();
        let geometry= new THREE.BoxGeometry(5 ,5, 5);
        let material = new THREE. MeshPhongMaterial({color : 0x7f00ff, side : THREE.DoubleSide});
        let cube =  new THREE.Mesh(geometry, material);
        this.node.add(cube); // enfant du noeud de la pose 3D
        cube.position.copy(new THREE.Vector3(0,0,-2)); // temporaire : pour qu'il soit visible devant la caméra (à supprimer après l'intégration de l'estimation de la pose)
    }

    update() {
        let n=this.node.children[0];
        let rad = 180;
        n.rotateOnAxis(new THREE.Vector3(1,0,0),rad)
    }
}