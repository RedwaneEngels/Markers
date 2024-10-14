import * as THREE from '../../lib/three/build/three.module.js';
import Pose from './pose.js';

export default class PoseFilter {
    
    constructor() {
        this.posTable = []; // a table of Pose
    }

    calculateAveragePose() {
        let averagePose = new Pose()
        // xAxis 
        averagePose.xAxis.x = this.average(this.posTable.map(function(pose){return pose.xAxis.x}));
        averagePose.xAxis.y = this.average(this.posTable.map(function(pose){return pose.xAxis.y}));
        averagePose.xAxis.z = this.average(this.posTable.map(function(pose){return pose.xAxis.z}));
        // yAxis
        averagePose.yAxis.x = this.average(this.posTable.map(function(pose){return pose.yAxis.x}));
        averagePose.yAxis.y = this.average(this.posTable.map(function(pose){return pose.yAxis.y}));
        averagePose.yAxis.z = this.average(this.posTable.map(function(pose){return pose.yAxis.z}));
        // zAxis 
        averagePose.zAxis.crossVectors(averagePose.xAxis, averagePose.yAxis);
        // Position 
        averagePose.position.x = this.average(this.posTable.map(function(pose){return pose.position.x}));
        averagePose.position.y = this.average(this.posTable.map(function(pose){return pose.position.y}));
        averagePose.position.z = this.average(this.posTable.map(function(pose){return pose.position.z}));

        let lx=averagePose.xAxis.length();
        let ly=averagePose.yAxis.length();
        averagePose.position.multiplyScalar(2.0/(lx+ly));
    
        averagePose.xAxis.normalize();
        averagePose.yAxis.normalize();
        averagePose.zAxis.normalize();
        return averagePose;
        
    }

    average(list) {
        let sum = 0;
        for (let v in list) {
            sum += v;
        }
        return sum/list.length;
    }

    addPose(pose) {
        if (this.posTable.length == 10) {
            this.posTable.shift();
        }
        this.posTable.push(pose);
    }
    
}