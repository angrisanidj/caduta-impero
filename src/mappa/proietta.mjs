import * as d3 from 'd3-geo';
const W=1000,H=640,[o,s,e,n]=[-10.5,28.5,38.5,56];
const cornice={type:'Feature',geometry:{type:'MultiPoint',coordinates:[[o,s],[e,s],[o,n],[e,n],[(o+e)/2,n],[(o+e)/2,s]]}};
const proj=d3.geoConicConformal().parallels([34,50]).rotate([-13,0]).fitExtent([[0,0],[W,H]],cornice);
const P={londra:[51.507,-0.128],york:[53.96,-1.08],birdoswald:[54.989,-2.602],vallo_o:[54.99,-1.55],vallo_e:[55.0,-2.9],wroxeter:[52.674,-2.644],bath:[51.385,-2.326],liddington:[51.516,-1.700],badbury:[50.826,-2.052],baumber:[53.25,-0.169],glaston:[51.146,-2.715],tintagel:[50.668,-4.76],cadbury:[51.0242,-2.5317],caerleon:[51.61,-2.956],boulogne:[50.726,1.614],trier:[49.75,6.64],treviri:[49.75,6.64],cantiano:[51.28,1.08],richb:[51.29,1.35],hadrians_w:[54.97,-2.95],tyne:[54.99,-1.45]};
for(const k in P){ const q=proj([P[k][1],P[k][0]]); console.log(k,q[0].toFixed(1),q[1].toFixed(1)); }
console.log('ringsbury',proj([-1.893,51.58]).map(v=>v.toFixed(1)).join(' '));
console.log('luoghi: ', ['londra','york','canterbury','dover','boulogne','parigi','amiens','colonia'].join());
