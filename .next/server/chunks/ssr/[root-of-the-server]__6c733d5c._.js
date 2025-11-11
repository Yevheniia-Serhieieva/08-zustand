module.exports=[24361,(a,b,c)=>{b.exports=a.x("util",()=>require("util"))},14747,(a,b,c)=>{b.exports=a.x("path",()=>require("path"))},69522,a=>{a.v({text:"loading-module__PBh0PW__text"})},74532,a=>{"use strict";var b=a.i(87924),c=a.i(69522);function d(){return(0,b.jsx)(b.Fragment,{children:(0,b.jsx)("p",{className:c.default.text,children:"Loading, please wait..."})})}a.s(["default",()=>d])},70025,6704,a=>{"use strict";let b,c;var d,e=a.i(72131),f=a.i(12794),g=a.i(18544),h=a.i(33791),i=a.i(42871),j=class extends h.Subscribable{#a;#b=void 0;#c;#d;constructor(a,b){super(),this.#a=a,this.setOptions(b),this.bindMethods(),this.#e()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(a){let b=this.options;this.options=this.#a.defaultMutationOptions(a),(0,i.shallowEqualObjects)(this.options,b)||this.#a.getMutationCache().notify({type:"observerOptionsUpdated",mutation:this.#c,observer:this}),b?.mutationKey&&this.options.mutationKey&&(0,i.hashKey)(b.mutationKey)!==(0,i.hashKey)(this.options.mutationKey)?this.reset():this.#c?.state.status==="pending"&&this.#c.setOptions(this.options)}onUnsubscribe(){this.hasListeners()||this.#c?.removeObserver(this)}onMutationUpdate(a){this.#e(),this.#f(a)}getCurrentResult(){return this.#b}reset(){this.#c?.removeObserver(this),this.#c=void 0,this.#e(),this.#f()}mutate(a,b){return this.#d=b,this.#c?.removeObserver(this),this.#c=this.#a.getMutationCache().build(this.#a,this.options),this.#c.addObserver(this),this.#c.execute(a)}#e(){let a=this.#c?.state??(0,f.getDefaultState)();this.#b={...a,isPending:"pending"===a.status,isSuccess:"success"===a.status,isError:"error"===a.status,isIdle:"idle"===a.status,mutate:this.mutate,reset:this.reset}}#f(a){g.notifyManager.batch(()=>{if(this.#d&&this.hasListeners()){let b=this.#b.variables,c=this.#b.context,d={client:this.#a,meta:this.options.meta,mutationKey:this.options.mutationKey};a?.type==="success"?(this.#d.onSuccess?.(a.data,b,c,d),this.#d.onSettled?.(a.data,null,b,c,d)):a?.type==="error"&&(this.#d.onError?.(a.error,b,c,d),this.#d.onSettled?.(void 0,a.error,b,c,d))}this.listeners.forEach(a=>{a(this.#b)})})}},k=a.i(37927);function l(a,b){let c=(0,k.useQueryClient)(b),[d]=e.useState(()=>new j(c,a));e.useEffect(()=>{d.setOptions(a)},[d,a]);let f=e.useSyncExternalStore(e.useCallback(a=>d.subscribe(g.notifyManager.batchCalls(a)),[d]),()=>d.getCurrentResult(),()=>d.getCurrentResult()),h=e.useCallback((a,b)=>{d.mutate(a,b).catch(i.noop)},[d]);if(f.error&&(0,i.shouldThrowError)(d.options.throwOnError,[f.error]))throw f.error;return{...f,mutate:h,mutateAsync:f.mutate}}a.s(["useMutation",()=>l],70025);let m={data:""},n=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,o=/\/\*[^]*?\*\/|  +/g,p=/\n+/g,q=(a,b)=>{let c="",d="",e="";for(let f in a){let g=a[f];"@"==f[0]?"i"==f[1]?c=f+" "+g+";":d+="f"==f[1]?q(g,f):f+"{"+q(g,"k"==f[1]?"":b)+"}":"object"==typeof g?d+=q(g,b?b.replace(/([^,])+/g,a=>f.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,b=>/&/.test(b)?b.replace(/&/g,a):a?a+" "+b:b)):f):null!=g&&(f=/^--/.test(f)?f:f.replace(/[A-Z]/g,"-$&").toLowerCase(),e+=q.p?q.p(f,g):f+":"+g+";")}return c+(b&&e?b+"{"+e+"}":e)+d},r={},s=a=>{if("object"==typeof a){let b="";for(let c in a)b+=c+s(a[c]);return b}return a};function t(a){let b,c,d=this||{},e=a.call?a(d.p):a;return((a,b,c,d,e)=>{var f;let g=s(a),h=r[g]||(r[g]=(a=>{let b=0,c=11;for(;b<a.length;)c=101*c+a.charCodeAt(b++)>>>0;return"go"+c})(g));if(!r[h]){let b=g!==a?a:(a=>{let b,c,d=[{}];for(;b=n.exec(a.replace(o,""));)b[4]?d.shift():b[3]?(c=b[3].replace(p," ").trim(),d.unshift(d[0][c]=d[0][c]||{})):d[0][b[1]]=b[2].replace(p," ").trim();return d[0]})(a);r[h]=q(e?{["@keyframes "+h]:b}:b,c?"":"."+h)}let i=c&&r.g?r.g:null;return c&&(r.g=r[h]),f=r[h],i?b.data=b.data.replace(i,f):-1===b.data.indexOf(f)&&(b.data=d?f+b.data:b.data+f),h})(e.unshift?e.raw?(b=[].slice.call(arguments,1),c=d.p,e.reduce((a,d,e)=>{let f=b[e];if(f&&f.call){let a=f(c),b=a&&a.props&&a.props.className||/^go/.test(a)&&a;f=b?"."+b:a&&"object"==typeof a?a.props?"":q(a,""):!1===a?"":a}return a+d+(null==f?"":f)},"")):e.reduce((a,b)=>Object.assign(a,b&&b.call?b(d.p):b),{}):e,d.target||m,d.g,d.o,d.k)}t.bind({g:1});let u,v,w,x=t.bind({k:1});function y(a,b){let c=this||{};return function(){let d=arguments;function e(f,g){let h=Object.assign({},f),i=h.className||e.className;c.p=Object.assign({theme:v&&v()},h),c.o=/ *go\d+/.test(i),h.className=t.apply(c,d)+(i?" "+i:""),b&&(h.ref=g);let j=a;return a[0]&&(j=h.as||a,delete h.as),w&&j[0]&&w(h),u(j,h)}return b?b(e):e}}var z=(a,b)=>"function"==typeof a?a(b):a,A=(b=0,()=>(++b).toString()),B="default",C=(a,b)=>{let{toastLimit:c}=a.settings;switch(b.type){case 0:return{...a,toasts:[b.toast,...a.toasts].slice(0,c)};case 1:return{...a,toasts:a.toasts.map(a=>a.id===b.toast.id?{...a,...b.toast}:a)};case 2:let{toast:d}=b;return C(a,{type:+!!a.toasts.find(a=>a.id===d.id),toast:d});case 3:let{toastId:e}=b;return{...a,toasts:a.toasts.map(a=>a.id===e||void 0===e?{...a,dismissed:!0,visible:!1}:a)};case 4:return void 0===b.toastId?{...a,toasts:[]}:{...a,toasts:a.toasts.filter(a=>a.id!==b.toastId)};case 5:return{...a,pausedAt:b.time};case 6:let f=b.time-(a.pausedAt||0);return{...a,pausedAt:void 0,toasts:a.toasts.map(a=>({...a,pauseDuration:a.pauseDuration+f}))}}},D=[],E={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},F={},G=(a,b=B)=>{F[b]=C(F[b]||E,a),D.forEach(([a,c])=>{a===b&&c(F[b])})},H=a=>Object.keys(F).forEach(b=>G(a,b)),I=(a=B)=>b=>{G(b,a)},J=a=>(b,c)=>{let d,e=((a,b="blank",c)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:b,ariaProps:{role:"status","aria-live":"polite"},message:a,pauseDuration:0,...c,id:(null==c?void 0:c.id)||A()}))(b,a,c);return I(e.toasterId||(d=e.id,Object.keys(F).find(a=>F[a].toasts.some(a=>a.id===d))))({type:2,toast:e}),e.id},K=(a,b)=>J("blank")(a,b);K.error=J("error"),K.success=J("success"),K.loading=J("loading"),K.custom=J("custom"),K.dismiss=(a,b)=>{let c={type:3,toastId:a};b?I(b)(c):H(c)},K.dismissAll=a=>K.dismiss(void 0,a),K.remove=(a,b)=>{let c={type:4,toastId:a};b?I(b)(c):H(c)},K.removeAll=a=>K.remove(void 0,a),K.promise=(a,b,c)=>{let d=K.loading(b.loading,{...c,...null==c?void 0:c.loading});return"function"==typeof a&&(a=a()),a.then(a=>{let e=b.success?z(b.success,a):void 0;return e?K.success(e,{id:d,...c,...null==c?void 0:c.success}):K.dismiss(d),a}).catch(a=>{let e=b.error?z(b.error,a):void 0;e?K.error(e,{id:d,...c,...null==c?void 0:c.error}):K.dismiss(d)}),a};var L=x`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,M=x`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,N=x`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,O=y("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${a=>a.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${L} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${M} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${a=>a.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${N} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,P=x`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,Q=y("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${a=>a.secondary||"#e0e0e0"};
  border-right-color: ${a=>a.primary||"#616161"};
  animation: ${P} 1s linear infinite;
`,R=x`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,S=x`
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
}`,T=y("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${a=>a.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${R} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${S} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${a=>a.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,U=y("div")`
  position: absolute;
`,V=y("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,W=x`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,X=y("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${W} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,Y=({toast:a})=>{let{icon:b,type:c,iconTheme:d}=a;return void 0!==b?"string"==typeof b?e.createElement(X,null,b):b:"blank"===c?null:e.createElement(V,null,e.createElement(Q,{...d}),"loading"!==c&&e.createElement(U,null,"error"===c?e.createElement(O,{...d}):e.createElement(T,{...d})))},Z=y("div")`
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
`,$=y("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`;e.memo(({toast:a,position:b,style:d,children:f})=>{let g=a.height?((a,b)=>{let d=a.includes("top")?1:-1,[e,f]=c?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[`
0% {transform: translate3d(0,${-200*d}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*d}%,-1px) scale(.6); opacity:0;}
`];return{animation:b?`${x(e)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${x(f)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}})(a.position||b||"top-center",a.visible):{opacity:0},h=e.createElement(Y,{toast:a}),i=e.createElement($,{...a.ariaProps},z(a.message,a));return e.createElement(Z,{className:a.className,style:{...g,...d,...a.style}},"function"==typeof f?f({icon:h,message:i}):e.createElement(e.Fragment,null,h,i))}),d=e.createElement,q.p=void 0,u=d,v=void 0,w=void 0,t`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,a.s(["default",()=>K],6704)},40865,a=>{a.v({button:"NoteList-module__LCs_aq__button",content:"NoteList-module__LCs_aq__content",footer:"NoteList-module__LCs_aq__footer",link:"NoteList-module__LCs_aq__link",list:"NoteList-module__LCs_aq__list",listItem:"NoteList-module__LCs_aq__listItem",tag:"NoteList-module__LCs_aq__tag",title:"NoteList-module__LCs_aq__title"})},50680,a=>{"use strict";var b=a.i(87924),c=a.i(70025),d=a.i(37927),e=a.i(40865),f=a.i(6704),g=a.i(53250),h=a.i(38246);function i({notes:a}){let i=(0,d.useQueryClient)(),j=(0,c.useMutation)({mutationFn:g.deleteNote,onSuccess:()=>{f.default.success("Note deleted"),i.invalidateQueries({queryKey:["notes"]})},onError:()=>{f.default.error("Failed to delete note")}});return(0,b.jsx)(b.Fragment,{children:(0,b.jsx)("ul",{className:e.default.list,children:a.map(a=>(0,b.jsxs)("li",{className:e.default.listItem,children:[(0,b.jsx)("h2",{className:e.default.title,children:a.title}),(0,b.jsx)("p",{className:e.default.content,children:a.content}),(0,b.jsxs)("div",{className:e.default.footer,children:[(0,b.jsx)("span",{className:e.default.tag,children:a.tag}),(0,b.jsx)(h.default,{href:`/notes/${a.id}`,className:e.default.link,children:"View"}),(0,b.jsx)("button",{onClick:()=>{var b;return b=a.id,void j.mutate(b)},className:e.default.button,disabled:j.isPending,children:"Delete"})]})]},a.id))})})}a.s(["default",()=>i])}];

//# sourceMappingURL=%5Broot-of-the-server%5D__6c733d5c._.js.map