export default class MarkerCode {
    // grid of 5x5 values of a marker : 0 (black) or 1 (white)
    constructor() {
      this.m=[]; // array of 25 values (5x5 values : first line = 5 first values, ...)
    }
     // set this.m from an image (should be an extracted image from a quad)
    // @in : src(cv.Mat) : image (extracted from a quad)
    // @return : false if src cant be a candidate marker (bad border, or no black/white bits, ... )
    fromImg(src, ctx) {
        let stepX = src.cols/7.0;
        let stepY = src.rows/7.0;

        let centerX = stepX/2.0;
        let centerY = stepY/2.0;

        let square=0;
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
                squares[square]=valueSquare;
                square+=1;
                }
            centerX+=stepX;
            }
            if (squares.length != 0) {
                this.m.push(squares);
            }
        centerY+=stepY;
        }
    this.drawMarker(ctx, src)
    return true;
    }
    drawMarker(ctx, src){
        let stepX = src.cols/7.0;
        let stepY = src.rows/7.0;

        ctx.beginPath();
        for(let y=0;y<5; ++y){
            
            for(let x=0;x<5; ++x){
                if  (this.m[y][x] ==0) {ctx.fillStyle = "black" }
                else {ctx.fillStyle = "white"}
                ctx.fillRect(stepX,stepY,8,8);
                stepX += 2;
                
            }
            stepY +=2;
            stepX =0;
        }
    }
}