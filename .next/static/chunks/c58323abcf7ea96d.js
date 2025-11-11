(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,54616,5766,t=>{"use strict";let e,s;var i,o=t.i(71645),r=t.i(14272),a=t.i(40143),n=t.i(15823),l=t.i(19273),c=class extends n.Subscribable{#t;#e=void 0;#s;#i;constructor(t,e){super(),this.#t=t,this.setOptions(e),this.bindMethods(),this.#o()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(t){let e=this.options;this.options=this.#t.defaultMutationOptions(t),(0,l.shallowEqualObjects)(this.options,e)||this.#t.getMutationCache().notify({type:"observerOptionsUpdated",mutation:this.#s,observer:this}),e?.mutationKey&&this.options.mutationKey&&(0,l.hashKey)(e.mutationKey)!==(0,l.hashKey)(this.options.mutationKey)?this.reset():this.#s?.state.status==="pending"&&this.#s.setOptions(this.options)}onUnsubscribe(){this.hasListeners()||this.#s?.removeObserver(this)}onMutationUpdate(t){this.#o(),this.#r(t)}getCurrentResult(){return this.#e}reset(){this.#s?.removeObserver(this),this.#s=void 0,this.#o(),this.#r()}mutate(t,e){return this.#i=e,this.#s?.removeObserver(this),this.#s=this.#t.getMutationCache().build(this.#t,this.options),this.#s.addObserver(this),this.#s.execute(t)}#o(){let t=this.#s?.state??(0,r.getDefaultState)();this.#e={...t,isPending:"pending"===t.status,isSuccess:"success"===t.status,isError:"error"===t.status,isIdle:"idle"===t.status,mutate:this.mutate,reset:this.reset}}#r(t){a.notifyManager.batch(()=>{if(this.#i&&this.hasListeners()){let e=this.#e.variables,s=this.#e.context,i={client:this.#t,meta:this.options.meta,mutationKey:this.options.mutationKey};t?.type==="success"?(this.#i.onSuccess?.(t.data,e,s,i),this.#i.onSettled?.(t.data,null,e,s,i)):t?.type==="error"&&(this.#i.onError?.(t.error,e,s,i),this.#i.onSettled?.(void 0,t.error,e,s,i))}this.listeners.forEach(t=>{t(this.#e)})})}},u=t.i(12598);function d(t,e){let s=(0,u.useQueryClient)(e),[i]=o.useState(()=>new c(s,t));o.useEffect(()=>{i.setOptions(t)},[i,t]);let r=o.useSyncExternalStore(o.useCallback(t=>i.subscribe(a.notifyManager.batchCalls(t)),[i]),()=>i.getCurrentResult(),()=>i.getCurrentResult()),n=o.useCallback((t,e)=>{i.mutate(t,e).catch(l.noop)},[i]);if(r.error&&(0,l.shouldThrowError)(i.options.throwOnError,[r.error]))throw r.error;return{...r,mutate:n,mutateAsync:r.mutate}}t.s(["useMutation",()=>d],54616);let p={data:""},m=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,h=/\/\*[^]*?\*\/|  +/g,f=/\n+/g,b=(t,e)=>{let s="",i="",o="";for(let r in t){let a=t[r];"@"==r[0]?"i"==r[1]?s=r+" "+a+";":i+="f"==r[1]?b(a,r):r+"{"+b(a,"k"==r[1]?"":e)+"}":"object"==typeof a?i+=b(a,e?e.replace(/([^,])+/g,t=>r.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,e=>/&/.test(e)?e.replace(/&/g,t):t?t+" "+e:e)):r):null!=a&&(r=/^--/.test(r)?r:r.replace(/[A-Z]/g,"-$&").toLowerCase(),o+=b.p?b.p(r,a):r+":"+a+";")}return s+(e&&o?e+"{"+o+"}":o)+i},g={},y=t=>{if("object"==typeof t){let e="";for(let s in t)e+=s+y(t[s]);return e}return t};function x(t){let e,s,i=this||{},o=t.call?t(i.p):t;return((t,e,s,i,o)=>{var r;let a=y(t),n=g[a]||(g[a]=(t=>{let e=0,s=11;for(;e<t.length;)s=101*s+t.charCodeAt(e++)>>>0;return"go"+s})(a));if(!g[n]){let e=a!==t?t:(t=>{let e,s,i=[{}];for(;e=m.exec(t.replace(h,""));)e[4]?i.shift():e[3]?(s=e[3].replace(f," ").trim(),i.unshift(i[0][s]=i[0][s]||{})):i[0][e[1]]=e[2].replace(f," ").trim();return i[0]})(t);g[n]=b(o?{["@keyframes "+n]:e}:e,s?"":"."+n)}let l=s&&g.g?g.g:null;return s&&(g.g=g[n]),r=g[n],l?e.data=e.data.replace(l,r):-1===e.data.indexOf(r)&&(e.data=i?r+e.data:e.data+r),n})(o.unshift?o.raw?(e=[].slice.call(arguments,1),s=i.p,o.reduce((t,i,o)=>{let r=e[o];if(r&&r.call){let t=r(s),e=t&&t.props&&t.props.className||/^go/.test(t)&&t;r=e?"."+e:t&&"object"==typeof t?t.props?"":b(t,""):!1===t?"":t}return t+i+(null==r?"":r)},"")):o.reduce((t,e)=>Object.assign(t,e&&e.call?e(i.p):e),{}):o,(t=>{if("object"==typeof window){let e=(t?t.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return e.nonce=window.__nonce__,e.parentNode||(t||document.head).appendChild(e),e.firstChild}return t||p})(i.target),i.g,i.o,i.k)}x.bind({g:1});let v,_,w,C=x.bind({k:1});function O(t,e){let s=this||{};return function(){let i=arguments;function o(r,a){let n=Object.assign({},r),l=n.className||o.className;s.p=Object.assign({theme:_&&_()},n),s.o=/ *go\d+/.test(l),n.className=x.apply(s,i)+(l?" "+l:""),e&&(n.ref=a);let c=t;return t[0]&&(c=n.as||t,delete n.as),w&&c[0]&&w(n),v(c,n)}return e?e(o):o}}var N=(t,e)=>"function"==typeof t?t(e):t,j=(e=0,()=>(++e).toString()),M=()=>{if(void 0===s&&"u">typeof window){let t=matchMedia("(prefers-reduced-motion: reduce)");s=!t||t.matches}return s},E="default",L=(t,e)=>{let{toastLimit:s}=t.settings;switch(e.type){case 0:return{...t,toasts:[e.toast,...t.toasts].slice(0,s)};case 1:return{...t,toasts:t.toasts.map(t=>t.id===e.toast.id?{...t,...e.toast}:t)};case 2:let{toast:i}=e;return L(t,{type:+!!t.toasts.find(t=>t.id===i.id),toast:i});case 3:let{toastId:o}=e;return{...t,toasts:t.toasts.map(t=>t.id===o||void 0===o?{...t,dismissed:!0,visible:!1}:t)};case 4:return void 0===e.toastId?{...t,toasts:[]}:{...t,toasts:t.toasts.filter(t=>t.id!==e.toastId)};case 5:return{...t,pausedAt:e.time};case 6:let r=e.time-(t.pausedAt||0);return{...t,pausedAt:void 0,toasts:t.toasts.map(t=>({...t,pauseDuration:t.pauseDuration+r}))}}},k=[],$={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},R={},S=(t,e=E)=>{R[e]=L(R[e]||$,t),k.forEach(([t,s])=>{t===e&&s(R[e])})},A=t=>Object.keys(R).forEach(e=>S(t,e)),q=(t=E)=>e=>{S(e,t)},K=t=>(e,s)=>{let i,o=((t,e="blank",s)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:e,ariaProps:{role:"status","aria-live":"polite"},message:t,pauseDuration:0,...s,id:(null==s?void 0:s.id)||j()}))(e,t,s);return q(o.toasterId||(i=o.id,Object.keys(R).find(t=>R[t].toasts.some(t=>t.id===i))))({type:2,toast:o}),o.id},I=(t,e)=>K("blank")(t,e);I.error=K("error"),I.success=K("success"),I.loading=K("loading"),I.custom=K("custom"),I.dismiss=(t,e)=>{let s={type:3,toastId:t};e?q(e)(s):A(s)},I.dismissAll=t=>I.dismiss(void 0,t),I.remove=(t,e)=>{let s={type:4,toastId:t};e?q(e)(s):A(s)},I.removeAll=t=>I.remove(void 0,t),I.promise=(t,e,s)=>{let i=I.loading(e.loading,{...s,...null==s?void 0:s.loading});return"function"==typeof t&&(t=t()),t.then(t=>{let o=e.success?N(e.success,t):void 0;return o?I.success(o,{id:i,...s,...null==s?void 0:s.success}):I.dismiss(i),t}).catch(t=>{let o=e.error?N(e.error,t):void 0;o?I.error(o,{id:i,...s,...null==s?void 0:s.error}):I.dismiss(i)}),t};var z=C`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,F=C`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,D=C`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,T=O("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${t=>t.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${z} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${F} 0.15s ease-out forwards;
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
    animation: ${D} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,P=C`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,U=O("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${t=>t.secondary||"#e0e0e0"};
  border-right-color: ${t=>t.primary||"#616161"};
  animation: ${P} 1s linear infinite;
`,B=C`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,Q=C`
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
}`,H=O("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${t=>t.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${B} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${Q} 0.2s ease-out forwards;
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
`,V=O("div")`
  position: absolute;
`,Y=O("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,Z=C`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,G=O("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${Z} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,J=({toast:t})=>{let{icon:e,type:s,iconTheme:i}=t;return void 0!==e?"string"==typeof e?o.createElement(G,null,e):e:"blank"===s?null:o.createElement(Y,null,o.createElement(U,{...i}),"loading"!==s&&o.createElement(V,null,"error"===s?o.createElement(T,{...i}):o.createElement(H,{...i})))},W=O("div")`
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
`,X=O("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`;o.memo(({toast:t,position:e,style:s,children:i})=>{let r=t.height?((t,e)=>{let s=t.includes("top")?1:-1,[i,o]=M()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[`
0% {transform: translate3d(0,${-200*s}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*s}%,-1px) scale(.6); opacity:0;}
`];return{animation:e?`${C(i)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${C(o)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}})(t.position||e||"top-center",t.visible):{opacity:0},a=o.createElement(J,{toast:t}),n=o.createElement(X,{...t.ariaProps},N(t.message,t));return o.createElement(W,{className:t.className,style:{...r,...s,...t.style}},"function"==typeof i?i({icon:a,message:n}):o.createElement(o.Fragment,null,a,n))}),i=o.createElement,b.p=void 0,v=i,_=void 0,w=void 0,x`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,t.s(["default",()=>I],5766)},3425,t=>{t.v({button:"NoteList-module__LCs_aq__button",content:"NoteList-module__LCs_aq__content",footer:"NoteList-module__LCs_aq__footer",link:"NoteList-module__LCs_aq__link",list:"NoteList-module__LCs_aq__list",listItem:"NoteList-module__LCs_aq__listItem",tag:"NoteList-module__LCs_aq__tag",title:"NoteList-module__LCs_aq__title"})},46430,t=>{"use strict";var e=t.i(43476),s=t.i(932),i=t.i(54616),o=t.i(12598),r=t.i(3425),a=t.i(5766),n=t.i(54858),l=t.i(22016);function c(t){let c,d,p,m,h=(0,s.c)(13),{notes:f}=t,b=(0,o.useQueryClient)();h[0]!==b?(c={mutationFn:n.deleteNote,onSuccess:()=>{a.default.success("Note deleted"),b.invalidateQueries({queryKey:["notes"]})},onError:u},h[0]=b,h[1]=c):c=h[1];let g=(0,i.useMutation)(c);h[2]!==g?(d=t=>{g.mutate(t)},h[2]=g,h[3]=d):d=h[3];let y=d;if(h[4]!==y||h[5]!==g||h[6]!==f){let t;h[8]!==y||h[9]!==g?(t=t=>(0,e.jsxs)("li",{className:r.default.listItem,children:[(0,e.jsx)("h2",{className:r.default.title,children:t.title}),(0,e.jsx)("p",{className:r.default.content,children:t.content}),(0,e.jsxs)("div",{className:r.default.footer,children:[(0,e.jsx)("span",{className:r.default.tag,children:t.tag}),(0,e.jsx)(l.default,{href:`/notes/${t.id}`,className:r.default.link,children:"View"}),(0,e.jsx)("button",{onClick:()=>y(t.id),className:r.default.button,disabled:g.isPending,children:"Delete"})]})]},t.id),h[8]=y,h[9]=g,h[10]=t):t=h[10],p=f.map(t),h[4]=y,h[5]=g,h[6]=f,h[7]=p}else p=h[7];return h[11]!==p?(m=(0,e.jsx)(e.Fragment,{children:(0,e.jsx)("ul",{className:r.default.list,children:p})}),h[11]=p,h[12]=m):m=h[12],m}function u(){a.default.error("Failed to delete note")}t.s(["default",()=>c])}]);