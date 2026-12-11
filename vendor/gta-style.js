/* Style de carte façon jeu en monde ouvert : îlots lavande, rues blanches, parcs verts, eau bleue. Tuiles OpenFreeMap (OpenStreetMap). */
window.MAP_STYLE={
 version:8,
 glyphs:'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
 sources:{omt:{type:'vector',url:'https://tiles.openfreemap.org/planet',attribution:'© OpenStreetMap · OpenFreeMap'}},
 layers:[
  {id:'bg',type:'background',paint:{'background-color':'#7d86c7'}},
  {id:'landcover',type:'fill',source:'omt','source-layer':'landcover',filter:['in','class','grass','wood','farmland'],paint:{'fill-color':'#7fc970','fill-opacity':.9}},
  {id:'landuse',type:'fill',source:'omt','source-layer':'landuse',filter:['in','class','cemetery','stadium','pitch','playground','garden'],paint:{'fill-color':'#7fc970'}},
  {id:'park',type:'fill',source:'omt','source-layer':'park',paint:{'fill-color':'#7fc970'}},
  {id:'water',type:'fill',source:'omt','source-layer':'water',paint:{'fill-color':'#4fa6e3'}},
  {id:'waterway',type:'line',source:'omt','source-layer':'waterway',paint:{'line-color':'#4fa6e3','line-width':['interpolate',['linear'],['zoom'],10,1,16,4]}},
  {id:'building',type:'fill',source:'omt','source-layer':'building',minzoom:13,paint:{'fill-color':'#6d76b9','fill-outline-color':'#a3abe3'}},
  {id:'rail',type:'line',source:'omt','source-layer':'transportation',filter:['==','class','rail'],paint:{'line-color':'#c9cdf0','line-width':1.2,'line-dasharray':[3,3]}},
  {id:'path',type:'line',source:'omt','source-layer':'transportation',minzoom:14,filter:['in','class','path','track'],paint:{'line-color':'#e7e9fb','line-width':1,'line-opacity':.7}},
  {id:'minor',type:'line',source:'omt','source-layer':'transportation',filter:['in','class','minor','service'],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#ffffff','line-width':['interpolate',['exponential',1.6],['zoom'],12,.6,15,4,18,18]}},
  {id:'mid',type:'line',source:'omt','source-layer':'transportation',filter:['in','class','tertiary','secondary'],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#ffffff','line-width':['interpolate',['exponential',1.6],['zoom'],10,.8,15,7,18,26]}},
  {id:'major',type:'line',source:'omt','source-layer':'transportation',filter:['in','class','primary','trunk','motorway'],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#fff6d8','line-width':['interpolate',['exponential',1.6],['zoom'],8,1,15,10,18,34]}},
  {id:'place',type:'symbol',source:'omt','source-layer':'place',filter:['in','class','suburb','quarter','neighbourhood','city','town','village'],layout:{'text-field':['get','name'],'text-font':['Noto Sans Bold'],'text-size':['interpolate',['linear'],['zoom'],10,11,15,14],'text-transform':'uppercase','text-letter-spacing':.06,'text-max-width':8},paint:{'text-color':'#ffffff','text-halo-color':'#2b2f63','text-halo-width':1.6}}
 ]
};
