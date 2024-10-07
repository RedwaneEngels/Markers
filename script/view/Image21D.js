import * as THREE from '../../lib/three/build/three.module.js';

export default class Image21D {

    constructor() { // idImg : HTML id
        let planegeometry = new THREE.PlaneGeometry(2,2); // Plan de taille 2 car coordonnées normalisées de -1 à 1
        let planematerial = new THREE. MeshBasicMaterial({color : 0x00FF00, side : THREE.DoubleSide});
        let planenode = new THREE.Mesh(planegeometry, planematerial);
        let nodeParent = new THREE.Group();
        nodeParent.add(planenode);
        this.planenode=nodeParent;
    }

    update(marker) {
        this.planenode.matrix.copy(this.extractImage(marker.quad));
        this.planenode.matrixAutoUpdate=false;
        let n=this.planenode.children[0];
        let visible = marker.isVisible;
        this.planenode.traverse(child => {child.visible=visible;});
        // n.setRotationFromAxisAngle(new THREE.Vector3(0,0,1),Math.PI/4.0);
        let rad = 180;
        n.rotateOnAxis(new THREE.Vector3(0,0,1),rad)
    }

    extractImage(quad){
        let quadSrc = cv.matFromArray(4,1, cv.CV_32FC2, [-1,1,1,1,1,-1,-1,-1]);
        let quadDst = cv.matFromArray(4,1, cv.CV_32FC2,quad.ndc);
        let transform = cv.getPerspectiveTransform(quadSrc,quadDst);

        let res=new THREE.Matrix4();
        let m=transform.data64F; // synonym for the coefficients of transform (type cv.Mat)
        quadSrc.delete();
        quadDst.delete();
        transform.delete();
        return res.fromArray(
        [
            m[0], m[3], 0 , m[6], // first column (caution : THREE is column-major, openCV is row-major)
            m[1], m[4], 0 , m[7],
                0 ,  0  , 1 ,  0  , // z is ignored 
            m[2], m[5], 0 , m[8]
        ]);
   }
}