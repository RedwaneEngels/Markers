
export default class Quad { // 2D quad
  constructor() {
    this.t=[0,0,1,0,1,1,0,1]; // [x0,y0,x1,y1,x2,y2,x3,y3] = the 4 corners of the quad
  }
  
  set(q) { // copy the quad q to this
    q.forEach((value,index)=>this.t[index]=value); // DO NOT USE map : do not create a new array; Quad is the owner of t
  }
}
