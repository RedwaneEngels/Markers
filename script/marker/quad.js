
export default class Quad { // 2D quad
  constructor() {
    this.t=[0,0,1,0,1,1,0,1]; // [x0,y0,x1,y1,x2,y2,x3,y3] = the 4 corners of the quad
    this.ndc = []; // Normalized Device Coordinate
  }
  
  set(q) { // copy the quad q to this
    q.forEach((value,index)=>this.t[index]=value); // DO NOT USE map : do not create a new array; Quad is the owner of t
  }

  // in : s {width:... ,height:...} : image width and height 
  // in : t [x0,y0,x1,y1,x2,y2,x3,y3] : 8 coordinates pixels
  // return an array of 8 values : coordinates of the square in normalized device coordinate 
  setFromWindowCoord(s,t) {
    let res = [];
    for (let i = 0; i < t.length; i ++) {
      let x = ((2 * t[i]) / s.width )- 1;
      i++;
      let y = 1 - ((2 * t[i]) / s.height) ;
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
  draw2D(ctx,color) {
    // the coordinates in this.t are in normalized coordinates => convert them with this.toWindowCoord for drawing 
    // ctx.canvas.width and ctx.canvas.height give the dimension of the canvas
    const coordinatesWindow = this.toWindowCoord({width : ctx.canvas.width, height : ctx.canvas.height});
    ctx.beginPath();
    ctx.moveTo(coordinatesWindow[0], coordinatesWindow[1]);
    for (let i = 2; i < coordinatesWindow.length; i += 2) {
      ctx.lineTo(coordinatesWindow[i], coordinatesWindow[i + 1]);
    }
    ctx.lineTo(coordinatesWindow[0], coordinatesWindow[1]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
}

