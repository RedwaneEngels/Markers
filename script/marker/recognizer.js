
// recognize all markers in a canvas
export default class Recognizer {

  // recognize all markers in a canvas
  // in : canvas = HTML canvas : image to analyze    
  // return : {id1 : quad1, id2 : quad2, ...} : all recognized marker id (int) with their quad (Quad)
  static recognizeMarker(canvas) {

      // for now : only set an OpenCV image from a canvas, and draw it in another canvas
      let res={}

      let src = cv.imread(canvas); // src set to a cv.Mat image

      let dst = src.clone();  // dst is a copy
      cv.cvtColor(src, dst, cv.COLOR_RGBA2GRAY); // dst sera en niveau de gris
      cv.threshold(dst, dst, 100, 255, cv.THRESH_BINARY); // t =100 , 255= valeur donn ée si au dessus du seuil t
      cv.imshow("dstcv1",dst); // feedback : draw dst in canvas dstcv1

      // delete **all** cv data : do not forget to delete each useless cv data
      src.delete(); 
      dst.delete();

      return res;
 
  }
}



