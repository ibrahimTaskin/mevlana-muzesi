import {BufferAttribute,ShaderChunk} from 'three'

// Each façade pane is a separate quad. Keep a fixed light on all four corners.
const verticesPerPane=4
export function windowSeeds(geo){
 const pos=geo.getAttribute('position'),seed=new Float32Array(pos.count)
 for(let i=0;i<pos.count;i+=verticesPerPane){
  const n=Math.sin(pos.getX(i)*12.9898+pos.getY(i)*78.233+pos.getZ(i)*27.619)*43758.5453
  seed.fill(n-Math.floor(n),i,i+verticesPerPane)
 }
 geo.setAttribute('citySeed',new BufferAttribute(seed,1))
}

// Only the background buildings receive this wash. Keep the same draw calls,
// shadow budget and fog on the museum, mountains, sky and trees.
export function cityLight(material,night,glass,name,glow,groundShadows){
 const streetLamp=name==='kent5'
 const prior=material.onBeforeCompile,key=material.customProgramCacheKey()
 material.customProgramCacheKey=()=>key+(glass?'-city-glass':streetLamp?'-city-lamp':'-city-walls')
 material.onBeforeCompile=function(shader,renderer){
  prior.call(this,shader,renderer)
  // Fade out at the directional shadow camera's edges. In the aerial view
  // the map ends partway across the tramway, especially at low sun angles.
  shader.fragmentShader=shader.fragmentShader
   .replace('#include <lights_fragment_begin>',ShaderChunk.lights_fragment_begin)
   .replace('directionalLightShadow.shadowIntensity,',
    'directionalLightShadow.shadowIntensity * districtShadow(vDirectionalShadowCoord[ i ]),')
  shader.fragmentShader=`
   float districtShadow(vec4 q){
    vec3 d=abs(q.xyz/q.w-.5);
    return 1.-smoothstep(.39,.499,max(max(d.x,d.y),d.z));
   }
  `+shader.fragmentShader
  shader.uniforms.cityNight=night
  shader.uniforms.cityGround={value:groundShadows}
  shader.uniforms.cityDusk=glow
  const shared='uniform float cityNight; varying vec3 vCity;\n'
  shader.vertexShader=shared+(glass?'attribute float citySeed;\n':'')+
   shader.vertexShader.replace('#include <fog_vertex>',`
    #include <fog_vertex>
    vCity=${glass?'vec3(uv,citySeed)':'position'};
    #ifdef USE_FOG
     vFogDepth*=mix(1.08,${glass?'.42':'.56'},cityNight);
    #endif
   `)
  shader.fragmentShader='uniform sampler2D cityGround; uniform float cityDusk;\n'+shared+shader.fragmentShader.replace('#include <opaque_fragment>',`
   ${glass?`
     vec2 border=min(vCity.xy,1.-vCity.xy);
     float pane=smoothstep(.014,.085,min(border.x,border.y));
     float mullion=smoothstep(.006,.033,abs(vCity.x-.5));
     float reflectance=.03+.11*vCity.y+.064*fract(vCity.z*5.81);
     outgoingLight=mix(diffuseColor.rgb*.45,outgoingLight+vec3(.53,.67,.78)*reflectance,
       pane*(.36+.64*mullion));
    `:`
     if(vCity.y<1.2){
      vec3 mask=texture2D(cityGround,vec2(.5)+vCity.xz*vec2(1.,-1.)/600.).rgb;
      float cover=mix(mask.r,mask.g,smoothstep(.0,.33,cityDusk));
      float nearField=1.-smoothstep(46.,81.,distance(vCity.xz,vec2(-20.,-8.)));
      float shade=cover*(1.-.68*nearField)*(1.-cityNight);
      outgoingLight*=mix(vec3(1.),vec3(.28,.38,.53),shade)*(1.-.4*mask.b);
     }
    `}
   if(cityNight>0.){
    ${glass?`
     float seed=vCity.z;
     vec2 edge=min(vCity.xy,1.-vCity.xy);
     float rim=smoothstep(.016,.105,min(edge.x,edge.y));
     float bar=smoothstep(.008,.028,abs(vCity.x-.49));
     float shade=mix(.53,1.,smoothstep(.12,.73,vCity.y));
     float power=step(.62,seed)*(.24+.44*fract(seed*38.1));
     vec3 lamp=mix(vec3(1.,.46,.155),vec3(1.,.81,.55),fract(seed*21.76));
     outgoingLight+=cityNight*lamp*power*shade*(.29+.71*rim)*(.47+.53*bar);
    `:`
     vec3 n=transformDirectionByInverseViewMatrix(normal,viewMatrix);
     ${streetLamp?'outgoingLight+=cityNight*vec3(3.2,1.8,.68);':''}
     float moon=.35+.52*max(n.y,0.)+.18*max(0.,n.x-n.z);
     // Each pool follows one of the two actual, regularly spaced rows of poles.
     float pole=mod(vCity.x+211.,14.)-7.;
     float lane=min(abs(vCity.z-39.36),abs(vCity.z-61.));
     float spill=max(0.,1.-(pole*pole+lane*lane)*.021);
     if(abs(vCity.x-6.)<217.&&vCity.y<.45)
      outgoingLight+=diffuseColor.rgb*vec3(.84,.51,.21)*spill*spill*cityNight;
     if(abs(vCity.x+99.)<23.&&abs(vCity.z-8.)<21.&&vCity.y>1.){
      float arc=.5+.5*cos(vCity.z*1.23+.75);
      outgoingLight+=cityNight*diffuseColor.rgb*vec3(.37,.225,.105)*(.44+.56*arc)*(.6+.4*abs(n.x));
     }
     float street=(1.-smoothstep(.2,8.5,vCity.y))*(.48+.34*sin(.39*vCity.x+.46*vCity.z));
     outgoingLight+=cityNight*diffuseColor.rgb*(vec3(.095,.132,.21)*moon+
       vec3(.19,.098,.04)*street*(1.-abs(n.y)));
    `}
   }
   #include <opaque_fragment>
  `)
 }
}
