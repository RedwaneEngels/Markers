import Quad from "./quad.js";
import MarkerCode from "./markerCode.js";
// recognize all markers in a canvas
export default class Recognizer {

  // recognize all markers in a canvas
  // in : canvas = HTML canvas : image to analyze    
  // return : {id1 : quad1, id2 : quad2, ...} : all recognized marker id (int) with their quad (Quad)
  static recognizeMarker(canvas) {

      // for now : only set an OpenCV image from a canvas, and draw it in another canvas
      let res={}

      let src = cv.imread(canvas); // src set to a cv.Mat image
    // Seuillage et blur effect
      let dst = src.clone();  // dst is a copy
      cv.cvtColor(src, dst, cv.COLOR_RGBA2GRAY); // dst sera en niveau de gris
      cv.blur(dst,dst,{width : 5, height:5});
      cv.adaptiveThreshold(dst, dst, 255, cv.ADAPTIVE_THRESH_MEAN_C, cv.THRESH_BINARY_INV,7,4.0); // t =100 , 255= valeur donn ée si au dessus du seuil t
    // find contours
      let allContour = new cv.MatVector();
      let hierarchy = new cv.Mat();
    
      cv.findContours(dst,allContour,hierarchy,cv.RETR_EXTERNAL,cv.CHAIN_APPROX_TC89_L1);
      let candidate=Recognizer.selectQuadContour(allContour);
      let viewCnt = src.clone();
      cv.drawContours(viewCnt,candidate,-1,new cv.Scalar(255,0,0,255),2,cv.LINE_4);

      cv.imshow("dstcv2",viewCnt);
      cv.imshow("dstcv1",dst); // feedback : draw dst in canvas dstcv1

      // Quad Part
      let quads = Recognizer.getQuads(candidate, dst);
      let ids = new Map();
      quads.forEach((quad, index) => {
      let display = Recognizer.extractImage(quad,src);
      cv.cvtColor(display, display, cv.COLOR_RGBA2GRAY);
      cv.threshold(display, display, 100, 255, cv.THRESH_BINARY); 
      if (index < 4) {
        cv.imshow("extracted" + index,display);
      


      const cvs = document.getElementById("code" + index);
      const ctx = cvs.getContext('2d');
      let m = new MarkerCode();
      let correct = m.fromImg(display);

      if (correct) {
        m.drawMarker(ctx);
        m.getId()
        quad.rotateQuad(m.rotation)
        ids.set('id' + index, quad);
      }
    }
      display.delete();
    })
    
    // delete **all** cv data : do not forget to delete each useless cv data
    src.delete(); 
    dst.delete();
    viewCnt.delete();
    candidate.delete();

    // Recognizer.QuadTracing(quads)
    return quads
 
  }

  static selectQuadContour(allContour)  {
    let res=new cv.MatVector();

    for(let i=0; i<allContour.size();i++) {
      let cnt=allContour.get(i);
      let tmp = new cv.Mat();
      cv.approxPolyDP(cnt,tmp,10,true);
      if(tmp.size().height==4){
        res.push_back(tmp);
        tmp.delete();
        cnt.delete();
      }
    }
    return res;
  }

  // in : candidate = list of contour candidate 
  // in : src = OpenCV image of cv.Mat type 
  static getQuads(candidate, src) {
    let quads = [];
    for (let i = 0; i < candidate.size(); i++) {
      let contour = candidate.get(i);
      let quad = new Quad(contour.data32S);
      if (!quad.isCorrectOrderVertice(quad.t)) {
        quad.changeOrderVertice()
      }
      quad.setFromWindowCoord({width : src.size().width, height : src.size().height});
      quads.push(quad)
    }
    return quads
  }
  static extractImage(quad,image) {
    let quadSrc = cv.matFromArray(4,1, cv.CV_32FC2, quad.t);
    let quadDst = cv.matFromArray(4,1, cv.CV_32FC2,[0, 0, 100, 0, 100, 100, 0, 100] );
    let transform = cv.getPerspectiveTransform(quadSrc,quadDst);
    let transformImage = new cv.Mat();
    cv.warpPerspective(image, transformImage,transform,{width:100,height:100}, cv.INTER_LINEAR, cv.BORDER_CONSTANT);
    quadSrc.delete();
    quadDst.delete();
    transform.delete();
    return transformImage;
  }

  static QuadTracing (quads) {
    const canvas = document.getElementById("canva1");
    const context = canvas.getContext("2d");
    // canvas.width = G.captureSource.captureElt.width;
    // canvas.height = G.captureSource.captureElt.height;
    context.drawImage(G.captureSource.captureElt,0,0,canvas.width,canvas.height);
    for (let i = 1; i < quads.length; i++ ) {
      let quad = quads[i];
      quad.draw2D(context, "red");
    }
  }
}





