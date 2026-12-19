var data = []
function proses(n,j,b,t){
  var h
  if(j=="plastik"){h=3000}
  else if(j=="kertas"){h=1500}
  else if(j=="logam"){h=7000}
  else {console.log("jenis salah");return}
  if(b<=0){console.log("berat salah");return}
  var tot = h*b
  if(t=="gold"){tot=tot+tot*0.1}
  data.push({nama:n,jenis:j,berat:b,total:tot,tgl:new Date()})
  console.log("sukses "+n+" "+tot)
  return tot
}
function laporan(){
  var x=0
  for(var i=0;i<data.length;i++){ x=x+data[i].total }
  var y=0
  for(var i=0;i<data.length;i++){ y=y+data[i].berat }
  return {total:x,berat:y,jumlah:data.length}
}
module.exports={proses,laporan,data}
