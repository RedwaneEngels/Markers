import * as THREE from '../../lib/three/build/three.module.js';
import Pose from './pose.js';

export default class PoseFilter {
    
    constructor() {
        this.posTable = []; // a table of Pose
    }

    
    averagePose1(){
       let poses = this.posTable.map(function(pose){return pose});
       let averagePose = new Pose()
       let x = [0,0,0]
       let y = [0,0,0]
       let pos = [0,0,0]
       for (let t of poses){
        x[0] = x[0] + t.xAxis.x;
        x[1] = x[1] + t.xAxis.y;
        x[2] = x[2] + t.xAxis.z;
        y[0] = y[0] + t.yAxis.x;
        y[1] = y[1] + t.yAxis.y;
        y[2] = y[2] + t.yAxis.z;
        pos[0] = pos[0] + t.position.x;
        pos[1] = pos[1] + t.position.y;
        pos[2] = pos[2] + t.position.z;
       }
       averagePose.xAxis.x = x[0]/poses.length;
       averagePose.xAxis.y = x[1]/poses.length;
       averagePose.xAxis.z = x[2]/poses.length;
       // yAxis
       averagePose.yAxis.x = y[0]/poses.length;
       averagePose.yAxis.y = y[1]/poses.length;
       averagePose.yAxis.z = y[2]/poses.length;
       // zAxis 
       averagePose.zAxis.crossVectors(averagePose.xAxis, averagePose.yAxis);
       // Position 
       averagePose.position.x = pos[0]/poses.length;
       averagePose.position.y = pos[1]/poses.length;
       averagePose.position.z = pos[2]/poses.length;

   
       averagePose.xAxis.normalize();
       averagePose.yAxis.normalize();
       averagePose.zAxis.normalize();
       return averagePose;

    }

    addPose(pose) {
        if (this.posTable.length == 25) {
            this.posTable.shift();
        }
        this.posTable.push(pose);
    }
    
}