import * as THREE from '../../lib/three/build/three.module.js';
import G from '../global.js'

export default class Image2D {

    constructor() { // idImg : HTML id
        let planegeometry = new THREE.PlaneGeometry(1 ,1);
        let planematerial = new THREE. MeshBasicMaterial({color : 0x00FF00, side : THREE.DoubleSide});
        this.planenode = new THREE.Mesh(planegeometry, planematerial);
        G.scene2D.add(this.planenode)
    }

    update(marker) {
        this.planenode.geometry.vertices[0].x = marker.quad.ndc[0];
        this.planenode.geometry.vertices[0].y = marker.quad.ndc[1];
        this.planenode.geometry.vertices[1].x = marker.quad.ndc[2];
        this.planenode.geometry.vertices[1].y = marker.quad.ndc[3];
        this.planenode.geometry.vertices[3].x = marker.quad.ndc[4]; 
        this.planenode.geometry.vertices[3].y = marker.quad.ndc[5];
        this.planenode.geometry.vertices[2].x = marker.quad.ndc[6];
        this.planenode.geometry.vertices[2].y = marker.quad.ndc[7];
        this.planenode.geometry.verticesNeedUpdate = true; 
    }
}