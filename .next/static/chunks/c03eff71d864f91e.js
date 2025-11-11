(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,18566,(t,e,r)=>{e.exports=t.r(76562)},54616,5766,t=>{"use strict";let e,r;var i,a=t.i(71645),s=t.i(14272),o=t.i(40143),n=t.i(15823),l=t.i(19273),u=class extends n.Subscribable{#t;#e=void 0;#r;#i;constructor(t,e){super(),this.#t=t,this.setOptions(e),this.bindMethods(),this.#a()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(t){let e=this.options;this.options=this.#t.defaultMutationOptions(t),(0,l.shallowEqualObjects)(this.options,e)||this.#t.getMutationCache().notify({type:"observerOptionsUpdated",mutation:this.#r,observer:this}),e?.mutationKey&&this.options.mutationKey&&(0,l.hashKey)(e.mutationKey)!==(0,l.hashKey)(this.options.mutationKey)?this.reset():this.#r?.state.status==="pending"&&this.#r.setOptions(this.options)}onUnsubscribe(){this.hasListeners()||this.#r?.removeObserver(this)}onMutationUpdate(t){this.#a(),this.#s(t)}getCurrentResult(){return this.#e}reset(){this.#r?.removeObserver(this),this.#r=void 0,this.#a(),this.#s()}mutate(t,e){return this.#i=e,this.#r?.removeObserver(this),this.#r=this.#t.getMutationCache().build(this.#t,this.options),this.#r.addObserver(this),this.#r.execute(t)}#a(){let t=this.#r?.state??(0,s.getDefaultState)();this.#e={...t,isPending:"pending"===t.status,isSuccess:"success"===t.status,isError:"error"===t.status,isIdle:"idle"===t.status,mutate:this.mutate,reset:this.reset}}#s(t){o.notifyManager.batch(()=>{if(this.#i&&this.hasListeners()){let e=this.#e.variables,r=this.#e.context,i={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};t?.type==="success"?(this.#i.onSuccess?.(t.data,e,r,i),this.#i.onSettled?.(t.data,null,e,r,i)):t?.type==="error"&&(this.#i.onError?.(t.error,e,r,i),this.#i.onSettled?.(void 0,t.error,e,r,i))}this.listeners.forEach(t=>{t(this.#e)})})}},c=t.i(12598);function d(t,e){let r=(0,c.useQueryClient)(e),[i]=a.useState(()=>new u(r,t));a.useEffect(()=>{i.setOptions(t)},[i,t]);let s=a.useSyncExternalStore(a.useCallback(t=>i.subscribe(o.notifyManager.batchCalls(t)),[i]),()=>i.getCurrentResult(),()=>i.getCurrentResult()),n=a.useCallback((t,e)=>{i.mutate(t,e).catch(l.noop)},[i]);if(s.error&&(0,l.shouldThrowError)(i.options.throwOnError,[s.error]))throw s.error;return{...s,mutate:n,mutateAsync:s.mutate}}t.s(["useMutation",()=>d],54616);let m={data:""},p=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,h=/\/\*[^]*?\*\/|  +/g,f=/\n+/g,g=(t,e)=>{let r="",i="",a="";for(let s in t){let o=t[s];"@"==s[0]?"i"==s[1]?r=s+" "+o+";":i+="f"==s[1]?g(o,s):s+"{"+g(o,"k"==s[1]?"":e)+"}":"object"==typeof o?i+=g(o,e?e.replace(/([^,])+/g,t=>s.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,e=>/&/.test(e)?e.replace(/&/g,t):t?t+" "+e:e)):s):null!=o&&(s=/^--/.test(s)?s:s.replace(/[A-Z]/g,"-$&").toLowerCase(),a+=g.p?g.p(s,o):s+":"+o+";")}return r+(e&&a?e+"{"+a+"}":a)+i},b={},y=t=>{if("object"==typeof t){let e="";for(let r in t)e+=r+y(t[r]);return e}return t};function v(t){let e,r,i=this||{},a=t.call?t(i.p):t;return((t,e,r,i,a)=>{var s;let o=y(t),n=b[o]||(b[o]=(t=>{let e=0,r=11;for(;e<t.length;)r=101*r+t.charCodeAt(e++)>>>0;return"go"+r})(o));if(!b[n]){let e=o!==t?t:(t=>{let e,r,i=[{}];for(;e=p.exec(t.replace(h,""));)e[4]?i.shift():e[3]?(r=e[3].replace(f," ").trim(),i.unshift(i[0][r]=i[0][r]||{})):i[0][e[1]]=e[2].replace(f," ").trim();return i[0]})(t);b[n]=g(a?{["@keyframes "+n]:e}:e,r?"":"."+n)}let l=r&&b.g?b.g:null;return r&&(b.g=b[n]),s=b[n],l?e.data=e.data.replace(l,s):-1===e.data.indexOf(s)&&(e.data=i?s+e.data:e.data+s),n})(a.unshift?a.raw?(e=[].slice.call(arguments,1),r=i.p,a.reduce((t,i,a)=>{let s=e[a];if(s&&s.call){let t=s(r),e=t&&t.props&&t.props.className||/^go/.test(t)&&t;s=e?"."+e:t&&"object"==typeof t?t.props?"":g(t,""):!1===t?"":t}return t+i+(null==s?"":s)},"")):a.reduce((t,e)=>Object.assign(t,e&&e.call?e(i.p):e),{}):a,(t=>{if("object"==typeof window){let e=(t?t.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return e.nonce=window.__nonce__,e.parentNode||(t||document.head).appendChild(e),e.firstChild}return t||m})(i.target),i.g,i.o,i.k)}v.bind({g:1});let x,_,w,S=v.bind({k:1});function j(t,e){let r=this||{};return function(){let i=arguments;function a(s,o){let n=Object.assign({},s),l=n.className||a.className;r.p=Object.assign({theme:_&&_()},n),r.o=/ *go\d+/.test(l),n.className=v.apply(r,i)+(l?" "+l:""),e&&(n.ref=o);let u=t;return t[0]&&(u=n.as||t,delete n.as),w&&u[0]&&w(n),x(u,n)}return e?e(a):a}}var O=(t,e)=>"function"==typeof t?t(e):t,N=(e=0,()=>(++e).toString()),C=()=>{if(void 0===r&&"u">typeof window){let t=matchMedia("(prefers-reduced-motion: reduce)");r=!t||t.matches}return r},E="default",M=(t,e)=>{let{toastLimit:r}=t.settings;switch(e.type){case 0:return{...t,toasts:[e.toast,...t.toasts].slice(0,r)};case 1:return{...t,toasts:t.toasts.map(t=>t.id===e.toast.id?{...t,...e.toast}:t)};case 2:let{toast:i}=e;return M(t,{type:+!!t.toasts.find(t=>t.id===i.id),toast:i});case 3:let{toastId:a}=e;return{...t,toasts:t.toasts.map(t=>t.id===a||void 0===a?{...t,dismissed:!0,visible:!1}:t)};case 4:return void 0===e.toastId?{...t,toasts:[]}:{...t,toasts:t.toasts.filter(t=>t.id!==e.toastId)};case 5:return{...t,pausedAt:e.time};case 6:let s=e.time-(t.pausedAt||0);return{...t,pausedAt:void 0,toasts:t.toasts.map(t=>({...t,pauseDuration:t.pauseDuration+s}))}}},$=[],k={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},A={},F=(t,e=E)=>{A[e]=M(A[e]||k,t),$.forEach(([t,r])=>{t===e&&r(A[e])})},I=t=>Object.keys(A).forEach(e=>F(t,e)),R=(t=E)=>e=>{F(e,t)},P=t=>(e,r)=>{let i,a=((t,e="blank",r)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:e,ariaProps:{role:"status","aria-live":"polite"},message:t,pauseDuration:0,...r,id:(null==r?void 0:r.id)||N()}))(e,t,r);return R(a.toasterId||(i=a.id,Object.keys(A).find(t=>A[t].toasts.some(t=>t.id===i))))({type:2,toast:a}),a.id},z=(t,e)=>P("blank")(t,e);z.error=P("error"),z.success=P("success"),z.loading=P("loading"),z.custom=P("custom"),z.dismiss=(t,e)=>{let r={type:3,toastId:t};e?R(e)(r):I(r)},z.dismissAll=t=>z.dismiss(void 0,t),z.remove=(t,e)=>{let r={type:4,toastId:t};e?R(e)(r):I(r)},z.removeAll=t=>z.remove(void 0,t),z.promise=(t,e,r)=>{let i=z.loading(e.loading,{...r,...null==r?void 0:r.loading});return"function"==typeof t&&(t=t()),t.then(t=>{let a=e.success?O(e.success,t):void 0;return a?z.success(a,{id:i,...r,...null==r?void 0:r.success}):z.dismiss(i),t}).catch(t=>{let a=e.error?O(e.error,t):void 0;a?z.error(a,{id:i,...r,...null==r?void 0:r.error}):z.dismiss(i)}),t};var T=S`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,W=S`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,K=S`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,B=j("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${t=>t.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${T} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${W} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${t=>t.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${K} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,D=S`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,X=j("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${t=>t.secondary||"#e0e0e0"};
  border-right-color: ${t=>t.primary||"#616161"};
  animation: ${D} 1s linear infinite;
`,L=S`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,U=S`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,H=j("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${t=>t.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${L} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${U} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${t=>t.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,G=j("div")`
  position: absolute;
`,V=j("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,q=S`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,J=j("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${q} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,Q=({toast:t})=>{let{icon:e,type:r,iconTheme:i}=t;return void 0!==e?"string"==typeof e?a.createElement(J,null,e):e:"blank"===r?null:a.createElement(V,null,a.createElement(X,{...i}),"loading"!==r&&a.createElement(G,null,"error"===r?a.createElement(B,{...i}):a.createElement(H,{...i})))},Y=j("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,Z=j("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`;a.memo(({toast:t,position:e,style:r,children:i})=>{let s=t.height?((t,e)=>{let r=t.includes("top")?1:-1,[i,a]=C()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[`
0% {transform: translate3d(0,${-200*r}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*r}%,-1px) scale(.6); opacity:0;}
`];return{animation:e?`${S(i)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${S(a)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}})(t.position||e||"top-center",t.visible):{opacity:0},o=a.createElement(Q,{toast:t}),n=a.createElement(Z,{...t.ariaProps},O(t.message,t));return a.createElement(Y,{className:t.className,style:{...s,...r,...t.style}},"function"==typeof i?i({icon:o,message:n}):a.createElement(a.Fragment,null,o,n))}),i=a.createElement,g.p=void 0,x=i,_=void 0,w=void 0,v`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,t.s(["default",()=>z],5766)},20896,t=>{t.v({actions:"NoteForm-module__XA_SlW__actions",cancelButton:"NoteForm-module__XA_SlW__cancelButton",error:"NoteForm-module__XA_SlW__error",form:"NoteForm-module__XA_SlW__form",formGroup:"NoteForm-module__XA_SlW__formGroup",input:"NoteForm-module__XA_SlW__input",select:"NoteForm-module__XA_SlW__select",submitButton:"NoteForm-module__XA_SlW__submitButton",textarea:"NoteForm-module__XA_SlW__textarea"})},85762,t=>{"use strict";let e,r,i;var a=t.i(43476),s=t.i(932),o=t.i(20896),n=t.i(71645),l=t.i(54616),u=t.i(54858),c=t.i(18566),d=t.i(5766);let m=t=>{let e,r=new Set,i=(t,i)=>{let a="function"==typeof t?t(e):t;if(!Object.is(a,e)){let t=e;e=(null!=i?i:"object"!=typeof a||null===a)?a:Object.assign({},e,a),r.forEach(r=>r(e,t))}},a=()=>e,s={setState:i,getState:a,getInitialState:()=>o,subscribe:t=>(r.add(t),()=>r.delete(t))},o=e=t(i,a,s);return s},p=t=>{let e=t?m(t):m,r=t=>(function(t,e=t=>t){let r=n.default.useSyncExternalStore(t.subscribe,n.default.useCallback(()=>e(t.getState()),[t,e]),n.default.useCallback(()=>e(t.getInitialState()),[t,e]));return n.default.useDebugValue(r),r})(e,t);return Object.assign(r,e),r},h=t=>e=>{try{let r=t(e);if(r instanceof Promise)return r;return{then:t=>h(t)(r),catch(t){return this}}}catch(t){return{then(t){return this},catch:e=>h(e)(t)}}},f={title:"",content:"",tag:"Todo"},g=(e?p(e):p)((r=t=>({draft:f,setDraft:e=>t(()=>({draft:e})),clearDraft:()=>t(()=>({draft:f}))}),i={name:"note-draft",partialize:t=>({draft:t.draft})},(t,e,a)=>{let s,o={storage:function(t,e){let r;try{r=t()}catch(t){return}return{getItem:t=>{var e;let i=t=>null===t?null:JSON.parse(t,void 0),a=null!=(e=r.getItem(t))?e:null;return a instanceof Promise?a.then(i):i(a)},setItem:(t,e)=>r.setItem(t,JSON.stringify(e,void 0)),removeItem:t=>r.removeItem(t)}}(()=>localStorage),partialize:t=>t,version:0,merge:(t,e)=>({...e,...t}),...i},n=!1,l=new Set,u=new Set,c=o.storage;if(!c)return r((...e)=>{console.warn(`[zustand persist middleware] Unable to update item '${o.name}', the given storage is currently unavailable.`),t(...e)},e,a);let d=()=>{let t=o.partialize({...e()});return c.setItem(o.name,{state:t,version:o.version})},m=a.setState;a.setState=(t,e)=>(m(t,e),d());let p=r((...e)=>(t(...e),d()),e,a);a.getInitialState=()=>p;let f=()=>{var r,i;if(!c)return;n=!1,l.forEach(t=>{var r;return t(null!=(r=e())?r:p)});let a=(null==(i=o.onRehydrateStorage)?void 0:i.call(o,null!=(r=e())?r:p))||void 0;return h(c.getItem.bind(c))(o.name).then(t=>{if(t)if("number"!=typeof t.version||t.version===o.version)return[!1,t.state];else{if(o.migrate){let e=o.migrate(t.state,t.version);return e instanceof Promise?e.then(t=>[!0,t]):[!0,e]}console.error("State loaded from storage couldn't be migrated since no migrate function was provided")}return[!1,void 0]}).then(r=>{var i;let[a,n]=r;if(t(s=o.merge(n,null!=(i=e())?i:p),!0),a)return d()}).then(()=>{null==a||a(s,void 0),s=e(),n=!0,u.forEach(t=>t(s))}).catch(t=>{null==a||a(void 0,t)})};return a.persist={setOptions:t=>{o={...o,...t},t.storage&&(c=t.storage)},clearStorage:()=>{null==c||c.removeItem(o.name)},getOptions:()=>o,rehydrate:()=>f(),hasHydrated:()=>n,onHydrate:t=>(l.add(t),()=>{l.delete(t)}),onFinishHydration:t=>(u.add(t),()=>{u.delete(t)})},o.skipHydration||f(),s||p}));function b(){let t,e,r,i,u,m,p,h,f,b,x,_,w,S,j,O,N,C,E,M,$,k,A=(0,s.c)(56),F=(0,n.useId)(),I=(0,c.useRouter)(),{draft:R,setDraft:P,clearDraft:z}=g();A[0]!==R||A[1]!==P?(t=t=>{P({...R,[t.target.name]:t.target.value})},A[0]=R,A[1]=P,A[2]=t):t=A[2];let T=t;A[3]!==z||A[4]!==I?(e={mutationFn:v,onSuccess:()=>{d.default.success("Note created!"),z(),I.push("/notes/filter/all")},onError:y},A[3]=z,A[4]=I,A[5]=e):e=A[5];let W=(0,l.useMutation)(e);A[6]!==W?(r=async function(t){let e=Object.fromEntries(t.entries());e.title&&e.content?W.mutate(e):d.default.error("Please fill all required fields")},A[6]=W,A[7]=r):r=A[7];let K=r;A[8]!==I?(i=()=>I.push("/notes/filter/all"),A[8]=I,A[9]=i):i=A[9];let B=i,D=`${F}-title`;A[10]!==D?(u=(0,a.jsx)("label",{htmlFor:D,children:"Title"}),A[10]=D,A[11]=u):u=A[11];let X=`${F}-title`,L=R?.title;A[12]!==T||A[13]!==X||A[14]!==L?(m=(0,a.jsx)("input",{id:X,type:"text",name:"title",className:o.default.input,defaultValue:L,onChange:T}),A[12]=T,A[13]=X,A[14]=L,A[15]=m):m=A[15],A[16]!==u||A[17]!==m?(p=(0,a.jsxs)("div",{className:o.default.formGroup,children:[u,m]}),A[16]=u,A[17]=m,A[18]=p):p=A[18];let U=`${F}-content`;A[19]!==U?(h=(0,a.jsx)("label",{htmlFor:U,children:"Content"}),A[19]=U,A[20]=h):h=A[20];let H=`${F}-content`,G=R?.content;A[21]!==T||A[22]!==H||A[23]!==G?(f=(0,a.jsx)("textarea",{id:H,name:"content",rows:8,className:o.default.textarea,defaultValue:G,onChange:T}),A[21]=T,A[22]=H,A[23]=G,A[24]=f):f=A[24],A[25]!==h||A[26]!==f?(b=(0,a.jsxs)("div",{className:o.default.formGroup,children:[h,f]}),A[25]=h,A[26]=f,A[27]=b):b=A[27];let V=`${F}-tag`;A[28]!==V?(x=(0,a.jsx)("label",{htmlFor:V,children:"Tag"}),A[28]=V,A[29]=x):x=A[29];let q=`${F}-tag`,J=R?.tag;A[30]===Symbol.for("react.memo_cache_sentinel")?(_=(0,a.jsx)("option",{value:"Todo",children:"Todo"}),w=(0,a.jsx)("option",{value:"Work",children:"Work"}),S=(0,a.jsx)("option",{value:"Personal",children:"Personal"}),j=(0,a.jsx)("option",{value:"Meeting",children:"Meeting"}),O=(0,a.jsx)("option",{value:"Shopping",children:"Shopping"}),A[30]=_,A[31]=w,A[32]=S,A[33]=j,A[34]=O):(_=A[30],w=A[31],S=A[32],j=A[33],O=A[34]),A[35]!==T||A[36]!==q||A[37]!==J?(N=(0,a.jsxs)("select",{id:q,name:"tag",className:o.default.select,defaultValue:J,onChange:T,children:[_,w,S,j,O]}),A[35]=T,A[36]=q,A[37]=J,A[38]=N):N=A[38],A[39]!==x||A[40]!==N?(C=(0,a.jsxs)("div",{className:o.default.formGroup,children:[x,N]}),A[39]=x,A[40]=N,A[41]=C):C=A[41],A[42]!==B?(E=(0,a.jsx)("button",{onClick:B,type:"button",className:o.default.cancelButton,children:"Cancel"}),A[42]=B,A[43]=E):E=A[43];let Q=W.isPending?"Creating...":"Create note";return A[44]!==W.isPending||A[45]!==Q?(M=(0,a.jsx)("button",{type:"submit",className:o.default.submitButton,disabled:W.isPending,children:Q}),A[44]=W.isPending,A[45]=Q,A[46]=M):M=A[46],A[47]!==E||A[48]!==M?($=(0,a.jsxs)("div",{className:o.default.actions,children:[E,M]}),A[47]=E,A[48]=M,A[49]=$):$=A[49],A[50]!==K||A[51]!==b||A[52]!==C||A[53]!==$||A[54]!==p?(k=(0,a.jsxs)("form",{action:K,className:o.default.form,children:[p,b,C,$]}),A[50]=K,A[51]=b,A[52]=C,A[53]=$,A[54]=p,A[55]=k):k=A[55],k}function y(){d.default.error("Failed to create note")}async function v(t){return(0,u.createNote)(t)}t.s(["default",()=>b],85762)}]);