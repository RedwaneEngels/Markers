export default class MarkerCode {
    // grid of 5x5 values of a marker : 0 (black) or 1 (white)
    constructor() {
      this.m=[]; // array of 25 values (5x5 values : first line = 5 first values, ...)
      this.rotation = 0;
    }
     // set this.m from an image (should be an extracted image from a quad)
    // @in : src(cv.Mat) : image (extracted from a quad)
    // @return : false if src cant be a candidate marker (bad border, or no black/white bits, ... )
    fromImg(src, ctx) {
        let stepX = src.cols/7.0;
        let stepY = src.rows/7.0;

        let centerX = stepX/2.0;
        let centerY = stepY/2.0;

        for(let y=0;y<7; ++y){
            centerX=stepX/2.0;
            let squares = []
            for(let x=0; x<7; ++x){
                let valueSquare = -1;
                let dst = src.roi({x:centerX-1,y:centerY-1,width:3,height:3});
                let nbWhite =cv.countNonZero(dst);
                dst.delete();

                if (nbWhite>=5) {valueSquare=1
                }
                else if (nbWhite <= 4) {valueSquare=0}

                if (valueSquare==-1) return false;
                if (x==0 || x==6 || y==0 || y==6) {
                if (valueSquare!=0) return false;
                }
                else {
                squares.push(valueSquare);
                }
            centerX+=stepX;
            }
            if (squares.length != 0) {
                this.m.push(squares);
            }
        centerY+=stepY;
        }
    this.drawMarker(ctx)
    return true;
    }
    drawMarker(ctx){
        let stepX = 0;
        let stepY = 0;
        ctx.beginPath();
        for(let y=0;y<7; y++){
            
            for(let x=0;x<7; x++){
                if (x == 0 || x == 6 || y == 0 || y == 6) {
                    ctx.fillStyle = "black"
                }
                else {     
                     if  (this.m[y - 1][x - 1] ==0) {ctx.fillStyle = "black" }
                    else {ctx.fillStyle = "white"
                    }
                }
            ctx.fillRect(stepX,stepY,20,20);
            ctx.strokeStyle = 'red'
            ctx.strokeRect(stepX,stepY,20,20);
            stepX += 20;
                
            }
            stepY +=20;
            stepX =0;
        }
    }

      // @return : {id : ..., dist : ...} : the nearest marker id at distance dist of this.m grid
    nearestId() {
        let patterns = [ [1,0,0,0,0], [1,0,1,1,1], [0,1,0,0,1], [0,1,1,1,0] ] // or [16, 23, 9, 14] or ... // the 4 possible values of a row
        let markerId=0; // computed id
        let dTot=0;     // total distance for the 5 rows
        for (let i = 0 ; i < this.m.length; i++) {
            let line = this.m[i];
            let dists = [this.calculateDist(line, patterns[0]),
                         this.calculateDist(line, patterns[1]),
                         this.calculateDist(line, patterns[2]),
                         this.calculateDist(line, patterns[3])];
            let minDist = Math.min(...dists);
            markerId += dists.indexOf(minDist) * Math.pow(4, this.m.length - (i + 1));
            dTot += minDist;
        }
    return {id:markerId,distance:dTot}
  }
  // in : line -> a line in the marker size = 5 
  // in : pattern -> one of 4 possible patterns for a line of a marker
  calculateDist(line, pattern) {
    let dist = 0;
    for (let i = 0; i < line.length; i++) {
        if (line[i] != pattern[i]) {
            dist += 1;
        }
    } 
    return dist
  }

  rotate() {
    const res = Array.from({ length: this.m.length }, () => Array(this.m.length).fill(0));;
    for (let i = 0; i < this.m.length; i++) {
        for (let j = 0; j < this.m.length; j++) {
            res[j][this.m.length - 1 - i] = this.m[i][j];
        }
    }

    return res;
  }

  getId() {
    const temp = this.m; 
    let nID = this.nearestId()
    const ids = [];
    const dsts = [];
    ids.push(nID.id);
    dsts.push(nID.distance);
    for(let i = 1; i <= 3; i++ ) {
        this.m = this.rotate()
        nID = this.nearestId()
        ids.push(nID.id);
        dsts.push(nID.distance);
    }
    this.m = temp;
    const min = Math.min(...dsts);
    this.rotation = dsts.indexOf(min)
    return ids[this.rotation];
  }

}