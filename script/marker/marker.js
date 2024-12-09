import Pose from "../utils/pose.js";
import PoseFilter from "../utils/poseFilter.js";
import Quad from "./quad.js";

export default class Marker {
  constructor(id) {
    this.id=id;            // id of the marker
    this.quad=new Quad();  // last known quad (position of the 4 corners) in the image; Marker is the owner
    this.isVisible = false;
    this.countNoVisible = 0;
    this.maxNoVisible = 60;
    this.pos = new Pose();
    this.posFilter = new PoseFilter();
    this.persistence = false;
  }

  getPose() {
    return this.pos;
  }

  position3D() {
    return this.pos.position;
  }

  distanceTo(marker) {
    return this.pos.position.distanceTo(marker.position3D());
  }
  getPersistence(){
    return this.persistence;
  }
  setPersistence(bool){
    this.persistence = bool;
  }


}


