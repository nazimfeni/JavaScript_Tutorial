for(const row of ["A", "B"]) {

 let line = "";

 for(let n=1; n<=3; n++) {
      line += row+n+" " ;
 }

 console.log(line.trim());
}
