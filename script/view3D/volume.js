import G from "../global.js"
import NodePose3D from "./nodePose3D.js"
import * as THREE from '../../lib/three/build/three.module.js';


export default class Volume extends NodePose3D {
    
    constructor() {
        super();
        const geometry= new THREE.SphereGeometry(20,100);
        const geometryCone = new THREE.ConeGeometry(0.5,1,14);
        const material = new THREE. MeshPhongMaterial({color : 0x10f248, side : THREE.DoubleSide});
        this.node.add(new THREE.Mesh(geometry,material));
        // this.node.add(new THREE.Mesh(geometryCone, material));
        G.scene3D.add(this.node);
    }
}