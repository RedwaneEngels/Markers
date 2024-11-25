
export default class Quad { // 2D quad
  constructor() {
    this.t= []; // [x0,y0,x1,y1,x2,y2,x3,y3] = the 4 corners of the quad (8 coordinates pixels)
    this.ndc = []; // Normalized Device Coordinate
  }
  
  set(q) { // copy the quad q to this
    q.forEach((value,index)=>this.t[index]=value); // DO NOT USE map : do not create a new array; Quad is the owner of t
  }

  // [x0,y0,x1,y1,x2,y2,x3,y3] 8 coordinates pixels
  // in : s {width:... ,height:...} : image width and height 
  // return an array of 8 values : coordinates of the square in normalized device coordinate 
  setFromWindowCoord(s, t) {
    this.t = Array.prototype.slice.call(t)
    let res = [];
    for (let i = 0; i < this.t.length; i ++) {
      let x = ((2 * this.t[i]) / s.width )- 1;
      i++;
      let y = 1 - ((2 * this.t[i]) / s.height) ;
      res.push(x, y);
    }
    this.ndc = res;
    return res;
  }

  // in : s {width:... ,height:...} : image width and height 
  // return array of 8 values : coordinates of the square in window coordinates (from normalized coordinates)
  toWindowCoord(s) {
    let res = []
    for (let i = 0; i < this.ndc.length; i ++) {
      let xp = ((this.ndc[i] + 1) * s.width) / 2;
      i++;
      let yp = ((1 - this.ndc[i]) * s.height) / 2;
      res.push(xp, yp);
    }
    return res;
 }

   // in : ctx : 2d context of a canvas
  // in : color of the quad ('red' for example)
  draw2D(ctx,color, fill=false) {
    // the coordinates in this.t are in normalized coordinates => convert them with this.toWindowCoord for drawing 
    // ctx.canvas.width and ctx.canvas.height give the dimension of the canvas
    ctx.beginPath();
    ctx.moveTo(this.t[0], this.t[1]);
    for (let i = 2; i < this.t.length; i += 2) {
      ctx.lineTo(this.t[i], this.t[i + 1]);
    }
    ctx.lineTo(this.t[0], this.t[1]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = color;
    ctx.stroke();
    if (fill) {
      ctx.fillStyle = color;
      ctx.fill();
    }

    // yellow square
    ctx.beginPath();
    ctx.fillStyle = 'yellow'
    ctx.strokeStyle = 'yellow';
    ctx.rect(this.t[0], this.t[1], 6, 6);
    ctx.fill();
  }

  isCorrectOrderVertice(coordinatesWindow) {
    let d1 = [coordinatesWindow[2] - coordinatesWindow[0], coordinatesWindow[3] - coordinatesWindow[1]];
    let d2 = [coordinatesWindow[4] - coordinatesWindow[2], coordinatesWindow[5] - coordinatesWindow[3]];
    return d1[0] * d2[1] - d1[1] * d2[0] > 0;
  }

  changeOrderVertice() {
    let temp = [this.t[2], this.t[3]];
    this.t[2] = this.t[6];
    this.t[3] = this.t[7];
    this.t[6] = temp[0];
    this.t[7] = temp[1];
    return this.t
  }

  rotateQuad(rotation) {
    for (let i = 0; i < rotation ; i++) {
      this.t.unshift(this.t.pop());
      this.t.unshift(this.t.pop());
    }
  }
  minMax(){
    let x = [this.ndc[0],this.ndc[2],this.ndc[4],this.ndc[6]];
    let y = [this.ndc[1],this.ndc[3],this.ndc[5],this.ndc[7]];
    return   [Math.min(...x),Math.max(...x),Math.min(...y),Math.max(...y)];


  }
}

