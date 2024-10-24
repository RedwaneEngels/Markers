import * as THREE from '../../lib/three/build/three.module.js';
import NodePose2D from './nodePose2D.js';
import G from '../global.js'

export default class Image21D extends NodePose2D{

    constructor() { // idImg : HTML id
        super();
        let planegeometry = new THREE.PlaneGeometry(2,2); // Plan de taille 2 car coordonnées normalisées de -1 à 1
        let planematerial = new THREE. MeshBasicMaterial({color : 0x00FF00, side : THREE.DoubleSide});
        let node = new THREE.Mesh(planegeometry, planematerial);
        let nodeParent = new THREE.Group();
        nodeParent.add(node);
        this.node=nodeParent;
        G.scene2D.add(this.node)
    }
    

}