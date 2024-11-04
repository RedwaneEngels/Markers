import G from "../global.js"
import NodePose3D from "./nodePose3D.js"
import * as THREE from '../../lib/three/build/three.module.js';


export default class Sphere extends NodePose3D {
    
    constructor() {
        super();
        const geometry= new THREE.SphereGeometry(1,100);
        const material = new THREE. MeshPhongMaterial({color : 0x10f248, side : THREE.DoubleSide});
        this.node.add(new THREE.Mesh(geometry,material));
        G.scene3D.add(this.node);
    }
}