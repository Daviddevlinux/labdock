var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,a)=>(a=n==null?{}:e(i(n)),s(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var ee=Array.isArray;function S(){}var C={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function te(e,t){return T(e.type,t,e.props)}function ne(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function re(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ie=/\/+/g;function ae(e,t){return typeof e==`object`&&e&&e.key!=null?re(``+e.key):t.toString(36)}function oe(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(S,S):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function se(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,se(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ae(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(ie,`$&/`)+`/`),se(o,r,i,``,function(e){return e})):o!=null&&(ne(o)&&(o=te(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ie,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ae(a,u),c+=se(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ae(a,u++),c+=se(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return se(oe(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ce(e,t,n){if(e==null)return e;var r=[],i=0;return se(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function le(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var E=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},D={map:ce,forEach:function(e,t,n){ce(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ce(e,function(){t++}),t},toArray:function(e){return ce(e,function(e){return e})||[]},only:function(e){if(!ne(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=D,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!w.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)w.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ne,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:le}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=C.T,n={};C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(S,E)}catch(e){E(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}},e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.2.6`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,ee||(ee=!0,ne());else{var t=n(l);t!==null&&ae(x,t.startTime-e)}}var ee=!1,S=-1,C=5,w=-1;function T(){return g?!0:!(e.unstable_now()-w<C)}function te(){if(g=!1,ee){var t=e.unstable_now();w=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(S),S=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&T());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ae(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ne():ee=!1}}}var ne;if(typeof y==`function`)ne=function(){y(te)};else if(typeof MessageChannel<`u`){var re=new MessageChannel,ie=re.port2;re.port1.onmessage=te,ne=function(){ie.postMessage(null)}}else ne=function(){_(te,0)};function ae(t,n){S=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):C=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(S),S=-1):h=!0,ae(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,ne()))),r},e.unstable_shouldYield=T,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`)if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.6`})),m=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),ee=Symbol.for(`react.consumer`),S=Symbol.for(`react.context`),C=Symbol.for(`react.forward_ref`),w=Symbol.for(`react.suspense`),T=Symbol.for(`react.suspense_list`),te=Symbol.for(`react.memo`),ne=Symbol.for(`react.lazy`),re=Symbol.for(`react.activity`),ie=Symbol.for(`react.memo_cache_sentinel`),ae=Symbol.iterator;function oe(e){return typeof e!=`object`||!e?null:(e=ae&&e[ae]||e[`@@iterator`],typeof e==`function`?e:null)}var se=Symbol.for(`react.client.reference`);function ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case w:return`Suspense`;case T:return`SuspenseList`;case re:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case S:return e.displayName||`Context`;case ee:return(e._context.displayName||`Context`)+`.Consumer`;case C:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case te:return t=e.displayName||null,t===null?ce(e.type)||`Memo`:t;case ne:t=e._payload,e=e._init;try{return ce(e(t))}catch{}}return null}var le=Array.isArray,E=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,D=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ue={pending:!1,data:null,method:null,action:null},de=[],fe=-1;function pe(e){return{current:e}}function me(e){0>fe||(e.current=de[fe],de[fe]=null,fe--)}function O(e,t){fe++,de[fe]=e.current,e.current=t}var he=pe(null),ge=pe(null),_e=pe(null),ve=pe(null);function ye(e,t){switch(O(_e,t),O(ge,e),O(he,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}me(he),O(he,e)}function be(){me(he),me(ge),me(_e)}function xe(e){e.memoizedState!==null&&O(ve,e);var t=he.current,n=Hd(t,e.type);t!==n&&(O(ge,e),O(he,n))}function Se(e){ge.current===e&&(me(he),me(ge)),ve.current===e&&(me(ve),Qf._currentValue=ue)}var Ce,we;function Te(e){if(Ce===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ce=t&&t[1]||``,we=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ce+e+we}var Ee=!1;function De(e,t){if(!e||Ee)return``;Ee=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,`props`,{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,`name`,{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ee=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Te(n):``}function Oe(e,t){switch(e.tag){case 26:case 27:case 5:return Te(e.type);case 16:return Te(`Lazy`);case 13:return e.child!==t&&t!==null?Te(`Suspense Fallback`):Te(`Suspense`);case 19:return Te(`SuspenseList`);case 0:case 15:return De(e.type,!1);case 11:return De(e.type.render,!1);case 1:return De(e.type,!0);case 31:return Te(`Activity`);default:return``}}function ke(e){try{var t=``,n=null;do t+=Oe(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ae=Object.prototype.hasOwnProperty,je=t.unstable_scheduleCallback,Me=t.unstable_cancelCallback,Ne=t.unstable_shouldYield,Pe=t.unstable_requestPaint,Fe=t.unstable_now,Ie=t.unstable_getCurrentPriorityLevel,Le=t.unstable_ImmediatePriority,Re=t.unstable_UserBlockingPriority,ze=t.unstable_NormalPriority,Be=t.unstable_LowPriority,Ve=t.unstable_IdlePriority,He=t.log,Ue=t.unstable_setDisableYieldValue,We=null,Ge=null;function Ke(e){if(typeof He==`function`&&Ue(e),Ge&&typeof Ge.setStrictMode==`function`)try{Ge.setStrictMode(We,e)}catch{}}var qe=Math.clz32?Math.clz32:Xe,Je=Math.log,Ye=Math.LN2;function Xe(e){return e>>>=0,e===0?32:31-(Je(e)/Ye|0)|0}var Ze=256,Qe=262144,$e=4194304;function et(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function tt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=et(n))):i=et(o):i=et(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=et(n))):i=et(o)):i=et(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function nt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function rt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function it(){var e=$e;return $e<<=1,!($e&62914560)&&($e=4194304),e}function at(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ot(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function st(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-qe(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-qe(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function lt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-qe(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ut(e,t){var n=t&-t;return n=n&42?1:dt(n),(n&(e.suspendedLanes|t))===0?n:0}function dt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ft(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function pt(){var e=D.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function mt(e,t){var n=D.p;try{return D.p=e,t()}finally{D.p=n}}var ht=Math.random().toString(36).slice(2),k=`__reactFiber$`+ht,gt=`__reactProps$`+ht,_t=`__reactContainer$`+ht,vt=`__reactEvents$`+ht,yt=`__reactListeners$`+ht,bt=`__reactHandles$`+ht,xt=`__reactResources$`+ht,St=`__reactMarker$`+ht;function Ct(e){delete e[k],delete e[gt],delete e[vt],delete e[yt],delete e[bt]}function wt(e){var t=e[k];if(t)return t;for(var n=e.parentNode;n;){if(t=n[_t]||n[k]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[k])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function Tt(e){if(e=e[k]||e[_t]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Et(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Dt(e){var t=e[xt];return t||=e[xt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Ot(e){e[St]=!0}var kt=new Set,At={};function jt(e,t){Mt(e,t),Mt(e+`Capture`,t)}function Mt(e,t){for(At[e]=t,e=0;e<t.length;e++)kt.add(t[e])}var Nt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Pt={},Ft={};function It(e){return Ae.call(Ft,e)?!0:Ae.call(Pt,e)?!1:Nt.test(e)?Ft[e]=!0:(Pt[e]=!0,!1)}function Lt(e,t,n){if(It(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}function Rt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function zt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Bt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Vt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Ht(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ut(e){if(!e._valueTracker){var t=Vt(e)?`checked`:`value`;e._valueTracker=Ht(e,t,``+e[t])}}function Wt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Vt(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function Gt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var Kt=/[\n"\\]/g;function qt(e){return e.replace(Kt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Jt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Bt(t)):e.value!==``+Bt(t)&&(e.value=``+Bt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Xt(e,o,Bt(n)):Xt(e,o,Bt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Bt(s):e.removeAttribute(`name`)}function Yt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Ut(e);return}n=n==null?``:``+Bt(n),t=t==null?n:``+Bt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Ut(e)}function Xt(e,t,n){t===`number`&&Gt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Zt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Bt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Qt(e,t,n){if(t!=null&&(t=``+Bt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Bt(n)}function $t(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(le(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Bt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Ut(e)}function en(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var tn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function nn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||tn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function rn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&nn(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&nn(e,o,t[o])}function an(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var on=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),sn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function cn(e){return sn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function ln(){}var un=null;function dn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var fn=null,pn=null;function mn(e){var t=Tt(e);if(t&&(e=t.stateNode)){var n=e[gt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Jt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+qt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[gt]||null;if(!a)throw Error(i(90));Jt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Wt(r)}break a;case`textarea`:Qt(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Zt(e,!!n.multiple,t,!1)}}}var hn=!1;function gn(e,t,n){if(hn)return e(t,n);hn=!0;try{return e(t)}finally{if(hn=!1,(fn!==null||pn!==null)&&(bu(),fn&&(t=fn,e=pn,pn=fn=null,mn(t),e)))for(t=0;t<e.length;t++)mn(e[t])}}function _n(e,t){var n=e.stateNode;if(n===null)return null;var r=n[gt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var vn=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),yn=!1;if(vn)try{var bn={};Object.defineProperty(bn,`passive`,{get:function(){yn=!0}}),window.addEventListener(`test`,bn,bn),window.removeEventListener(`test`,bn,bn)}catch{yn=!1}var xn=null,Sn=null,Cn=null;function wn(){if(Cn)return Cn;var e,t=Sn,n=t.length,r,i=`value`in xn?xn.value:xn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Cn=i.slice(e,1<r?1-r:void 0)}function Tn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function En(){return!0}function Dn(){return!1}function On(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?En:Dn,this.isPropagationStopped=Dn,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=En)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=En)},persist:function(){},isPersistent:En}),t}var kn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},An=On(kn),A=h({},kn,{view:0,detail:0}),jn=On(A),Mn,Nn,Pn,Fn=h({},A,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Pn&&(Pn&&e.type===`mousemove`?(Mn=e.screenX-Pn.screenX,Nn=e.screenY-Pn.screenY):Nn=Mn=0,Pn=e),Mn)},movementY:function(e){return`movementY`in e?e.movementY:Nn}}),In=On(Fn),Ln=On(h({},Fn,{dataTransfer:0})),Rn=On(h({},A,{relatedTarget:0})),zn=On(h({},kn,{animationName:0,elapsedTime:0,pseudoElement:0})),Bn=On(h({},kn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Vn=On(h({},kn,{data:0})),Hn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Un={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Wn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Gn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Wn[e])?!!t[e]:!1}function Kn(){return Gn}var qn=On(h({},A,{key:function(e){if(e.key){var t=Hn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Tn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Un[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kn,charCode:function(e){return e.type===`keypress`?Tn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Tn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Jn=On(h({},Fn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Yn=On(h({},A,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kn})),Xn=On(h({},kn,{propertyName:0,elapsedTime:0,pseudoElement:0})),Zn=On(h({},Fn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Qn=On(h({},kn,{newState:0,oldState:0})),j=[9,13,27,32],$n=vn&&`CompositionEvent`in window,er=null;vn&&`documentMode`in document&&(er=document.documentMode);var tr=vn&&`TextEvent`in window&&!er,nr=vn&&(!$n||er&&8<er&&11>=er),rr=` `,ir=!1;function ar(e,t){switch(e){case`keyup`:return j.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function or(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var sr=!1;function cr(e,t){switch(e){case`compositionend`:return or(t);case`keypress`:return t.which===32?(ir=!0,rr):null;case`textInput`:return e=t.data,e===rr&&ir?null:e;default:return null}}function lr(e,t){if(sr)return e===`compositionend`||!$n&&ar(e,t)?(e=wn(),Cn=Sn=xn=null,sr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return nr&&t.locale!==`ko`?null:t.data;default:return null}}var ur={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function M(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!ur[e.type]:t===`textarea`}function dr(e,t,n,r){fn?pn?pn.push(r):pn=[r]:fn=r,t=Ed(t,`onChange`),0<t.length&&(n=new An(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var N=null,fr=null;function pr(e){yd(e,0)}function mr(e){if(Wt(Et(e)))return e}function hr(e,t){if(e===`change`)return t}var gr=!1;if(vn){var _r;if(vn){var vr=`oninput`in document;if(!vr){var yr=document.createElement(`div`);yr.setAttribute(`oninput`,`return;`),vr=typeof yr.oninput==`function`}_r=vr}else _r=!1;gr=_r&&(!document.documentMode||9<document.documentMode)}function br(){N&&(N.detachEvent(`onpropertychange`,xr),fr=N=null)}function xr(e){if(e.propertyName===`value`&&mr(fr)){var t=[];dr(t,fr,e,dn(e)),gn(pr,t)}}function Sr(e,t,n){e===`focusin`?(br(),N=t,fr=n,N.attachEvent(`onpropertychange`,xr)):e===`focusout`&&br()}function Cr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return mr(fr)}function wr(e,t){if(e===`click`)return mr(t)}function Tr(e,t){if(e===`input`||e===`change`)return mr(t)}function Er(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Dr=typeof Object.is==`function`?Object.is:Er;function Or(e,t){if(Dr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ae.call(t,i)||!Dr(e[i],t[i]))return!1}return!0}function kr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ar(e,t){var n=kr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=kr(n)}}function jr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?jr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Mr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Gt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Gt(e.document)}return t}function Nr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Pr=vn&&`documentMode`in document&&11>=document.documentMode,Fr=null,Ir=null,Lr=null,Rr=!1;function zr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Rr||Fr==null||Fr!==Gt(r)||(r=Fr,`selectionStart`in r&&Nr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Lr&&Or(Lr,r)||(Lr=r,r=Ed(Ir,`onSelect`),0<r.length&&(t=new An(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Fr)))}function Br(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Vr={animationend:Br(`Animation`,`AnimationEnd`),animationiteration:Br(`Animation`,`AnimationIteration`),animationstart:Br(`Animation`,`AnimationStart`),transitionrun:Br(`Transition`,`TransitionRun`),transitionstart:Br(`Transition`,`TransitionStart`),transitioncancel:Br(`Transition`,`TransitionCancel`),transitionend:Br(`Transition`,`TransitionEnd`)},Hr={},Ur={};vn&&(Ur=document.createElement(`div`).style,`AnimationEvent`in window||(delete Vr.animationend.animation,delete Vr.animationiteration.animation,delete Vr.animationstart.animation),`TransitionEvent`in window||delete Vr.transitionend.transition);function Wr(e){if(Hr[e])return Hr[e];if(!Vr[e])return e;var t=Vr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ur)return Hr[e]=t[n];return e}var Gr=Wr(`animationend`),Kr=Wr(`animationiteration`),qr=Wr(`animationstart`),Jr=Wr(`transitionrun`),Yr=Wr(`transitionstart`),Xr=Wr(`transitioncancel`),Zr=Wr(`transitionend`),Qr=new Map,$r=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);$r.push(`scrollEnd`);function ei(e,t){Qr.set(e,t),jt(t,[e])}var ti=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ni=[],ri=0,ii=0;function ai(){for(var e=ri,t=ii=ri=0;t<e;){var n=ni[t];ni[t++]=null;var r=ni[t];ni[t++]=null;var i=ni[t];ni[t++]=null;var a=ni[t];if(ni[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&li(n,i,a)}}function oi(e,t,n,r){ni[ri++]=e,ni[ri++]=t,ni[ri++]=n,ni[ri++]=r,ii|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function si(e,t,n,r){return oi(e,t,n,r),ui(e)}function ci(e,t){return oi(e,null,null,t),ui(e)}function li(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-qe(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ui(e){if(50<du)throw du=0,fu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var di={};function fi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pi(e,t,n,r){return new fi(e,t,n,r)}function mi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function hi(e,t){var n=e.alternate;return n===null?(n=pi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function gi(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function _i(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)mi(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,he.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case re:return e=pi(31,n,t,a),e.elementType=re,e.lanes=o,e;case y:return vi(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=pi(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case w:return e=pi(13,n,t,a),e.elementType=w,e.lanes=o,e;case T:return e=pi(19,n,t,a),e.elementType=T,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case S:s=10;break a;case ee:s=9;break a;case C:s=11;break a;case te:s=14;break a;case ne:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=pi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function vi(e,t,n,r){return e=pi(7,e,r,t),e.lanes=n,e}function yi(e,t,n){return e=pi(6,e,null,t),e.lanes=n,e}function bi(e){var t=pi(18,null,null,0);return t.stateNode=e,t}function xi(e,t,n){return t=pi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Si=new WeakMap;function Ci(e,t){if(typeof e==`object`&&e){var n=Si.get(e);return n===void 0?(t={value:e,source:t,stack:ke(t)},Si.set(e,t),t):n}return{value:e,source:t,stack:ke(t)}}var wi=[],Ti=0,Ei=null,Di=0,Oi=[],ki=0,Ai=null,ji=1,Mi=``;function Ni(e,t){wi[Ti++]=Di,wi[Ti++]=Ei,Ei=e,Di=t}function Pi(e,t,n){Oi[ki++]=ji,Oi[ki++]=Mi,Oi[ki++]=Ai,Ai=e;var r=ji;e=Mi;var i=32-qe(r)-1;r&=~(1<<i),n+=1;var a=32-qe(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ji=1<<32-qe(t)+i|n<<i|r,Mi=a+e}else ji=1<<a|n<<i|r,Mi=e}function Fi(e){e.return!==null&&(Ni(e,1),Pi(e,1,0))}function Ii(e){for(;e===Ei;)Ei=wi[--Ti],wi[Ti]=null,Di=wi[--Ti],wi[Ti]=null;for(;e===Ai;)Ai=Oi[--ki],Oi[ki]=null,Mi=Oi[--ki],Oi[ki]=null,ji=Oi[--ki],Oi[ki]=null}function Li(e,t){Oi[ki++]=ji,Oi[ki++]=Mi,Oi[ki++]=Ai,ji=t.id,Mi=t.overflow,Ai=e}var P=null,F=null,I=!1,L=null,Ri=!1,zi=Error(i(519));function Bi(e){throw Ki(Ci(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),zi}function Vi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[k]=e,t[gt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Yt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),$t(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=ln),t=!0):t=!1,t||Bi(e,!0)}function Hi(e){for(P=e.return;P;)switch(P.tag){case 5:case 31:case 13:Ri=!1;return;case 27:case 3:Ri=!0;return;default:P=P.return}}function Ui(e){if(e!==P)return!1;if(!I)return Hi(e),I=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!==`form`&&n!==`button`)||Ud(e.type,e.memoizedProps)),n=!n),n&&F&&Bi(e),Hi(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));F=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));F=uf(e)}else t===27?(t=F,Zd(e.type)?(e=lf,lf=null,F=e):F=t):F=P?cf(e.stateNode.nextSibling):null;return!0}function Wi(){F=P=null,I=!1}function Gi(){var e=L;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),L=null),e}function Ki(e){L===null?L=[e]:L.push(e)}var qi=pe(null),Ji=null,Yi=null;function Xi(e,t,n){O(qi,t._currentValue),t._currentValue=n}function Zi(e){e._currentValue=qi.current,me(qi)}function Qi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function $i(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Qi(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Qi(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ea(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Dr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ve.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&$i(t,e,n,r),t.flags|=262144}function ta(e){for(e=e.firstContext;e!==null;){if(!Dr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function na(e){Ji=e,Yi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ra(e){return aa(Ji,e)}function ia(e,t){return Ji===null&&na(e),aa(e,t)}function aa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Yi===null){if(e===null)throw Error(i(308));Yi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Yi=Yi.next=t;return n}var oa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},sa=t.unstable_scheduleCallback,ca=t.unstable_NormalPriority,la={$$typeof:S,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ua(){return{controller:new oa,data:new Map,refCount:0}}function da(e){e.refCount--,e.refCount===0&&sa(ca,function(){e.controller.abort()})}var fa=null,pa=0,ma=0,ha=null;function ga(e,t){if(fa===null){var n=fa=[];pa=0,ma=dd(),ha={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return pa++,t.then(_a,_a),t}function _a(){if(--pa===0&&fa!==null){ha!==null&&(ha.status=`fulfilled`);var e=fa;fa=null,ma=0,ha=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function va(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ya=E.S;E.S=function(e,t){eu=Fe(),typeof t==`object`&&t&&typeof t.then==`function`&&ga(e,t),ya!==null&&ya(e,t)};var ba=pe(null);function xa(){var e=ba.current;return e===null?K.pooledCache:e}function Sa(e,t){t===null?O(ba,ba.current):O(ba,t.pool)}function Ca(){var e=xa();return e===null?null:{parent:la._currentValue,pool:e}}var wa=Error(i(460)),Ta=Error(i(474)),Ea=Error(i(542)),Da={then:function(){}};function Oa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function ka(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(ln,ln),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Na(e),e;default:if(typeof t.status==`string`)t.then(ln,ln);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Na(e),e}throw ja=t,wa}}function Aa(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ja=e,wa):e}}var ja=null;function Ma(){if(ja===null)throw Error(i(459));var e=ja;return ja=null,e}function Na(e){if(e===wa||e===Ea)throw Error(i(483))}var Pa=null,Fa=0;function Ia(e){var t=Fa;return Fa+=1,Pa===null&&(Pa=[]),ka(Pa,e,t)}function La(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Ra(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function za(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=hi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=yi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===ne&&Aa(i)===t.type)?(t=a(t,n.props),La(t,n),t.return=e,t):(t=_i(n.type,n.key,n.props,null,e.mode,r),La(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=xi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=vi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=yi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=_i(t.type,t.key,t.props,null,e.mode,n),La(n,t),n.return=e,n;case v:return t=xi(t,e.mode,n),t.return=e,t;case ne:return t=Aa(t),f(e,t,n)}if(le(t)||oe(t))return t=vi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Ia(t),n);if(t.$$typeof===S)return f(e,ia(e,t),n);Ra(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case ne:return n=Aa(n),p(e,t,n,r)}if(le(n)||oe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Ia(n),r);if(n.$$typeof===S)return p(e,t,ia(e,n),r);Ra(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case ne:return r=Aa(r),m(e,t,n,r,i)}if(le(r)||oe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Ia(r),i);if(r.$$typeof===S)return m(e,t,n,ia(t,r),i);Ra(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),I&&Ni(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return I&&Ni(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),I&&Ni(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),I&&Ni(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return I&&Ni(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),I&&Ni(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===ne&&Aa(l)===r.type){n(e,r.sibling),c=a(r,o.props),La(c,o),c.return=e,e=c;break a}n(e,r);break}else t(e,r);r=r.sibling}o.type===y?(c=vi(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=_i(o.type,o.key,o.props,null,e.mode,c),La(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}else{n(e,r);break}else t(e,r);r=r.sibling}c=xi(o,e.mode,c),c.return=e,e=c}return s(e);case ne:return o=Aa(o),b(e,r,o,c)}if(le(o))return h(e,r,o,c);if(oe(o)){if(l=oe(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,Ia(o),c);if(o.$$typeof===S)return b(e,r,ia(e,o),c);Ra(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=yi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Fa=0;var i=b(e,t,n,r);return Pa=null,i}catch(t){if(t===wa||t===Ea)throw t;var a=pi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ba=za(!0),Va=za(!1),Ha=!1;function Ua(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Wa(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ga(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ka(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ui(e),li(e,null,n),t}return oi(e,r,t,n),ui(e)}function qa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}function Ja(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Ya=!1;function Xa(){if(Ya){var e=ha;if(e!==null)throw e}}function Za(e,t,n,r){Ya=!1;var i=e.updateQueue;Ha=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===ma&&(Ya=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:Ha=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function Qa(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function $a(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Qa(n[e],t)}var eo=pe(null),to=pe(0);function no(e,t){e=Wl,O(to,e),O(eo,t),Wl=e|t.baseLanes}function ro(){O(to,Wl),O(eo,eo.current)}function io(){Wl=to.current,me(eo),me(to)}var ao=pe(null),oo=null;function so(e){var t=e.alternate;O(R,R.current&1),O(ao,e),oo===null&&(t===null||eo.current!==null||t.memoizedState!==null)&&(oo=e)}function co(e){O(R,R.current),O(ao,e),oo===null&&(oo=e)}function lo(e){e.tag===22?(O(R,R.current),O(ao,e),oo===null&&(oo=e)):uo(e)}function uo(){O(R,R.current),O(ao,ao.current)}function fo(e){me(ao),oo===e&&(oo=null),me(R)}var R=pe(0);function po(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var mo=0,z=null,B=null,ho=null,go=!1,_o=!1,vo=!1,yo=0,bo=0,xo=null,So=0;function V(){throw Error(i(321))}function Co(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Dr(e[n],t[n]))return!1;return!0}function wo(e,t,n,r,i,a){return mo=a,z=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,E.H=e===null||e.memoizedState===null?Bs:Vs,vo=!1,a=n(r,i),vo=!1,_o&&(a=Eo(t,n,r,i)),To(e),a}function To(e){E.H=zs;var t=B!==null&&B.next!==null;if(mo=0,ho=B=z=null,go=!1,bo=0,xo=null,t)throw Error(i(300));e===null||ic||(e=e.dependencies,e!==null&&ta(e)&&(ic=!0))}function Eo(e,t,n,r){z=e;var a=0;do{if(_o&&(xo=null),bo=0,_o=!1,25<=a)throw Error(i(301));if(a+=1,ho=B=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}E.H=Hs,o=t(n,r)}while(_o);return o}function Do(){var e=E.H,t=e.useState()[0];return t=typeof t.then==`function`?No(t):t,e=e.useState()[0],(B===null?null:B.memoizedState)!==e&&(z.flags|=1024),t}function Oo(){var e=yo!==0;return yo=0,e}function ko(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Ao(e){if(go){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}go=!1}mo=0,ho=B=z=null,_o=!1,bo=yo=0,xo=null}function jo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ho===null?z.memoizedState=ho=e:ho=ho.next=e,ho}function H(){if(B===null){var e=z.alternate;e=e===null?null:e.memoizedState}else e=B.next;var t=ho===null?z.memoizedState:ho.next;if(t!==null)ho=t,B=e;else{if(e===null)throw z.alternate===null?Error(i(467)):Error(i(310));B=e,e={memoizedState:B.memoizedState,baseState:B.baseState,baseQueue:B.baseQueue,queue:B.queue,next:null},ho===null?z.memoizedState=ho=e:ho=ho.next=e}return ho}function Mo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function No(e){var t=bo;return bo+=1,xo===null&&(xo=[]),e=ka(xo,e,t),t=z,(ho===null?t.memoizedState:ho.next)===null&&(t=t.alternate,E.H=t===null||t.memoizedState===null?Bs:Vs),e}function Po(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return No(e);if(e.$$typeof===S)return ra(e)}throw Error(i(438,String(e)))}function Fo(e){var t=null,n=z.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=z.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Mo(),z.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ie;return t.index++,n}function Io(e,t){return typeof t==`function`?t(e):t}function Lo(e){return Ro(H(),B,e)}function Ro(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(mo&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ma&&(d=!0);else if((mo&p)===p){u=u.next,p===ma&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,z.lanes|=p,Gl|=p;f=u.action,vo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,z.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Dr(o,e.memoizedState)&&(ic=!0,d&&(n=ha,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function zo(e){var t=H(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Dr(o,t.memoizedState)||(ic=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Bo(e,t,n){var r=z,a=H(),o=I;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Dr((B||a).memoizedState,n);if(s&&(a.memoizedState=n,ic=!0),a=a.queue,ds(Uo.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||ho!==null&&ho.memoizedState.tag&1){if(r.flags|=2048,os(9,{destroy:void 0},Ho.bind(null,r,a,n,t),null),K===null)throw Error(i(349));o||mo&127||Vo(r,t,n)}return n}function Vo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=z.updateQueue,t===null?(t=Mo(),z.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ho(e,t,n,r){t.value=n,t.getSnapshot=r,Wo(t)&&Go(e)}function Uo(e,t,n){return n(function(){Wo(t)&&Go(e)})}function Wo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Dr(e,n)}catch{return!0}}function Go(e){var t=ci(e,2);t!==null&&hu(t,e,2)}function Ko(e){var t=jo();if(typeof e==`function`){var n=e;if(e=n(),vo){Ke(!0);try{n()}finally{Ke(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:e},t}function qo(e,t,n,r){return e.baseState=n,Ro(e,B,typeof r==`function`?r:Io)}function Jo(e,t,n,r,a){if(Is(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};E.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Yo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Yo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=E.T,o={};E.T=o;try{var s=n(i,r),c=E.S;c!==null&&c(o,s),Xo(e,t,s)}catch(n){Qo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),E.T=a}}else try{a=n(i,r),Xo(e,t,a)}catch(n){Qo(e,t,n)}}function Xo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Zo(e,t,n)},function(n){return Qo(e,t,n)}):Zo(e,t,n)}function Zo(e,t,n){t.status=`fulfilled`,t.value=n,$o(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Yo(e,n)))}function Qo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,$o(t),t=t.next;while(t!==r)}e.action=null}function $o(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function es(e,t){return t}function ts(e,t){if(I){var n=K.formState;if(n!==null){a:{var r=z;if(I){if(F){b:{for(var i=F,a=Ri;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){F=cf(i.nextSibling),r=i.data===`F!`;break a}}Bi(r)}r=!1}r&&(t=n[0])}}return n=jo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:es,lastRenderedState:t},n.queue=r,n=Ns.bind(null,z,r),r.dispatch=n,r=Ko(!1),a=Fs.bind(null,z,!1,r.queue),r=jo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Jo.bind(null,z,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ns(e){return rs(H(),B,e)}function rs(e,t,n){if(t=Ro(e,t,es)[0],e=Lo(Io)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=No(t)}catch(e){throw e===wa?Ea:e}else r=t;t=H();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(z.flags|=2048,os(9,{destroy:void 0},is.bind(null,i,n),null)),[r,a,e]}function is(e,t){e.action=t}function as(e){var t=H(),n=B;if(n!==null)return rs(t,n,e);H(),t=t.memoizedState,n=H();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function os(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=z.updateQueue,t===null&&(t=Mo(),z.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ss(){return H().memoizedState}function cs(e,t,n,r){var i=jo();z.flags|=e,i.memoizedState=os(1|t,{destroy:void 0},n,r===void 0?null:r)}function ls(e,t,n,r){var i=H();r=r===void 0?null:r;var a=i.memoizedState.inst;B!==null&&r!==null&&Co(r,B.memoizedState.deps)?i.memoizedState=os(t,a,n,r):(z.flags|=e,i.memoizedState=os(1|t,a,n,r))}function us(e,t){cs(8390656,8,e,t)}function ds(e,t){ls(2048,8,e,t)}function fs(e){z.flags|=4;var t=z.updateQueue;if(t===null)t=Mo(),z.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ps(e){var t=H().memoizedState;return fs({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function ms(e,t){return ls(4,2,e,t)}function hs(e,t){return ls(4,4,e,t)}function gs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function _s(e,t,n){n=n==null?null:n.concat([e]),ls(4,4,gs.bind(null,t,e),n)}function vs(){}function ys(e,t){var n=H();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Co(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function bs(e,t){var n=H();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Co(t,r[1]))return r[0];if(r=e(),vo){Ke(!0);try{e()}finally{Ke(!1)}}return n.memoizedState=[r,t],r}function xs(e,t,n){return n===void 0||mo&1073741824&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),z.lanes|=e,Gl|=e,n)}function Ss(e,t,n,r){return Dr(n,t)?n:eo.current===null?!(mo&42)||mo&1073741824&&!(J&261930)?(ic=!0,e.memoizedState=n):(e=mu(),z.lanes|=e,Gl|=e,t):(e=xs(e,n,r),Dr(e,t)||(ic=!0),e)}function Cs(e,t,n,r,i){var a=D.p;D.p=a!==0&&8>a?a:8;var o=E.T,s={};E.T=s,Fs(e,!1,t,n);try{var c=i(),l=E.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Ps(e,t,va(c,r),pu(e)):Ps(e,t,r,pu(e))}catch(n){Ps(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{D.p=a,o!==null&&s.types!==null&&(o.types=s.types),E.T=o}}function ws(){}function Ts(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Es(e).queue;Cs(e,a,t,ue,n===null?ws:function(){return Ds(e),n(r)})}function Es(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ue,baseState:ue,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:ue},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ds(e){var t=Es(e);t.next===null&&(t=e.alternate.memoizedState),Ps(e,t.next.queue,{},pu())}function Os(){return ra(Qf)}function ks(){return H().memoizedState}function As(){return H().memoizedState}function js(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=Ga(n);var r=Ka(t,e,n);r!==null&&(hu(r,t,n),qa(r,t,n)),t={cache:ua()},e.payload=t;return}t=t.return}}function Ms(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Is(e)?Ls(t,n):(n=si(e,t,n,r),n!==null&&(hu(n,e,r),Rs(n,t,r)))}function Ns(e,t,n){Ps(e,t,n,pu())}function Ps(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Is(e))Ls(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Dr(s,o))return oi(e,t,i,0),K===null&&ai(),!1}catch{}if(n=si(e,t,i,r),n!==null)return hu(n,e,r),Rs(n,t,r),!0}return!1}function Fs(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Is(e)){if(t)throw Error(i(479))}else t=si(e,n,r,2),t!==null&&hu(t,e,2)}function Is(e){var t=e.alternate;return e===z||t!==null&&t===z}function Ls(e,t){_o=go=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Rs(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}var zs={readContext:ra,use:Po,useCallback:V,useContext:V,useEffect:V,useImperativeHandle:V,useLayoutEffect:V,useInsertionEffect:V,useMemo:V,useReducer:V,useRef:V,useState:V,useDebugValue:V,useDeferredValue:V,useTransition:V,useSyncExternalStore:V,useId:V,useHostTransitionStatus:V,useFormState:V,useActionState:V,useOptimistic:V,useMemoCache:V,useCacheRefresh:V};zs.useEffectEvent=V;var Bs={readContext:ra,use:Po,useCallback:function(e,t){return jo().memoizedState=[e,t===void 0?null:t],e},useContext:ra,useEffect:us,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),cs(4194308,4,gs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return cs(4194308,4,e,t)},useInsertionEffect:function(e,t){cs(4,2,e,t)},useMemo:function(e,t){var n=jo();t=t===void 0?null:t;var r=e();if(vo){Ke(!0);try{e()}finally{Ke(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=jo();if(n!==void 0){var i=n(t);if(vo){Ke(!0);try{n(t)}finally{Ke(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Ms.bind(null,z,e),[r.memoizedState,e]},useRef:function(e){var t=jo();return e={current:e},t.memoizedState=e},useState:function(e){e=Ko(e);var t=e.queue,n=Ns.bind(null,z,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:vs,useDeferredValue:function(e,t){return xs(jo(),e,t)},useTransition:function(){var e=Ko(!1);return e=Cs.bind(null,z,e.queue,!0,!1),jo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=z,a=jo();if(I){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||Vo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,us(Uo.bind(null,r,o,e),[e]),r.flags|=2048,os(9,{destroy:void 0},Ho.bind(null,r,o,n,t),null),n},useId:function(){var e=jo(),t=K.identifierPrefix;if(I){var n=Mi,r=ji;n=(r&~(1<<32-qe(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=yo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=So++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Os,useFormState:ts,useActionState:ts,useOptimistic:function(e){var t=jo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Fs.bind(null,z,!0,n),n.dispatch=t,[e,t]},useMemoCache:Fo,useCacheRefresh:function(){return jo().memoizedState=js.bind(null,z)},useEffectEvent:function(e){var t=jo(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Vs={readContext:ra,use:Po,useCallback:ys,useContext:ra,useEffect:ds,useImperativeHandle:_s,useInsertionEffect:ms,useLayoutEffect:hs,useMemo:bs,useReducer:Lo,useRef:ss,useState:function(){return Lo(Io)},useDebugValue:vs,useDeferredValue:function(e,t){return Ss(H(),B.memoizedState,e,t)},useTransition:function(){var e=Lo(Io)[0],t=H().memoizedState;return[typeof e==`boolean`?e:No(e),t]},useSyncExternalStore:Bo,useId:ks,useHostTransitionStatus:Os,useFormState:ns,useActionState:ns,useOptimistic:function(e,t){return qo(H(),B,e,t)},useMemoCache:Fo,useCacheRefresh:As};Vs.useEffectEvent=ps;var Hs={readContext:ra,use:Po,useCallback:ys,useContext:ra,useEffect:ds,useImperativeHandle:_s,useInsertionEffect:ms,useLayoutEffect:hs,useMemo:bs,useReducer:zo,useRef:ss,useState:function(){return zo(Io)},useDebugValue:vs,useDeferredValue:function(e,t){var n=H();return B===null?xs(n,e,t):Ss(n,B.memoizedState,e,t)},useTransition:function(){var e=zo(Io)[0],t=H().memoizedState;return[typeof e==`boolean`?e:No(e),t]},useSyncExternalStore:Bo,useId:ks,useHostTransitionStatus:Os,useFormState:as,useActionState:as,useOptimistic:function(e,t){var n=H();return B===null?(n.baseState=e,[e,n.queue.dispatch]):qo(n,B,e,t)},useMemoCache:Fo,useCacheRefresh:As};Hs.useEffectEvent=ps;function Us(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ws={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ga(r);i.payload=t,n!=null&&(i.callback=n),t=Ka(e,i,r),t!==null&&(hu(t,e,r),qa(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=Ga(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ka(e,i,r),t!==null&&(hu(t,e,r),qa(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=Ga(n);r.tag=2,t!=null&&(r.callback=t),t=Ka(e,r,n),t!==null&&(hu(t,e,n),qa(t,e,n))}};function Gs(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Or(n,r)||!Or(i,a):!0}function Ks(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ws.enqueueReplaceState(t,t.state,null)}function qs(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Js(e){ti(e)}function Ys(e){console.error(e)}function Xs(e){ti(e)}function Zs(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Qs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function $s(e,t,n){return n=Ga(n),n.tag=3,n.payload={element:null},n.callback=function(){Zs(e,t)},n}function ec(e){return e=Ga(e),e.tag=3,e}function tc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Qs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Qs(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function nc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ea(t,n,a,!0),n=ao.current,n!==null){switch(n.tag){case 31:case 13:return oo===null?Du():n.alternate===null&&X===0&&(X=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Da?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===Da?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(I)return t=ao.current,t===null?(r!==zi&&(t=Error(i(423),{cause:r}),Ki(Ci(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ci(r,n),a=$s(e.stateNode,r,a),Ja(e,a),X!==4&&(X=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==zi&&(e=Error(i(422),{cause:r}),Ki(Ci(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ci(o,n),Xl===null?Xl=[o]:Xl.push(o),X!==4&&(X=2),t===null)return!0;r=Ci(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=$s(n.stateNode,r,e),Ja(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=ec(a),tc(a,e,n,r),Ja(n,a),!1}n=n.return}while(n!==null);return!1}var rc=Error(i(461)),ic=!1;function ac(e,t,n,r){t.child=e===null?Va(t,null,n,r):Ba(t,e.child,n,r)}function oc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return na(t),r=wo(e,t,n,o,a,i),s=Oo(),e!==null&&!ic?(ko(e,t,i),Ac(e,t,i)):(I&&s&&Fi(t),t.flags|=1,ac(e,t,r,i),t.child)}function sc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!mi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,cc(e,t,a,r,i)):(e=_i(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!jc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Or:n,n(o,r)&&e.ref===t.ref)return Ac(e,t,i)}return t.flags|=1,e=hi(a,r),e.ref=t.ref,e.return=t,t.child=e}function cc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Or(a,r)&&e.ref===t.ref)if(ic=!1,t.pendingProps=r=a,jc(e,i))e.flags&131072&&(ic=!0);else return t.lanes=e.lanes,Ac(e,t,i)}return gc(e,t,n,r,i)}function lc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return dc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Sa(t,a===null?null:a.cachePool),a===null?ro():no(t,a),lo(t);else return r=t.lanes=536870912,dc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Sa(t,null),ro(),uo(t)):(Sa(t,a.cachePool),no(t,a),uo(t),t.memoizedState=null);return ac(e,t,i,n),t.child}function uc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function dc(e,t,n,r,i){var a=xa();return a=a===null?null:{parent:la._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Sa(t,null),ro(),lo(t),e!==null&&ea(e,t,r,!0),t.childLanes=i,null}function fc(e,t){return t=Tc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function pc(e,t,n){return Ba(t,e.child,null,n),e=fc(t,t.pendingProps),e.flags|=2,fo(t),t.memoizedState=null,e}function mc(e,t,n){var r=t.pendingProps,a=(t.flags&128)!=0;if(t.flags&=-129,e===null){if(I){if(r.mode===`hidden`)return e=fc(t,r),t.lanes=536870912,uc(null,e);if(co(t),(e=F)?(e=rf(e,Ri),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ai===null?null:{id:ji,overflow:Mi},retryLane:536870912,hydrationErrors:null},n=bi(e),n.return=t,t.child=n,P=t,F=null)):e=null,e===null)throw Bi(t);return t.lanes=536870912,null}return fc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(co(t),a)if(t.flags&256)t.flags&=-257,t=pc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558));else if(ic||ea(e,t,n,!1),a=(n&e.childLanes)!==0,ic||a){if(r=K,r!==null&&(s=ut(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ci(e,s),hu(r,e,s),rc;Du(),t=pc(e,t,n)}else e=o.treeContext,F=cf(s.nextSibling),P=t,I=!0,L=null,Ri=!1,e!==null&&Li(t,e),t=fc(t,r),t.flags|=4096;return t}return e=hi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function hc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function gc(e,t,n,r,i){return na(t),n=wo(e,t,n,r,void 0,i),r=Oo(),e!==null&&!ic?(ko(e,t,i),Ac(e,t,i)):(I&&r&&Fi(t),t.flags|=1,ac(e,t,n,i),t.child)}function _c(e,t,n,r,i,a){return na(t),t.updateQueue=null,n=Eo(t,r,n,i),To(e),r=Oo(),e!==null&&!ic?(ko(e,t,a),Ac(e,t,a)):(I&&r&&Fi(t),t.flags|=1,ac(e,t,n,a),t.child)}function vc(e,t,n,r,i){if(na(t),t.stateNode===null){var a=di,o=n.contextType;typeof o==`object`&&o&&(a=ra(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Ws,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ua(t),o=n.contextType,a.context=typeof o==`object`&&o?ra(o):di,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Us(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Ws.enqueueReplaceState(a,a.state,null),Za(t,r,a,i),Xa(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=qs(n,s);a.props=c;var l=a.context,u=n.contextType;o=di,typeof u==`object`&&u&&(o=ra(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Ks(t,a,r,o),Ha=!1;var f=t.memoizedState;a.state=f,Za(t,r,a,i),Xa(),l=t.memoizedState,s||f!==l||Ha?(typeof d==`function`&&(Us(t,n,d,r),l=t.memoizedState),(c=Ha||Gs(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Wa(e,t),o=t.memoizedProps,u=qs(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=di,typeof l==`object`&&l&&(c=ra(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Ks(t,a,r,c),Ha=!1,f=t.memoizedState,a.state=f,Za(t,r,a,i),Xa();var p=t.memoizedState;o!==d||f!==p||Ha||e!==null&&e.dependencies!==null&&ta(e.dependencies)?(typeof s==`function`&&(Us(t,n,s,r),p=t.memoizedState),(u=Ha||Gs(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ta(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,hc(e,t),r=(t.flags&128)!=0,a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ba(t,e.child,null,i),t.child=Ba(t,null,n,i)):ac(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Ac(e,t,i),e}function yc(e,t,n,r){return Wi(),t.flags|=256,ac(e,t,n,r),t.child}var bc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xc(e){return{baseLanes:e,cachePool:Ca()}}function Sc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function Cc(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(R.current&2)!=0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!=0,t.flags&=-33,e===null){if(I){if(a?so(t):uo(t),(e=F)?(e=rf(e,Ri),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ai===null?null:{id:ji,overflow:Mi},retryLane:536870912,hydrationErrors:null},n=bi(e),n.return=t,t.child=n,P=t,F=null)):e=null,e===null)throw Bi(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(uo(t),a=t.mode,c=Tc({mode:`hidden`,children:c},a),r=vi(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=xc(n),r.childLanes=Sc(e,s,n),t.memoizedState=bc,uc(null,r)):(so(t),wc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(so(t),t.flags&=-257,t=Ec(e,t,n)):t.memoizedState===null?(uo(t),c=r.fallback,a=t.mode,r=Tc({mode:`visible`,children:r.children},a),c=vi(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Ba(t,e.child,null,n),r=t.child,r.memoizedState=xc(n),r.childLanes=Sc(e,s,n),t.memoizedState=bc,t=uc(null,r)):(uo(t),t.child=e.child,t.flags|=128,t=null);else if(so(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Ki({value:r,source:null,stack:null}),t=Ec(e,t,n)}else if(ic||ea(e,t,n,!1),s=(n&e.childLanes)!==0,ic||s){if(s=K,s!==null&&(r=ut(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,ci(e,r),hu(s,e,r),rc;af(c)||Du(),t=Ec(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,F=cf(c.nextSibling),P=t,I=!0,L=null,Ri=!1,e!==null&&Li(t,e),t=wc(t,r.children),t.flags|=4096);return t}return a?(uo(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=hi(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=vi(c,a,n,null),c.flags|=2):c=hi(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,uc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=xc(n):(a=c.cachePool,a===null?a=Ca():(l=la._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=Sc(e,s,n),t.memoizedState=bc,uc(e.child,r)):(so(t),n=e.child,e=n.sibling,n=hi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function wc(e,t){return t=Tc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Tc(e,t){return e=pi(22,e,null,t),e.lanes=0,e}function Ec(e,t,n){return Ba(t,e.child,null,n),e=wc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Dc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Qi(e.return,t,n)}function Oc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function kc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=R.current,s=(o&2)!=0;if(s?(o=o&1|2,t.flags|=128):o&=1,O(R,o),ac(e,t,r,n),r=I?Di:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Dc(e,n,t);else if(e.tag===19)Dc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&po(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Oc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&po(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Oc(t,!0,n,null,a,r);break;case`together`:Oc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function Ac(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ea(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=hi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=hi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function jc(e,t){return(e.lanes&t)===0?(e=e.dependencies,!!(e!==null&&ta(e))):!0}function Mc(e,t,n){switch(t.tag){case 3:ye(t,t.stateNode.containerInfo),Xi(t,la,e.memoizedState.cache),Wi();break;case 27:case 5:xe(t);break;case 4:ye(t,t.stateNode.containerInfo);break;case 10:Xi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,co(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(so(t),e=Ac(e,t,n),e===null?null:e.sibling):Cc(e,t,n):(so(t),t.flags|=128,null);so(t);break;case 19:var i=(e.flags&128)!=0;if(r=(n&t.childLanes)!==0,r||=(ea(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return kc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),O(R,R.current),r)break;return null;case 22:return t.lanes=0,lc(e,t,n,t.pendingProps);case 24:Xi(t,la,e.memoizedState.cache)}return Ac(e,t,n)}function Nc(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ic=!0;else{if(!jc(e,n)&&!(t.flags&128))return ic=!1,Mc(e,t,n);ic=!!(e.flags&131072)}else ic=!1,I&&t.flags&1048576&&Pi(t,Di,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Aa(t.elementType),t.type=e,typeof e==`function`)mi(e)?(r=qs(e,r),t.tag=1,t=vc(null,t,e,r,n)):(t.tag=0,t=gc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===C){t.tag=11,t=oc(null,t,e,r,n);break a}else if(a===te){t.tag=14,t=sc(null,t,e,r,n);break a}}throw t=ce(e)||e,Error(i(306,t,``))}}return t;case 0:return gc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=qs(r,t.pendingProps),vc(e,t,r,a,n);case 3:a:{if(ye(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Wa(e,t),Za(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Xi(t,la,r),r!==o.cache&&$i(t,[la],n,!0),Xa(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=yc(e,t,r,n);break a}else if(r!==a){a=Ci(Error(i(424)),t),Ki(a),t=yc(e,t,r,n);break a}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(F=cf(e.firstChild),P=t,I=!0,L=null,Ri=!0,n=Va(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Wi(),r===a){t=Ac(e,t,n);break a}ac(e,t,r,n)}t=t.child}return t;case 26:return hc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:I||(n=t.type,e=t.pendingProps,r=Bd(_e.current).createElement(n),r[k]=t,r[gt]=e,Pd(r,n,e),Ot(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return xe(t),e===null&&I&&(r=t.stateNode=ff(t.type,t.pendingProps,_e.current),P=t,Ri=!0,a=F,Zd(t.type)?(lf=a,F=cf(r.firstChild)):F=a),ac(e,t,t.pendingProps.children,n),hc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&I&&((a=r=F)&&(r=tf(r,t.type,t.pendingProps,Ri),r===null?a=!1:(t.stateNode=r,P=t,F=cf(r.firstChild),Ri=!1,a=!0)),a||Bi(t)),xe(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=wo(e,t,Do,null,null,n),Qf._currentValue=a),hc(e,t),ac(e,t,r,n),t.child;case 6:return e===null&&I&&((e=n=F)&&(n=nf(n,t.pendingProps,Ri),n===null?e=!1:(t.stateNode=n,P=t,F=null,e=!0)),e||Bi(t)),null;case 13:return Cc(e,t,n);case 4:return ye(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ba(t,null,r,n):ac(e,t,r,n),t.child;case 11:return oc(e,t,t.type,t.pendingProps,n);case 7:return ac(e,t,t.pendingProps,n),t.child;case 8:return ac(e,t,t.pendingProps.children,n),t.child;case 12:return ac(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Xi(t,t.type,r.value),ac(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,na(t),a=ra(a),r=r(a),t.flags|=1,ac(e,t,r,n),t.child;case 14:return sc(e,t,t.type,t.pendingProps,n);case 15:return cc(e,t,t.type,t.pendingProps,n);case 19:return kc(e,t,n);case 31:return mc(e,t,n);case 22:return lc(e,t,n,t.pendingProps);case 24:return na(t),r=ra(la),e===null?(a=xa(),a===null&&(a=K,o=ua(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Ua(t),Xi(t,la,a)):((e.lanes&n)!==0&&(Wa(e,t),Za(t,null,null,n),Xa()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Xi(t,la,r),r!==a.cache&&$i(t,[la],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Xi(t,la,r))),ac(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Pc(e){e.flags|=4}function Fc(e,t,n,r,i){if((t=(e.mode&32)!=0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw ja=Da,Ta}else e.flags&=-16777217}function Ic(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t))if(wu())e.flags|=8192;else throw ja=Da,Ta}function Lc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:it(),e.lanes|=t,Yl|=t)}function Rc(e,t){if(!I)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function U(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function zc(e,t,n){var r=t.pendingProps;switch(Ii(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return U(t),null;case 1:return U(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Zi(la),be(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ui(t)?Pc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Gi())),U(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Pc(t),o===null?(U(t),Fc(t,a,null,r,n)):(U(t),Ic(t,o))):o?o===e.memoizedState?(U(t),t.flags&=-16777217):(Pc(t),U(t),Ic(t,o)):(e=e.memoizedProps,e!==r&&Pc(t),U(t),Fc(t,a,e,r,n)),null;case 27:if(Se(t),n=_e.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),null}e=he.current,Ui(t)?Vi(t,e):(e=ff(a,r,n),t.stateNode=e,Pc(t))}return U(t),null;case 5:if(Se(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),null}if(o=he.current,Ui(t))Vi(t,o);else{var s=Bd(_e.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[k]=t,o[gt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Pc(t)}}return U(t),Fc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=_e.current,Ui(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=P,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[k]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Bi(t,!0)}else e=Bd(e).createTextNode(r),e[k]=t,t.stateNode=e}return U(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Ui(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[k]=t}else Wi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),e=!1}else n=Gi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(fo(t),t):(fo(t),null);if(t.flags&128)throw Error(i(558))}return U(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Ui(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[k]=t}else Wi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),a=!1}else a=Gi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(fo(t),t):(fo(t),null)}return fo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Lc(t,t.updateQueue),U(t),null);case 4:return be(),e===null&&Sd(t.stateNode.containerInfo),U(t),null;case 10:return Zi(t.type),U(t),null;case 19:if(me(R),r=t.memoizedState,r===null)return U(t),null;if(a=(t.flags&128)!=0,o=r.rendering,o===null)if(a)Rc(r,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=po(e),o!==null){for(t.flags|=128,Rc(r,!1),e=o.updateQueue,t.updateQueue=e,Lc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)gi(n,e),n=n.sibling;return O(R,R.current&1|2),I&&Ni(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Fe()>tu&&(t.flags|=128,a=!0,Rc(r,!1),t.lanes=4194304)}else{if(!a)if(e=po(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Lc(t,e),Rc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!I)return U(t),null}else 2*Fe()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,a=!0,Rc(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(U(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Fe(),e.sibling=null,n=R.current,O(R,a?n&1|2:n&1),I&&Ni(t,r.treeForkCount),e);case 22:case 23:return fo(t),io(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(U(t),t.subtreeFlags&6&&(t.flags|=8192)):U(t),n=t.updateQueue,n!==null&&Lc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&me(ba),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Zi(la),U(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Bc(e,t){switch(Ii(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Zi(la),be(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Se(t),null;case 31:if(t.memoizedState!==null){if(fo(t),t.alternate===null)throw Error(i(340));Wi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(fo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Wi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return me(R),null;case 4:return be(),null;case 10:return Zi(t.type),null;case 22:case 23:return fo(t),io(),e!==null&&me(ba),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Zi(la),null;case 25:return null;default:return null}}function Vc(e,t){switch(Ii(t),t.tag){case 3:Zi(la),be();break;case 26:case 27:case 5:Se(t);break;case 4:be();break;case 31:t.memoizedState!==null&&fo(t);break;case 13:fo(t);break;case 19:me(R);break;case 10:Zi(t.type);break;case 22:case 23:fo(t),io(),e!==null&&me(ba);break;case 24:Zi(la)}}function Hc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Uc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Wc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{$a(t,n)}catch(t){Z(e,e.return,t)}}}function Gc(e,t,n){n.props=qs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Kc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function qc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}function Jc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Yc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[gt]=t}catch(t){Z(e,e.return,t)}}function Xc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Zc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Xc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ln));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Qc(e,t,n),e=e.sibling;e!==null;)Qc(e,t,n),e=e.sibling}function $c(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for($c(e,t,n),e=e.sibling;e!==null;)$c(e,t,n),e=e.sibling}function el(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[k]=e,t[gt]=n}catch(t){Z(e,e.return,t)}}var tl=!1,nl=!1,rl=!1,il=typeof WeakSet==`function`?WeakSet:Set,al=null;function ol(e,t){if(e=e.containerInfo,Rd=sp,e=Mr(e),Nr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,al=t;al!==null;)if(t=al,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,al=e;else for(;al!==null;){switch(t=al,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=qs(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,al=e;break}al=t.return}}function sl(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:xl(e,n),r&4&&Hc(5,n);break;case 1:if(xl(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=qs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}r&64&&Wc(n),r&512&&Kc(n,n.return);break;case 3:if(xl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{$a(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&el(n);case 26:case 5:xl(e,n),t===null&&r&4&&Jc(n),r&512&&Kc(n,n.return);break;case 12:xl(e,n);break;case 31:xl(e,n),r&4&&fl(e,n);break;case 13:xl(e,n),r&4&&pl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||tl,!r){t=t!==null&&t.memoizedState!==null||nl,i=tl;var a=nl;tl=r,(nl=t)&&!a?Cl(e,n,(n.subtreeFlags&8772)!=0):xl(e,n),tl=i,nl=a}break;case 30:break;default:xl(e,n)}}function cl(e){var t=e.alternate;t!==null&&(e.alternate=null,cl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ct(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,ll=!1;function ul(e,t,n){for(n=n.child;n!==null;)dl(e,t,n),n=n.sibling}function dl(e,t,n){if(Ge&&typeof Ge.onCommitFiberUnmount==`function`)try{Ge.onCommitFiberUnmount(We,n)}catch{}switch(n.tag){case 26:nl||qc(n,t),ul(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:nl||qc(n,t);var r=W,i=ll;Zd(n.type)&&(W=n.stateNode,ll=!1),ul(e,t,n),pf(n.stateNode),W=r,ll=i;break;case 5:nl||qc(n,t);case 6:if(r=W,i=ll,W=null,ul(e,t,n),W=r,ll=i,W!==null)if(ll)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode)}catch(e){Z(n,t,e)}break;case 18:W!==null&&(ll?(e=W,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(W,n.stateNode));break;case 4:r=W,i=ll,W=n.stateNode.containerInfo,ll=!0,ul(e,t,n),W=r,ll=i;break;case 0:case 11:case 14:case 15:Uc(2,n,t),nl||Uc(4,n,t),ul(e,t,n);break;case 1:nl||(qc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Gc(n,t,r)),ul(e,t,n);break;case 21:ul(e,t,n);break;case 22:nl=(r=nl)||n.memoizedState!==null,ul(e,t,n),nl=r;break;default:ul(e,t,n)}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function pl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function ml(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new il),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new il),t;default:throw Error(i(435,e.tag))}}function hl(e,t){var n=ml(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function gl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){W=c.stateNode,ll=!1;break a}break;case 5:W=c.stateNode,ll=!1;break a;case 3:case 4:W=c.stateNode.containerInfo,ll=!0;break a}c=c.return}if(W===null)throw Error(i(160));dl(o,s,a),W=null,ll=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vl(t,e),t=t.sibling}var _l=null;function vl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:gl(t,e),yl(e),r&4&&(Uc(3,e,e.return),Hc(3,e),Uc(5,e,e.return));break;case 1:gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),r&64&&tl&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=_l;if(gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[St]||o[k]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[k]=e,Ot(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[k]=e,Ot(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode);else e.stateNode=If(a,r,e.memoizedProps);else o===r?r===null&&e.stateNode!==null&&Yc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),n!==null&&r&4&&Yc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),e.flags&32){a=e.stateNode;try{en(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Yc(e,a,n===null?a:n.memoizedProps)),r&1024&&(rl=!0);break;case 6:if(gl(t,e),yl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=_l,_l=gf(t.containerInfo),gl(t,e),_l=a,yl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}rl&&(rl=!1,bl(e));break;case 4:r=_l,_l=gf(e.stateNode.containerInfo),gl(t,e),yl(e),_l=r;break;case 12:gl(t,e),yl(e);break;case 31:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 13:gl(t,e),yl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=Fe()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=tl,d=nl;if(tl=u||a,nl=d||l,gl(t,e),nl=d,tl=u,yl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||tl||nl||Sl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,hl(e,n))));break;case 19:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 30:break;case 21:break;default:gl(t,e),yl(e)}}function yl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Xc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;$c(e,Zc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(en(o,``),n.flags&=-33),$c(e,Zc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Qc(e,Zc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;bl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)sl(e,t.alternate,t),t=t.sibling}function Sl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Uc(4,t,t.return),Sl(t);break;case 1:qc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Gc(t,t.return,n),Sl(t);break;case 27:pf(t.stateNode);case 26:case 5:qc(t,t.return),Sl(t);break;case 22:t.memoizedState===null&&Sl(t);break;case 30:Sl(t);break;default:Sl(t)}e=e.sibling}}function Cl(e,t,n){for(n&&=(t.subtreeFlags&8772)!=0,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Cl(i,a,n),Hc(4,a);break;case 1:if(Cl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)Qa(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Wc(a),Kc(a,a.return);break;case 27:el(a);case 26:case 5:Cl(i,a,n),n&&r===null&&o&4&&Jc(a),Kc(a,a.return);break;case 12:Cl(i,a,n);break;case 31:Cl(i,a,n),n&&o&4&&fl(i,a);break;case 13:Cl(i,a,n),n&&o&4&&pl(i,a);break;case 22:a.memoizedState===null&&Cl(i,a,n),Kc(a,a.return);break;case 30:break;default:Cl(i,a,n)}t=t.sibling}}function wl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&da(n))}function Tl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&da(e))}function El(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dl(e,t,n,r),t=t.sibling}function Dl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:El(e,t,n,r),i&2048&&Hc(9,t);break;case 1:El(e,t,n,r);break;case 3:El(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&da(e)));break;case 12:if(i&2048){El(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else El(e,t,n,r);break;case 31:El(e,t,n,r);break;case 13:El(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?El(e,t,n,r):(a._visibility|=2,Ol(e,t,n,r,(t.subtreeFlags&10256)!=0||!1)):a._visibility&2?El(e,t,n,r):kl(e,t),i&2048&&wl(o,t);break;case 24:El(e,t,n,r),i&2048&&Tl(t.alternate,t);break;default:El(e,t,n,r)}}function Ol(e,t,n,r,i){for(i&&=(t.subtreeFlags&10256)!=0||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Ol(a,o,s,c,i),Hc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Ol(a,o,s,c,i)):u._visibility&2?Ol(a,o,s,c,i):kl(a,o),i&&l&2048&&wl(o.alternate,o);break;case 24:Ol(a,o,s,c,i),i&&l&2048&&Tl(o.alternate,o);break;default:Ol(a,o,s,c,i)}t=t.sibling}}function kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:kl(n,r),i&2048&&wl(r.alternate,r);break;case 24:kl(n,r),i&2048&&Tl(r.alternate,r);break;default:kl(n,r)}t=t.sibling}}var Al=8192;function jl(e,t,n){if(e.subtreeFlags&Al)for(e=e.child;e!==null;)Ml(e,t,n),e=e.sibling}function Ml(e,t,n){switch(e.tag){case 26:jl(e,t,n),e.flags&Al&&e.memoizedState!==null&&Gf(n,_l,e.memoizedState,e.memoizedProps);break;case 5:jl(e,t,n);break;case 3:case 4:var r=_l;_l=gf(e.stateNode.containerInfo),jl(e,t,n),_l=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Al,Al=16777216,jl(e,t,n),Al=r):jl(e,t,n));break;default:jl(e,t,n)}}function Nl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Pl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fl(e),e=e.sibling}function Fl(e){switch(e.tag){case 0:case 11:case 15:Pl(e),e.flags&2048&&Uc(9,e,e.return);break;case 3:Pl(e);break;case 12:Pl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Il(e)):Pl(e);break;default:Pl(e)}}function Il(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Uc(8,t,t.return),Il(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Il(t));break;default:Il(t)}e=e.sibling}}function Ll(e,t){for(;al!==null;){var n=al;switch(n.tag){case 0:case 11:case 15:Uc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:da(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,al=r;else a:for(n=e;al!==null;){r=al;var i=r.sibling,a=r.return;if(cl(r),r===n){al=null;break a}if(i!==null){i.return=a,al=i;break a}al=a}}}var Rl={getCacheForType:function(e){var t=ra(la),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ra(la).controller.signal}},zl=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,Bl=null,Vl=!1,Hl=!1,Ul=!1,Wl=0,X=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return G&2&&J!==0?J&-J:E.T===null?pt():dd()}function mu(){if(Jl===0)if(!(J&536870912)||I){var e=Qe;Qe<<=1,!(Qe&3932160)&&(Qe=262144),Jl=e}else Jl=536870912;return e=ao.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,J,Jl,!1)),ot(e,n),(!(G&2)||e!==K)&&(e===K&&(!(G&2)&&(Kl|=n),X===4&&yu(e,J,Jl,!1)),rd(e))}function gu(e,t,n){if(G&6)throw Error(i(327));var r=!n&&(t&127)==0&&(t&e.expiredLanes)===0||nt(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Hl&&!r&&yu(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!vu(n)){a=Ou(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Ul&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,a=4;break a}o=Zl,Zl=a,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Vl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=$l+300-Fe(),10<a)){if(yu(r,t,Jl,!Vl),tt(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,`Throttled`,-0,0),a);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,null,-0,0)}}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ln},Ml(t,a,d);var m=(a&62914560)===a?$l-Fe():(a&4194048)===a?eu-Fe():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Dr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-qe(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&ct(e,n,t)}function bu(){return G&6?!0:(id(0,!1),!1)}function xu(){if(q!==null){if(Y===0)var e=q.return;else e=q,Yi=Ji=null,Ao(e),Pa=null,Fa=0,e=q;for(;e!==null;)Vc(e.alternate,e),e=e.return;q=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),K=e,q=n=hi(e.current,null),J=t,Y=0,Bl=null,Vl=!1,Hl=nt(e,t),Ul=!1,Yl=Jl=ql=Kl=Gl=X=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-qe(r),a=1<<i;t|=e[i],r&=~a}return Wl=t,ai(),n}function Cu(e,t){z=null,E.H=zs,t===wa||t===Ea?(t=Ma(),Y=3):t===Ta?(t=Ma(),Y=4):Y=t===rc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Bl=t,q===null&&(X=1,Zs(e,Ci(t,e.current)))}function wu(){var e=ao.current;return e===null?!0:(J&4194048)===J?oo===null:(J&62914560)===J||J&536870912?e===oo:!1}function Tu(){var e=E.H;return E.H=zs,e===null?zs:e}function Eu(){var e=E.A;return E.A=Rl,e}function Du(){X=4,Vl||(J&4194048)!==J&&ao.current!==null||(Hl=!0),!(Gl&134217727)&&!(Kl&134217727)||K===null||yu(K,J,Jl,!1)}function Ou(e,t,n){var r=G;G|=2;var i=Tu(),a=Eu();(K!==e||J!==t)&&(nu=null,Su(e,t)),t=!1;var o=X;a:do try{if(Y!==0&&q!==null){var s=q,c=Bl;switch(Y){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:ao.current===null&&(t=!0);var l=Y;if(Y=0,Bl=null,Pu(e,s,c,l),n&&Hl){o=0;break a}break;default:l=Y,Y=0,Bl=null,Pu(e,s,c,l)}}ku(),o=X;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,Yi=Ji=null,G=r,E.H=i,E.A=a,q===null&&(K=null,J=0,ai()),o}function ku(){for(;q!==null;)Mu(q)}function Au(e,t){var n=G;G|=2;var r=Tu(),a=Eu();K!==e||J!==t?(nu=null,tu=Fe()+500,Su(e,t)):Hl=nt(e,t);a:do try{if(Y!==0&&q!==null){t=q;var o=Bl;b:switch(Y){case 1:Y=0,Bl=null,Pu(e,t,o,1);break;case 2:case 9:if(Oa(o)){Y=0,Bl=null,Nu(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),rd(e)},o.then(t,t);break a;case 3:Y=7;break a;case 4:Y=5;break a;case 7:Oa(o)?(Y=0,Bl=null,Nu(t)):(Y=0,Bl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Wf(s):c.stateNode.complete){Y=0,Bl=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,Fu(u))}break b}}Y=0,Bl=null,Pu(e,t,o,5);break;case 6:Y=0,Bl=null,Pu(e,t,o,6);break;case 8:xu(),X=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return Yi=Ji=null,E.H=r,E.A=a,G=n,q===null?(K=null,J=0,ai(),X):0}function ju(){for(;q!==null&&!Ne();)Mu(q)}function Mu(e){var t=Nc(e.alternate,e,Wl);e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=_c(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=_c(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:Ao(t);default:Vc(n,t),t=q=gi(t,Wl),t=Nc(n,t,Wl)}e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Pu(e,t,n,r){Yi=Ji=null,Ao(t),Pa=null,Fa=0;var i=t.return;try{if(nc(e,i,t,n,J)){X=1,Zs(e,Ci(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;X=1,Zs(e,Ci(n,e.current)),q=null;return}t.flags&32768?(I||r===1?e=!0:Hl||J&536870912?e=!1:(Vl=e=!0,(r===2||r===9||r===3||r===6)&&(r=ao.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Vl);return}e=t.return;var n=zc(t.alternate,t,Wl);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);X===0&&(X=5)}function Iu(e,t){do{var n=Bc(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);X=6,q=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=ii,st(e,n,o,s,c,l),e===K&&(q=K=null,J=0),ou=t,au=e,su=n,cu=o,lu=a,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(ze,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(t.flags&13878)!=0,t.subtreeFlags&13878||r){r=E.T,E.T=null,a=D.p,D.p=2,s=G,G|=4;try{ol(e,t,n)}finally{G=s,D.p=a,E.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=(t.flags&13878)!=0;if(t.subtreeFlags&13878||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=G;G|=4;try{vl(t,e);var a=zd,o=Mr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&jr(s.ownerDocument.documentElement,s)){if(c!==null&&Nr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Ar(s,h),v=Ar(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{G=i,D.p=r,E.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=(t.flags&8772)!=0;if(t.subtreeFlags&8772||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=G;G|=4;try{sl(e,t.alternate,t)}finally{G=i,D.p=r,E.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Pe();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),ft(n),t=t.stateNode,Ge&&typeof Ge.onCommitFiberRoot==`function`)try{Ge.onCommitFiberRoot(We,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=E.T,i=D.p,D.p=2,E.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{E.T=t,D.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,da(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=ft(su),r=E.T,a=D.p;try{D.p=32>n?32:n,E.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,G&6)throw Error(i(331));var c=G;if(G|=4,Fl(o.current),Dl(o,o.current,s,n),G=c,id(0,!1),Ge&&typeof Ge.onPostCommitFiberRoot==`function`)try{Ge.onPostCommitFiberRoot(We,o)}catch{}return!0}finally{D.p=a,E.T=r,Vu(e,t)}}function Wu(e,t,n){t=Ci(n,t),t=$s(e.stateNode,t,2),e=Ka(e,t,2),e!==null&&(ot(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=Ci(n,e),n=ec(2),r=Ka(t,n,2),r!==null&&(tc(n,r,t,e),ot(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new zl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Ul=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(X===4||X===3&&(J&62914560)===J&&300>Fe()-$l?!(G&2)&&Su(e,0):ql|=n,Yl===J&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=it()),e=ci(e,t),e!==null&&(ot(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return je(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t)if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-qe(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=J,a=tt(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||nt(r,a)||(n=!0,ld(r,a));r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Fe(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-qe(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=rt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=tt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Me(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||nt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Me(r),ft(n)){case 2:case 8:n=Re;break;case 32:n=ze;break;case 268435456:n=Ve;break;default:n=ze}return r=cd.bind(null,e),n=je(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Me(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=J;return r=tt(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Fe()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){G&6?je(Le,ad):od()})}function dd(){if(nd===0){var e=ma;e===0&&(e=Ze,Ze<<=1,!(Ze&261888)&&(Ze=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:cn(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[gt]||null).action),o=r.submitter;o&&(t=(t=o[gt]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new An(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);Ts(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),Ts(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<$r.length;hd++){var gd=$r[hd];ei(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}ei(Gr,`onAnimationEnd`),ei(Kr,`onAnimationIteration`),ei(qr,`onAnimationStart`),ei(`dblclick`,`onDoubleClick`),ei(`focusin`,`onFocus`),ei(`focusout`,`onBlur`),ei(Jr,`onTransitionRun`),ei(Yr,`onTransitionStart`),ei(Xr,`onTransitionCancel`),ei(Zr,`onTransitionEnd`),Mt(`onMouseEnter`,[`mouseout`,`mouseover`]),Mt(`onMouseLeave`,[`mouseout`,`mouseover`]),Mt(`onPointerEnter`,[`pointerout`,`pointerover`]),Mt(`onPointerLeave`,[`pointerout`,`pointerover`]),jt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),jt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),jt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),jt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),jt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),jt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ti(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ti(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[vt];n===void 0&&(n=t[vt]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,kt.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!yn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=wt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}gn(function(){var r=a,i=dn(n),s=[];a:{var c=Qr.get(e);if(c!==void 0){var l=An,u=e;switch(e){case`keypress`:if(Tn(n)===0)break a;case`keydown`:case`keyup`:l=qn;break;case`focusin`:u=`focus`,l=Rn;break;case`focusout`:u=`blur`,l=Rn;break;case`beforeblur`:case`afterblur`:l=Rn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=In;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Ln;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Yn;break;case Gr:case Kr:case qr:l=zn;break;case Zr:l=Xn;break;case`scroll`:case`scrollend`:l=jn;break;case`wheel`:l=Zn;break;case`copy`:case`cut`:case`paste`:l=Bn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Jn;break;case`toggle`:case`beforetoggle`:l=Qn}var d=(t&4)!=0,f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=_n(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==un&&(u=n.relatedTarget||n.fromElement)&&(wt(u)||u[_t]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?wt(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=In,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Jn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:Et(l),h=u==null?c:Et(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,wt(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(s,c,l,d,!1),u!==null&&f!==null&&Od(s,f,u,d,!0)}}a:{if(c=r?Et(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=hr;else if(M(c))if(gr)v=Tr;else{v=Cr;var y=Sr}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&an(r.elementType)&&(v=hr):v=wr;if(v&&=v(e,r)){dr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Xt(c,`number`,c.value)}switch(y=r?Et(r):window,e){case`focusin`:(M(y)||y.contentEditable===`true`)&&(Fr=y,Ir=r,Lr=null);break;case`focusout`:Lr=Ir=Fr=null;break;case`mousedown`:Rr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Rr=!1,zr(s,n,i);break;case`selectionchange`:if(Pr)break;case`keydown`:case`keyup`:zr(s,n,i)}var b;if($n)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else sr?ar(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(nr&&n.locale!==`ko`&&(sr||x!==`onCompositionStart`?x===`onCompositionEnd`&&sr&&(b=wn()):(xn=i,Sn=`value`in xn?xn.value:xn.textContent,sr=!0)),y=Ed(r,x),0<y.length&&(x=new Vn(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=or(n),b!==null&&(x.data=b)))),(b=tr?cr(e,n):lr(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Vn(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),md(s,e,r,n,i)}yd(s,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=_n(e,n),i!=null&&r.unshift(Td(e,i,a)),i=_n(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=_n(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=_n(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||en(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&en(e,``+r);break;case`className`:Rt(e,`class`,r);break;case`tabIndex`:Rt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Rt(e,n,r);break;case`style`:rn(e,r,o);break;case`data`:if(t!==`object`){Rt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=cn(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}else typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null)));if(r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=cn(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=ln);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=cn(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Lt(e,`popover`,r);break;case`xlinkActuate`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:zt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:zt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:zt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:zt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Lt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=on.get(n)||n,Lt(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:rn(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?en(e,r):(typeof r==`number`||typeof r==`bigint`)&&en(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=ln);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!At.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[gt]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Lt(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}Yt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Zt(e,!!r,n,!0):Zt(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}$t(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(an(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Jt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Zt(e,!!n,n?[]:``,!1):Zt(e,!!n,t,!0)):Zt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}Qt(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(an(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[St]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body);n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8)if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++;n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),Ct(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r)if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e;else if(!e[St])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ct(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=D.d;D.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=Tt(e);t!==null&&t.tag===5&&t.type===`form`?Ds(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=qt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),Ot(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+qt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+qt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+qt(n.imageSizes)+`"]`)):i+=`[href="`+qt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),Ot(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+qt(r)+`"][href="`+qt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=h({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),Ot(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=Dt(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);Ot(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=Dt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Ot(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=Dt(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),Ot(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=_e.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=Dt(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=Dt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=Dt(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+qt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),Ot(t),e.head.appendChild(t))}function Pf(e){return`[src="`+qt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+qt(n.href)+`"]`);if(r)return t.instance=r,Ot(r),r;var a=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Ot(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,Ot(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),Ot(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,Ot(a),a):(r=n,(a=mf.get(o))&&(r=h({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Ot(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[St]||a[k]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Ot(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),Ot(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:S,Provider:null,Consumer:null,_currentValue:ue,_currentValue2:ue,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=at(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=at(0),this.hiddenUpdates=at(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=pi(3,null,null,t),e.current=a,a.stateNode=e,t=ua(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ua(a),e}function tp(e){return e?(e=di,e):di}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ga(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Ka(e,r,t),n!==null&&(hu(n,e,t),qa(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=ci(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=dt(t);var n=ci(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=2,up(e,t,n,r)}finally{D.p=a,E.T=i}}function lp(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=8,up(e,t,n,r)}finally{D.p=a,E.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=Tt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=et(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-qe(o);s.entanglements[1]|=c,o&=~c}rd(a),!(G&6)&&(tu=Fe()+500,id(0,!1))}}break;case 31:case 13:s=ci(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=dn(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=wt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ie()){case Le:return 2;case Re:return 8;case ze:case Be:return 32;case Ve:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Tt(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=wt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,mt(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,mt(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);un=r,n.target.dispatchEvent(r),un=null}else return t=Tt(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=Tt(n);a!==null&&(e.splice(t,3),t-=3,Ts(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[gt]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[gt]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[_t]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=pt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.6`)throw Error(i(527,Lp,`19.2.6`));D.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.6`,rendererPackageName:`react-dom`,currentDispatcherRef:E,reconcilerVersion:`19.2.6`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{We=zp.inject(Rp),Ge=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Js,s=Ys,c=Xs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[_t]=t.current,Sd(e),new Fp(t)}})),g=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=`modulepreload`,v=function(e){return`/labdock/`+e},y={},b=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}r=o(t.map(t=>{if(t=v(t,n),t in y)return;y[t]=!0;let r=t.endsWith(`.css`),i=r?`[rel="stylesheet"]`:``;if(n)for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}else if(document.querySelector(`link[href="${t}"]${i}`))return;let o=document.createElement(`link`);if(o.rel=r?`stylesheet`:_,r||(o.as=`script`),o.crossOrigin=``,o.href=t,a&&o.setAttribute(`nonce`,a),document.head.appendChild(o),r)return new Promise((e,n)=>{o.addEventListener(`load`,e),o.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},x=c(u(),1),ee=`popstate`;function S(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function C(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return re(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:ie(t)}return oe(t,n,null,e)}function w(e,t){if(e===!1||e==null)throw Error(t)}function T(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function te(){return Math.random().toString(36).substring(2,10)}function ne(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function re(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?ae(t):t,state:n,key:t&&t.key||r||te(),mask:i}}function ie({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function ae(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function oe(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=S(e)?e:re(h.location,e,t);n&&n(r,e),l=u()+1;let d=ne(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=S(e)?e:re(h.location,e,t);n&&n(r,e),l=u();let i=ne(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return se(e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(ee,d),c=e,()=>{i.removeEventListener(ee,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function se(e,t=!1){let n=`http://localhost`;typeof window<`u`&&(n=window.location.origin===`null`?window.location.href:window.location.origin),w(n,`No window.location.(origin|href) available to create URL`);let r=typeof e==`string`?e:ie(e);return r=r.replace(/ $/,`%20`),!t&&r.startsWith(`//`)&&(r=n+r),new URL(r,n)}function ce(e,t,n=`/`){return le(e,t,n,!1)}function le(e,t,n,r,i){let a=Te((typeof t==`string`?ae(t):t).pathname||`/`,n);if(a==null)return null;let o=i??D(e),s=null,c=we(a);for(let e=0;s==null&&e<o.length;++e)s=xe(o[e],c,r);return s}function E(e,t){let{route:n,pathname:r,params:i}=e;return{id:n.id,pathname:r,params:i,data:t[n.id],loaderData:t[n.id],handle:n.handle}}function D(e){let t=ue(e);return fe(t),t}function ue(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;w(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Pe([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(w(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),ue(e.children,t,u,l,o)),!(e.path==null&&!e.index)&&t.push({path:l,score:ye(l,e.index),routesMeta:u})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of de(e.path))a(e,t,!0,n)}),t}function de(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=de(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function fe(e){e.sort((e,t)=>e.score===t.score?be(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var pe=/^:[\w-]+$/,me=3,O=2,he=1,ge=10,_e=-2,ve=e=>e===`*`;function ye(e,t){let n=e.split(`/`),r=n.length;return n.some(ve)&&(r+=_e),t&&(r+=O),n.filter(e=>!ve(e)).reduce((e,t)=>e+(pe.test(t)?me:t===``?he:ge),r)}function be(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function xe(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u=Se({path:s.relativePath,caseSensitive:s.caseSensitive,end:c},l),d=s.route;if(!u&&c&&n&&!r[r.length-1].route.index&&(u=Se({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!u)return null;Object.assign(i,u.params),o.push({params:i,pathname:Pe([a,u.pathname]),pathnameBase:Ie(Pe([a,u.pathnameBase])),route:d}),u.pathnameBase!==`/`&&(a=Pe([a,u.pathnameBase]))}return o}function Se(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=Ce(e.path,e.caseSensitive,e.end),i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,`$1`),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,`$1`)}let i=s[r];return n&&!i?e[t]=void 0:e[t]=(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Ce(e,t=!1,n=!0){T(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function we(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return T(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Te(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}var Ee=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function De(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?ae(e):e,a;return n?(n=Ne(n),a=n.startsWith(`/`)?Oe(n.substring(1),`/`):Oe(n,t)):a=t,{pathname:a,search:Le(r),hash:Re(i)}}function Oe(e,t){let n=Fe(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function ke(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Ae(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function je(e){let t=Ae(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Me(e,t,n,r=!1){let i;typeof e==`string`?i=ae(e):(i={...e},w(!i.pathname||!i.pathname.includes(`?`),ke(`?`,`pathname`,`search`,i)),w(!i.pathname||!i.pathname.includes(`#`),ke(`#`,`pathname`,`hash`,i)),w(!i.search||!i.search.includes(`#`),ke(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=De(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Ne=e=>e.replace(/\/\/+/g,`/`),Pe=e=>Ne(e.join(`/`)),Fe=e=>e.replace(/\/+$/,``),Ie=e=>Fe(e).replace(/^\/*/,`/`),Le=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Re=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,ze=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Be(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function Ve(e){return Pe(e.map(e=>e.route.path).filter(Boolean))||`/`}var He=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Ue(e,t){let n=e;if(typeof n!=`string`||!Ee.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(He)try{let e=new URL(window.location.href),r=n.startsWith(`//`)?new URL(e.protocol+n):new URL(n),a=Te(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{T(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var We=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(We);var Ge=[`GET`,...We];new Set(Ge);var Ke=x.createContext(null);Ke.displayName=`DataRouter`;var qe=x.createContext(null);qe.displayName=`DataRouterState`;var Je=x.createContext(!1);function Ye(){return x.useContext(Je)}var Xe=x.createContext({isTransitioning:!1});Xe.displayName=`ViewTransition`;var Ze=x.createContext(new Map);Ze.displayName=`Fetchers`;var Qe=x.createContext(null);Qe.displayName=`Await`;var $e=x.createContext(null);$e.displayName=`Navigation`;var et=x.createContext(null);et.displayName=`Location`;var tt=x.createContext({outlet:null,matches:[],isDataRoute:!1});tt.displayName=`Route`;var nt=x.createContext(null);nt.displayName=`RouteError`;var rt=`REACT_ROUTER_ERROR`,it=`REDIRECT`,at=`ROUTE_ERROR_RESPONSE`;function ot(e){if(e.startsWith(`${rt}:${it}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function st(e){if(e.startsWith(`${rt}:${at}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new ze(t.status,t.statusText,t.data)}catch{}}function ct(e,{relative:t}={}){w(lt(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=x.useContext($e),{hash:i,pathname:a,search:o}=k(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Pe([n,a])),r.createHref({pathname:s,search:o,hash:i})}function lt(){return x.useContext(et)!=null}function ut(){return w(lt(),`useLocation() may be used only in the context of a <Router> component.`),x.useContext(et).location}var dt=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function ft(e){x.useContext($e).static||x.useLayoutEffect(e)}function pt(){let{isDataRoute:e}=x.useContext(tt);return e?Pt():mt()}function mt(){w(lt(),`useNavigate() may be used only in the context of a <Router> component.`);let e=x.useContext(Ke),{basename:t,navigator:n}=x.useContext($e),{matches:r}=x.useContext(tt),{pathname:i}=ut(),a=JSON.stringify(je(r)),o=x.useRef(!1);return ft(()=>{o.current=!0}),x.useCallback((r,s={})=>{if(T(o.current,dt),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Me(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Pe([t,c.pathname])),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}x.createContext(null);function ht(){let{matches:e}=x.useContext(tt);return e[e.length-1]?.params??{}}function k(e,{relative:t}={}){let{matches:n}=x.useContext(tt),{pathname:r}=ut(),i=JSON.stringify(je(n));return x.useMemo(()=>Me(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function gt(e,t){return _t(e,t)}function _t(e,t,n){w(lt(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=x.useContext($e),{matches:i}=x.useContext(tt),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;It(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=ut(),d;if(t){let e=typeof t==`string`?ae(t):t;w(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):ce(e,{pathname:p});T(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),T(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=wt(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Pe([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Pe([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?x.createElement(et.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function vt(){let e=Nt(),t=Be(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=x.createElement(x.Fragment,null,x.createElement(`p`,null,`💿 Hey developer 👋`),x.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,x.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,x.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),x.createElement(x.Fragment,null,x.createElement(`h2`,null,`Unexpected Application Error!`),x.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?x.createElement(`pre`,{style:i},n):null,o)}var yt=x.createElement(vt,null),bt=class extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=st(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:x.createElement(tt.Provider,{value:this.props.routeContext},x.createElement(nt.Provider,{value:e,children:this.props.component}));return this.context?x.createElement(St,{error:e},t):t}};bt.contextType=Je;var xt=new WeakMap;function St({children:e,error:t}){let{basename:n}=x.useContext($e);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=ot(t.digest);if(e){let r=xt.get(t);if(r)throw r;let i=Ue(e.location,n);if(He&&!xt.get(t))if(i.isExternal||e.reloadDocument)window.location.href=i.absoluteURL||i.to;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(i.to,{replace:e.replace}));throw xt.set(t,n),n}return x.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${i.absoluteURL||i.to}`})}}return e}function Ct({routeContext:e,match:t,children:n}){let r=x.useContext(Ke);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),x.createElement(tt.Provider,{value:e},n)}function wt(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);w(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:Ve(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||yt,o&&(s<0&&c===0?(It(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?x.createElement(n.route.Component,null):n.route.element?n.route.element:e,x.createElement(Ct,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?x.createElement(bt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function Tt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Et(e){let t=x.useContext(Ke);return w(t,Tt(e)),t}function Dt(e){let t=x.useContext(qe);return w(t,Tt(e)),t}function Ot(e){let t=x.useContext(tt);return w(t,Tt(e)),t}function kt(e){let t=Ot(e),n=t.matches[t.matches.length-1];return w(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function At(){return kt(`useRouteId`)}function jt(){let e=Dt(`useNavigation`);return x.useMemo(()=>{let{matches:t,historyAction:n,...r}=e.navigation;return r},[e.navigation])}function Mt(){let{matches:e,loaderData:t}=Dt(`useMatches`);return x.useMemo(()=>e.map(e=>E(e,t)),[e,t])}function Nt(){let e=x.useContext(nt),t=Dt(`useRouteError`),n=kt(`useRouteError`);return e===void 0?t.errors?.[n]:e}function Pt(){let{router:e}=Et(`useNavigate`),t=kt(`useNavigate`),n=x.useRef(!1);return ft(()=>{n.current=!0}),x.useCallback(async(r,i={})=>{T(n.current,dt),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Ft={};function It(e,t,n){!t&&!Ft[e]&&(Ft[e]=!0,T(!1,n))}x.memo(Lt);function Lt({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return _t(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Rt(e){w(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function zt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){w(!lt(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=x.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=ae(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=x.useMemo(()=>{let e=Te(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return T(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:x.createElement($e.Provider,{value:c},x.createElement(et.Provider,{children:t,value:h}))}function Bt({children:e,location:t}){return gt(Vt(e),t)}x.Component;function Vt(e,t=[]){let n=[];return x.Children.forEach(e,(e,r)=>{if(!x.isValidElement(e))return;let i=[...t,r];if(e.type===x.Fragment){n.push.apply(n,Vt(e.props.children,i));return}w(e.type===Rt,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),w(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=Vt(e.props.children,i)),n.push(a)}),n}var Ht=`get`,Ut=`application/x-www-form-urlencoded`;function Wt(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function Gt(e){return Wt(e)&&e.tagName.toLowerCase()===`button`}function Kt(e){return Wt(e)&&e.tagName.toLowerCase()===`form`}function qt(e){return Wt(e)&&e.tagName.toLowerCase()===`input`}function Jt(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Yt(e,t){return e.button===0&&(!t||t===`_self`)&&!Jt(e)}var Xt=null;function Zt(){if(Xt===null)try{new FormData(document.createElement(`form`),0),Xt=!1}catch{Xt=!0}return Xt}var Qt=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function $t(e){return e!=null&&!Qt.has(e)?(T(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Ut}"`),null):e}function en(e,t){let n,r,i,a,o;if(Kt(e)){let o=e.getAttribute(`action`);r=o?Te(o,t):null,n=e.getAttribute(`method`)||Ht,i=$t(e.getAttribute(`enctype`))||Ut,a=new FormData(e)}else if(Gt(e)||qt(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Te(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Ht,i=$t(e.getAttribute(`formenctype`))||$t(o.getAttribute(`enctype`))||Ut,a=new FormData(o,e),!Zt()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(Wt(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Ht,r=null,i=Ut,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var tn={"&":`\\u0026`,">":`\\u003e`,"<":`\\u003c`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},nn=/[&><\u2028\u2029]/g;function rn(e){return e.replace(nn,e=>tn[e])}function an(e,t){if(e===!1||e==null)throw Error(t)}function on(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return n?i.pathname.endsWith(`/`)?i.pathname=`${i.pathname}_.${r}`:i.pathname=`${i.pathname}.${r}`:i.pathname===`/`?i.pathname=`_root.${r}`:t&&Te(i.pathname,t)===`/`?i.pathname=`${Fe(t)}/_root.${r}`:i.pathname=`${Fe(i.pathname)}.${r}`,i}async function sn(e,t){if(e.id in t)return t[e.id];try{let n=await b(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function cn(e){return e!=null&&typeof e.page==`string`}function ln(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function un(e,t,n){return hn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await sn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(ln).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function dn(e,t,n,r,i,a){let o=(e,t)=>n[t]?e.route.id!==n[t].route.id:!0,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function fn(e,t,{includeHydrateFallback:n}={}){return pn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function pn(e){return[...new Set(e)]}function mn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function hn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!cn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(mn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function gn(){let e=x.useContext(Ke);return an(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function _n(){let e=x.useContext(qe);return an(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var vn=x.createContext(void 0);vn.displayName=`FrameworkContext`;function yn(){let e=x.useContext(vn);return an(e,`You must render this element inside a <HydratedRouter> element`),e}function bn(e,t){let n=x.useContext(vn),[r,i]=x.useState(!1),[a,o]=x.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=x.useRef(null);x.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),x.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:xn(s,p),onBlur:xn(c,m),onMouseEnter:xn(l,p),onMouseLeave:xn(u,m),onTouchStart:xn(d,p)}]:[a,f,{}]:[!1,f,{}]}function xn(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function Sn({page:e,...t}){let n=Ye(),{router:r}=gn(),i=x.useMemo(()=>ce(r.routes,e,r.basename),[r.routes,e,r.basename]);return i?n?x.createElement(wn,{page:e,matches:i,...t}):x.createElement(Tn,{page:e,matches:i,...t}):null}function Cn(e){let{manifest:t,routeModules:n}=yn(),[r,i]=x.useState([]);return x.useEffect(()=>{let r=!1;return un(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function wn({page:e,matches:t,...n}){let r=ut(),{future:i}=yn(),{basename:a}=gn(),o=x.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=on(e,a,i.unstable_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.unstable_trailingSlashAwareDataRequests,e,r,t]);return x.createElement(x.Fragment,null,o.map(e=>x.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function Tn({page:e,matches:t,...n}){let r=ut(),{future:i,manifest:a,routeModules:o}=yn(),{basename:s}=gn(),{loaderData:c,matches:l}=_n(),u=x.useMemo(()=>dn(e,t,l,a,r,`data`),[e,t,l,a,r]),d=x.useMemo(()=>dn(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=x.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];!t||!t.hasLoader||(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=on(e,s,i.unstable_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.unstable_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=x.useMemo(()=>fn(d,a),[d,a]),m=Cn(d);return x.createElement(x.Fragment,null,f.map(e=>x.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>x.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>x.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function En(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}x.Component;var Dn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Dn&&(window.__reactRouterVersion=`7.15.1`)}catch{}function On({basename:e,children:t,useTransitions:n,window:r}){let i=x.useRef();i.current??=C({window:r,v5Compat:!0});let a=i.current,[o,s]=x.useState({action:a.action,location:a.location}),c=x.useCallback(e=>{n===!1?s(e):x.startTransition(()=>s(e))},[n]);return x.useLayoutEffect(()=>a.listen(c),[a,c]),x.createElement(zt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}function kn({basename:e,children:t,history:n,useTransitions:r}){let[i,a]=x.useState({action:n.action,location:n.location}),o=x.useCallback(e=>{r===!1?a(e):x.startTransition(()=>a(e))},[r]);return x.useLayoutEffect(()=>n.listen(o),[n,o]),x.createElement(zt,{basename:e,children:t,location:i.location,navigationType:i.action,navigator:n,useTransitions:r})}kn.displayName=`unstable_HistoryRouter`;var An=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,A=x.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:_}=x.useContext($e),v=typeof l==`string`&&An.test(l),y=Ue(l,h);l=y.to;let b=ct(l,{relative:r}),ee=ut(),S=null;if(o){let e=Me(o,[],ee.mask?ee.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Pe([h,e.pathname])),S=g.createHref(e)}let[C,w,T]=bn(n,p),te=Ln(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:_});function ne(t){e&&e(t),t.defaultPrevented||te(t)}let re=!(y.isExternal||i),ie=x.createElement(`a`,{...p,...T,href:(re?S:void 0)||y.absoluteURL||b,onClick:re?ne:e,ref:En(m,w),target:c,"data-discover":!v&&t===`render`?`true`:void 0});return C&&!v?x.createElement(x.Fragment,null,ie,x.createElement(Sn,{page:b})):ie});A.displayName=`Link`;var jn=x.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=k(a,{relative:c.relative}),d=ut(),f=x.useContext(qe),{navigator:p,basename:m}=x.useContext($e),h=f!=null&&qn(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,v=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),v=v?v.toLowerCase():null,g=g.toLowerCase()),v&&m&&(v=Te(v,m)||v);let y=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,b=_===g||!r&&_.startsWith(g)&&_.charAt(y)===`/`,ee=v!=null&&(v===g||!r&&v.startsWith(g)&&v.charAt(g.length)===`/`),S={isActive:b,isPending:ee,isTransitioning:h},C=b?e:void 0,w;w=typeof n==`function`?n(S):[n,b?`active`:null,ee?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let T=typeof i==`function`?i(S):i;return x.createElement(A,{...c,"aria-current":C,className:w,ref:l,style:T,to:a,viewTransition:o},typeof s==`function`?s(S):s)});jn.displayName=`NavLink`;var Mn=x.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Ht,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=x.useContext($e),g=Bn(),_=Vn(s,{relative:l}),v=o.toLowerCase()===`get`?`get`:`post`,y=typeof s==`string`&&An.test(s);return x.createElement(`form`,{ref:m,method:v,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?x.startTransition(()=>p()):p()},...p,"data-discover":!y&&e===`render`?`true`:void 0})});Mn.displayName=`Form`;function Nn({getKey:e,storageKey:t,...n}){let r=x.useContext(vn),{basename:i}=x.useContext($e),a=ut(),o=Mt();Gn({getKey:e,storageKey:t});let s=x.useMemo(()=>{if(!r||!e)return null;let t=Wn(a,o,i,e);return t===a.key?null:t},[]);if(!r||r.isSpaMode)return null;let c=((e,t)=>{if(!window.history.state||!window.history.state.key){let e=Math.random().toString(32).slice(2);window.history.replaceState({key:e},``)}try{let n=JSON.parse(sessionStorage.getItem(e)||`{}`)[t||window.history.state.key];typeof n==`number`&&window.scrollTo(0,n)}catch(t){console.error(t),sessionStorage.removeItem(e)}}).toString();return x.createElement(`script`,{...n,suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:`(${c})(${rn(JSON.stringify(t||Hn))}, ${rn(JSON.stringify(s))})`}})}Nn.displayName=`ScrollRestoration`;function Pn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Fn(e){let t=x.useContext(Ke);return w(t,Pn(e)),t}function In(e){let t=x.useContext(qe);return w(t,Pn(e)),t}function Ln(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=pt(),d=ut(),f=k(e,{relative:o});return x.useCallback(p=>{if(Yt(p,t)){p.preventDefault();let t=n===void 0?ie(d)===ie(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?x.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var Rn=0,zn=()=>`__${String(++Rn)}__`;function Bn(){let{router:e}=Fn(`useSubmit`),{basename:t}=x.useContext($e),n=At(),r=e.fetch,i=e.navigate;return x.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=en(e,t);a.navigate===!1?await r(a.fetcherKey||zn(),n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync}):await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Vn(e,{relative:t}={}){let{basename:n}=x.useContext($e),r=x.useContext(tt);w(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...k(e||`.`,{relative:t})},o=ut();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Pe([n,a.pathname])),ie(a)}var Hn=`react-router-scroll-positions`,Un={};function Wn(e,t,n,r){let i=null;return r&&(i=r(n===`/`?e:{...e,pathname:Te(e.pathname,n)||e.pathname},t)),i??=e.key,i}function Gn({getKey:e,storageKey:t}={}){let{router:n}=Fn(`useScrollRestoration`),{restoreScrollPosition:r,preventScrollReset:i}=In(`useScrollRestoration`),{basename:a}=x.useContext($e),o=ut(),s=Mt(),c=jt();x.useEffect(()=>(window.history.scrollRestoration=`manual`,()=>{window.history.scrollRestoration=`auto`}),[]),Kn(x.useCallback(()=>{if(c.state===`idle`){let t=Wn(o,s,a,e);Un[t]=window.scrollY}try{sessionStorage.setItem(t||Hn,JSON.stringify(Un))}catch(e){T(!1,`Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${e}).`)}window.history.scrollRestoration=`auto`},[c.state,e,a,o,s,t])),typeof document<`u`&&(x.useLayoutEffect(()=>{try{let e=sessionStorage.getItem(t||Hn);e&&(Un=JSON.parse(e))}catch{}},[t]),x.useLayoutEffect(()=>{let t=n?.enableScrollRestoration(Un,()=>window.scrollY,e?(t,n)=>Wn(t,n,a,e):void 0);return()=>t&&t()},[n,a,e]),x.useLayoutEffect(()=>{if(r!==!1){if(typeof r==`number`){window.scrollTo(0,r);return}try{if(o.hash){let e=document.getElementById(decodeURIComponent(o.hash.slice(1)));if(e){e.scrollIntoView();return}}}catch{T(!1,`"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`)}i!==!0&&window.scrollTo(0,0)}},[o,r,i]))}function Kn(e,t){let{capture:n}=t||{};x.useEffect(()=>{let t=n==null?void 0:{capture:n};return window.addEventListener(`pagehide`,e,t),()=>{window.removeEventListener(`pagehide`,e,t)}},[e,n])}function qn(e,{relative:t}={}){let n=x.useContext(Xe);w(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Fn(`useViewTransitionState`),i=k(e,{relative:t});if(!n.isTransitioning)return!1;let a=Te(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Te(n.nextLocation.pathname,r)||n.nextLocation.pathname;return Se(i.pathname,o)!=null||Se(i.pathname,a)!=null}var Jn=g(),Yn=`labdock-theme`;function Xn(){return typeof window>`u`?`light`:localStorage.getItem(Yn)||`light`}function Zn(){let[e,t]=(0,x.useState)(Xn);(0,x.useEffect)(()=>{document.documentElement.setAttribute(`data-theme`,e),localStorage.setItem(Yn,e)},[e]);function n(){t(e=>e===`light`?`dark`:`light`)}return{theme:e,toggleTheme:n}}var Qn=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),j=o(((e,t)=>{t.exports=Qn()}))();function $n(){let{pathname:e}=ut(),{theme:t,toggleTheme:n}=Zn(),[r,i]=(0,x.useState)(!1);return(0,x.useEffect)(()=>{i(!1)},[e]),(0,j.jsxs)(`nav`,{className:`navbar`,children:[(0,j.jsxs)(A,{to:`/`,className:`navbar-logo`,children:[`Lab`,(0,j.jsx)(`span`,{children:`Dock`})]}),(0,j.jsxs)(`button`,{type:`button`,className:`navbar-menu-btn`,onClick:()=>i(e=>!e),"aria-expanded":r,"aria-controls":`navbar-links`,"aria-label":r?`Fechar menu de navegação`:`Abrir menu de navegação`,children:[(0,j.jsx)(`span`,{}),(0,j.jsx)(`span`,{}),(0,j.jsx)(`span`,{})]}),(0,j.jsxs)(`div`,{id:`navbar-links`,className:`navbar-links${r?` navbar-links-open`:``}`,children:[(0,j.jsx)(A,{to:`/sobre`,className:e===`/sobre`?`active`:``,children:`Sobre`}),(0,j.jsx)(A,{to:`/`,className:e===`/`?`active`:``,children:`Início`}),(0,j.jsx)(A,{to:`/contato`,className:e===`/contato`?`active`:``,children:`Contato`}),(0,j.jsx)(`button`,{type:`button`,className:`theme-toggle`,onClick:n,children:t===`light`?`🌙`:`☀️`}),(0,j.jsx)(A,{to:`/laboratorios`,className:`navbar-btn`,children:`Laboratórios →`})]})]})}var er={disciplinas:[{slug:`sistemas-operacionais`,nome:`Sistemas Operacionais`,cor:`#185FA5`,labs:[{slug:`lab-01-processos`,nome:`Lab 01 — Processos e monitoramento`,objetivo:`Explore o gerenciamento de processos em um sistema Linux real, observando como o sistema operacional aloca recursos em tempo real.`,descricao:`Neste laboratório você vai interagir diretamente com o kernel Linux para entender como processos são criados, gerenciados e encerrados. Usando ferramentas de monitoramento em tempo real, é possível observar o comportamento do sistema sob diferentes condições de carga.`,nivel:`Iniciante`,duracao:`90 min`,ferramentas:[`Ubuntu 24.04`,`htop`,`bash`,`vim`,`stress-ng`,`procps`],objetivos:[`Entender como o Linux gerencia e prioriza processos em execução`,`Monitorar consumo de CPU e memória com htop em tempo real`,`Criar e encerrar processos usando sinais do sistema`,`Simular carga e observar o comportamento do sistema`],professor:{nome:`Prof. Nome do Professor`,departamento:`Departamento de Sistemas e Computação · UFPB`,iniciais:`NP`},download:{arquivo:`so-lab-01.zip`,url:`https://github.com/Daviddevlinux/labdock/releases/download/v1.0-so-lab01/so-lab-01.zip`},readme:`/labs/so/lab-01/README.md`},{slug:`lab-02-arquivos`,nome:`Lab 02 — Sistema de Arquivos e Permissões`,objetivo:`Explore a estrutura do sistema de arquivos Linux e entenda como o sistema operacional controla o acesso de usuários a arquivos e diretórios.`,descricao:`Neste laboratório você vai navegar pela estrutura de diretórios do Linux, criar arquivos e diretórios, e aprender a controlar permissões de acesso usando chmod e chown. Também será possível monitorar o uso de disco com ferramentas nativas do sistema.`,nivel:`Iniciante`,duracao:`90 min`,ferramentas:[`Ubuntu 24.04`,`bash`,`vim`,`nano`,`tree`,`coreutils`],objetivos:[`Explorar a estrutura de diretórios do Linux`,`Criar e manipular arquivos e diretórios`,`Entender e modificar permissões com chmod`,`Verificar uso de disco com df e du`],professor:{nome:`Prof. Nome do Professor`,departamento:`Departamento de Sistemas e Computação · UFPB`,iniciais:`NP`},download:{arquivo:`so-lab-02.zip`,url:`https://github.com/Daviddevlinux/labdock/releases/download/v1.0-so-lab02/so-lab-02.zip`},readme:`/labs/so/lab-02/README.md`},{slug:`lab-03-escalonamento`,nome:`Lab 03 — Escalonamento e Prioridade de Processos`,objetivo:`Entenda como o Linux decide qual processo utiliza o processador e aprenda a controlar a prioridade de processos com nice e renice.`,descricao:`Neste laboratório você vai observar na prática como o escalonador do Linux distribui o tempo de CPU entre processos com diferentes prioridades. O container é configurado com apenas 1 núcleo para que a disputa entre processos seja claramente visível no htop.`,nivel:`Intermediário`,duracao:`90 min`,ferramentas:[`Ubuntu 24.04`,`htop`,`stress-ng`,`procps`,`bash`],objetivos:[`Entender o conceito de escalonamento de processos`,`Iniciar processos com prioridades diferentes usando nice`,`Alterar a prioridade de processos em execução com renice`,`Observar o impacto da prioridade no uso de CPU com htop`],professor:{nome:`Prof. Nome do Professor`,departamento:`Departamento de Sistemas e Computação · UFPB`,iniciais:`NP`},download:{arquivo:`so-lab-03.zip`,url:`https://github.com/Daviddevlinux/labdock/releases/download/v1.0-so-lab03/so-lab-03.zip`},readme:`/labs/so/lab-03/README.md`}]},{slug:`redes-de-computadores`,nome:`Redes de Computadores`,cor:`#0F6E56`,labs:[{slug:`lab-01-cliente-servidor`,nome:`Lab 01 — Cliente-servidor TCP`,objetivo:`Explore a comunicação entre máquinas em rede usando o modelo cliente-servidor com dois containers conectados.`,descricao:`Dois containers (cliente e servidor) são iniciados na mesma rede virtual Docker. O aluno pode observar o tráfego, testar conexões TCP e simular diferentes cenários de comunicação entre processos em rede.`,nivel:`Intermediário`,duracao:`90 min`,ferramentas:[`Python 3`,`netcat`,`curl`,`tcpdump`,`Ubuntu 24.04`],objetivos:[`Estabelecer uma conexão TCP entre cliente e servidor`,`Capturar tráfego de rede com tcpdump e identificar o handshake`,`Simular a queda do servidor e observar o comportamento do cliente`,`Testar diferentes portas e protocolos`],professor:{nome:`Prof. Nome do Professor`,departamento:`Departamento de Sistemas e Computação · UFPB`,iniciais:`NP`},download:{arquivo:`redes-lab-01.zip`,url:`https://github.com/Daviddevlinux/labdock/releases/download/v1.0-redes-lab01/redes-lab-01.zip`},readme:`/labs/redes/lab-01/README.md`},{slug:`lab-02-analise-trafego`,nome:`Lab 02 — Análise de Tráfego com tcpdump`,objetivo:`Capture e analise tráfego de rede em tempo real, identificando protocolos e observando como os pacotes trafegam nas camadas do modelo TCP/IP.`,descricao:`O aluno irá gerar diferentes tipos de tráfego (HTTP, DNS, ICMP) e usar o tcpdump para capturar e inspecionar os pacotes em tempo real, compreendendo na prática o funcionamento das camadas de rede.`,nivel:`Intermediário`,duracao:`90 min`,ferramentas:[`tcpdump`,`curl`,`ping`,`dig`,`Ubuntu 24.04`],objetivos:[`Capturar pacotes de rede em tempo real com tcpdump`,`Identificar protocolos das camadas OSI`,`Analisar tráfego HTTP, DNS e ICMP`,`Filtrar capturas por protocolo, porta e host`],professor:{nome:`Prof. Nome do Professor`,departamento:`Departamento de Sistemas e Computação · UFPB`,iniciais:`NP`},download:{arquivo:`redes-lab-02.zip`,url:`https://github.com/Daviddevlinux/labdock/releases/download/v1.0-redes-lab02/redes-lab-02.zip`},readme:`/labs/redes/lab-02/README.md`},{slug:`lab-03-roteamento`,nome:`Lab 03 — Roteamento entre Redes`,objetivo:`Compreenda na prática como o roteamento conecta redes distintas configurando rotas estáticas entre containers em sub-redes diferentes.`,descricao:`O aluno irá configurar rotas estáticas entre dois hosts em sub-redes diferentes, usando um container como roteador. É possível observar como os pacotes trafegam entre as redes e o papel do gateway no roteamento.`,nivel:`Avançado`,duracao:`90 min`,ferramentas:[`iproute2`,`ping`,`tcpdump`,`netcat`,`Ubuntu 24.04`],objetivos:[`Entender como roteadores conectam redes diferentes`,`Configurar rotas estáticas entre sub-redes`,`Testar conectividade entre hosts em redes distintas`,`Observar o papel do gateway no roteamento`],professor:{nome:`Prof. Nome do Professor`,departamento:`Departamento de Sistemas e Computação · UFPB`,iniciais:`NP`},download:{arquivo:`redes-lab-03.zip`,url:`https://github.com/Daviddevlinux/labdock/releases/download/v1.0-redes-lab03/redes-lab-03.zip`},readme:`/labs/redes/lab-03/README.md`}]},{slug:`avaliacao-de-desempenho`,nome:`Avaliação de Desempenho`,cor:`#854F0B`,labs:[{slug:`lab-01-benchmark`,nome:`Lab 01 — Benchmarking de CPU e Memória`,objetivo:`Realize benchmarks de CPU sob diferentes cargas, colete métricas de desempenho e visualize os resultados em gráficos.`,descricao:`O aluno executa benchmarks reais de CPU com sysbench, coleta métricas de throughput e latência sob diferentes cargas e visualiza os resultados no Datawrapper para identificar gargalos de desempenho.`,nivel:`Intermediário`,duracao:`90 min`,ferramentas:[`Ubuntu 24.04`,`sysbench`,`stress-ng`,`htop`],objetivos:[`Executar benchmark de CPU e registrar throughput em diferentes cargas`,`Medir latência média e percentil 95 por cenário`,`Exportar resultados em CSV e visualizar no Datawrapper`,`Identificar o ponto de rendimento decrescente com mais núcleos`],professor:{nome:`Prof. Nome do Professor`,departamento:`Departamento de Sistemas e Computação · UFPB`,iniciais:`NP`},download:{arquivo:`avd-lab-01.zip`,url:`https://github.com/Daviddevlinux/labdock/releases/download/v1.0-avd-lab01/avd-lab-01.zip`},readme:`/labs/avaliacao/lab-01/README.md`},{slug:`lab-02-throughput-latencia`,nome:`Lab 02 — Throughput e Latência com Apache Bench`,objetivo:`Meça o desempenho de um servidor web sob diferentes níveis de concorrência e observe como throughput e latência se comportam.`,descricao:`O aluno sobe um servidor Apache e usa o Apache Bench para simular requisições HTTP com concorrência variada, coletando métricas de throughput, latência média, p90 e p99 para análise e visualização.`,nivel:`Intermediário`,duracao:`90 min`,ferramentas:[`Ubuntu 24.04`,`Apache`,`Apache Bench`,`htop`],objetivos:[`Iniciar um servidor web Apache dentro do container`,`Simular requisições HTTP com diferentes níveis de concorrência`,`Medir throughput, latência média, p90 e p99`,`Visualizar os resultados no Datawrapper e identificar o ponto de saturação`],professor:{nome:`Prof. Nome do Professor`,departamento:`Departamento de Sistemas e Computação · UFPB`,iniciais:`NP`},download:{arquivo:`avd-lab-02.zip`,url:`https://github.com/Daviddevlinux/labdock/releases/download/v1.0-avd-lab02/avd-lab-02.zip`},readme:`/labs/avaliacao/lab-02/README.md`},{slug:`lab-03-simulacao-filas`,nome:`Lab 03 — Simulação de Filas M/M/1`,objetivo:`Simule o comportamento de uma fila M/M/1 sob diferentes níveis de carga e observe como o sistema se comporta quando se aproxima da saturação.`,descricao:`O aluno executa um simulador Python de fila M/M/1, coleta métricas de tempo de espera, tamanho da fila e utilização do servidor, compara os resultados com os valores teóricos e visualiza os dados no Datawrapper.`,nivel:`Avançado`,duracao:`90 min`,ferramentas:[`Ubuntu 24.04`,`Python 3`],objetivos:[`Entender o modelo de fila M/M/1 e seus parâmetros`,`Simular chegada de clientes sob diferentes taxas de utilização`,`Comparar resultados da simulação com as fórmulas teóricas`,`Visualizar o comportamento não-linear da fila próxima à saturação`],professor:{nome:`Prof. Nome do Professor`,departamento:`Departamento de Sistemas e Computação · UFPB`,iniciais:`NP`},download:{arquivo:`avd-lab-03.zip`,url:`https://github.com/Daviddevlinux/labdock/releases/download/v1.0-avd-lab03/avd-lab-03.zip`},readme:`/labs/avaliacao/lab-03/README.md`}]},{slug:`avaliacao-desempenho-sistemas-2026-2`,nome:`Avaliação de Desempenho de Sistemas — 2026.2`,cor:`#0C447C`,labs:[{slug:`lab-01-variabilidade-merge-sort`,nome:`Lab 01 — Variabilidade e Comparação de Desempenho`,objetivo:`Sinta na prática a variabilidade das medições de desempenho, comparando duas implementações de Merge Sort (Python e Java) sob diferentes tamanhos de entrada.`,descricao:`Você vai executar duas implementações equivalentes de Merge Sort — uma em Python, outra em Java — coletando métricas de tempo de execução, uso de CPU e memória ao longo de múltiplas repetições e diferentes tamanhos de entrada, produzindo um relatório final com gráficos que sustentem suas conclusões sobre desempenho, variabilidade e escalabilidade.`,nivel:`Iniciante`,duracao:`90 min`,ferramentas:[`Ubuntu 24.04`,`Python 3`,`Java (OpenJDK)`,`time`,`bash`],objetivos:[`Compreender por que uma única execução não é suficiente para avaliar desempenho`,`Medir tempo real, de usuário e de sistema, além de uso de memória, com /usr/bin/time`,`Comparar o desempenho de duas linguagens em um mesmo algoritmo`,`Investigar se o tempo de execução escala linearmente com o tamanho da entrada`,`Propor uma métrica de desempenho adicional além de tempo e memória`],professor:{nome:`Profa. Raquel Vigolvino Lopes`,departamento:`Departamento de Ciências Exatas (DCX) · UFPB`,iniciais:`RVL`},download:{arquivo:`avd2026-2-lab-01.zip`,url:`https://github.com/Daviddevlinux/labdock/releases/download/avd2026-2-lab-01/avd2026-2-lab-01.zip`},readme:`/labs/avd-2026-2/lab-01-variabilidade-merge-sort/README.md`},{slug:`lab-02-comparacao-compressao-ic`,nome:`Lab 02 — Compressão e Intervalos de Confiança`,objetivo:`Compare algoritmos de compressão usando medições repetidas, intervalos de confiança e diferenças pareadas entre métodos.`,descricao:`Você vai comprimir os mesmos conjuntos de arquivos com zip, tar.gz, tar.bz2 e tar.xz, coletando tempo de execução, tamanho final e taxa de compressão. A partir dos resultados, irá calcular intervalos de confiança e interpretar se as diferenças observadas entre os métodos são relevantes para a avaliação de desempenho.`,nivel:`Intermediário`,duracao:`90 min`,ferramentas:[`Ubuntu 24.04`,`zip`,`gzip`,`bzip2`,`xz`,`tar`,`Python 3`,`time`],objetivos:[`Comparar métodos de compressão usando os mesmos conjuntos de arquivos`,`Medir tempo de execução, tamanho comprimido e taxa de compressão`,`Construir intervalos de confiança de 95% para métricas de desempenho`,`Aplicar comparação pareada para analisar a diferença entre dois métodos`,`Discutir o compromisso entre rapidez e economia de espaço`],professor:{nome:`Profa. Raquel Vigolvino Lopes`,departamento:`Departamento de Ciências Exatas (DCX) · UFPB`,iniciais:`RVL`},download:{arquivo:`avd2026-2-lab-02.zip`,url:`https://github.com/Daviddevlinux/labdock/releases/download/v1.0-avd2026-2-lab02/avd2026-2-lab-02.zip`},readme:`/labs/avd-2026-2/lab-02-comparacao-compressao-ic/README.md`},{slug:`lab-03-regressao-linear-desempenho`,nome:`Lab 03 — Regressão Linear para Predição de Desempenho`,objetivo:`Explore correlações e construa modelos de regressão linear simples e múltipla para prever métricas de tempo da compressão.`,descricao:`Você vai gerar cenários controlados, coletar medições de compressão, analisar gráficos de dispersão e correlações de Pearson e então escolher uma variável resposta e até duas variáveis preditoras para os modelos de regressão.`,nivel:`Intermediário`,duracao:`90 min`,ferramentas:[`Ubuntu 24.04`,`Python 3`,`gzip`,`tar`,`time`,`bash`],objetivos:[`Distinguir variável resposta de variáveis preditoras em um experimento de desempenho`,`Explorar gráficos de dispersão e correlações de Pearson antes de ajustar modelos`,`Ajustar modelos de regressão linear simples com uma variável preditora`,`Ajustar modelos de regressão linear múltipla com duas variáveis preditoras`,`Interpretar coeficientes, R2, R2 ajustado, RMSE e MAE`,`Comparar modelos e discutir limites da predição de desempenho`],professor:{nome:`Profa. Raquel Vigolvino Lopes`,departamento:`Departamento de Ciências Exatas (DCX) · UFPB`,iniciais:`RVL`},download:{arquivo:`avd2026-2-lab-03.zip`,url:`https://github.com/Daviddevlinux/labdock/releases/download/v1.0-avd2026-2-lab03/avd2026-2-lab-03.zip`},readme:`/labs/avd-2026-2/lab-03-regressao-linear-desempenho/README.md`},{slug:`lab-04-paralelismo-escalabilidade-primos`,nome:`Lab 04 — Paralelismo e Escalabilidade na Busca de Primos`,objetivo:`Investigue como o número de threads e o tamanho da carga afetam o tempo de execução e a utilização de CPU em um programa paralelo.`,descricao:`Execute um benchmark Java que divide a busca por números primos entre várias threads. Varie primeiro o número de threads e depois o limite da busca, compare tempo e utilização de CPU e discuta desempenho, sobrecarga e escalabilidade.`,nivel:`Intermediário`,duracao:`90 min`,ferramentas:[`Ubuntu 24.04`,`Java (OpenJDK)`,`bash`,`Docker`],objetivos:[`Medir o impacto do número de threads no tempo de execução e na utilização de CPU`,`Analisar o efeito do aumento da carga de trabalho no desempenho`,`Identificar ganhos de paralelismo e limites causados por sobrecarga ou recursos disponíveis`,`Discutir escalabilidade considerando a máquina e o ambiente de execução`],professor:{nome:`Profa. Raquel Vigolvino Lopes`,departamento:`Departamento de Ciências Exatas (DCX) · UFPB`,iniciais:`RVL`},download:{arquivo:`avd2026-2-lab-04.zip`,url:`https://github.com/Daviddevlinux/labdock/releases/download/avd2026-2-lab-04/avd2026-2-lab-04.zip`},readme:`/labs/avd-2026-2/lab-04-paralelismo-escalabilidade-primos/README.md`},{slug:`lab-05-planejamento-capacidade-web`,nome:`Lab 05 — Planejamento de Capacidade de um Serviço Web`,objetivo:`Use leis operacionais e simulação para planejar a capacidade de um serviço web.`,descricao:`Caracterize um trace de requisições, desenvolva um simulador de eventos discretos e avalie alternativas de capacidade para suportar 50% de aumento da demanda.`,nivel:`Avançado`,duracao:`120 min`,ferramentas:[`Python 3`,`Docker`,`CSV`],objetivos:[`Caracterizar o perfil de chegadas e as demandas de serviço de um trace`,`Modelar duas camadas em série com filas FIFO e verificar o simulador com leis operacionais`,`Analisar utilização, vazão, filas e a cauda dos tempos de resposta`,`Comparar configurações e recomendar capacidade para atender à meta de 300 ms`],professor:{nome:`Profa. Raquel Vigolvino Lopes`,departamento:`Departamento de Ciências Exatas (DCX) · UFPB`,iniciais:`RVL`},download:{arquivo:`avd2026-2-lab-05.zip`,url:`releases/avd2026-2-lab-05.zip`},readme:`/labs/avd-2026-2/lab-05-planejamento-capacidade-web/README.md`}]}]};function tr(){let e=er.disciplinas.reduce((e,t)=>e+t.labs.length,0);return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)($n,{}),(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`section`,{className:`hero`,children:[(0,j.jsxs)(`div`,{className:`hero-badge`,"aria-label":`Projeto acadêmico vinculado à UFPB Campus IV`,children:[(0,j.jsx)(`span`,{className:`hero-badge__dot`,"aria-hidden":`true`}),(0,j.jsx)(`span`,{children:`Projeto acadêmico`}),(0,j.jsx)(`span`,{className:`hero-badge__sep`,"aria-hidden":`true`,children:`•`}),(0,j.jsx)(`span`,{children:`UFPB Campus IV`})]}),(0,j.jsx)(`h1`,{children:`LabDock: laboratórios práticos de disciplinas de forma fácil e rápida`}),(0,j.jsx)(`p`,{children:`Uma plataforma centralizada de laboratórios usando Docker para as disciplinas de Redes de Computadores, Sistemas Operacionais e Avaliação de Desempenho de Sistemas do curso de Sistemas de Informação e Ciência da Computação, Campus IV - UFPB.`}),(0,j.jsxs)(`div`,{className:`hero-actions`,children:[(0,j.jsx)(A,{to:`/laboratorios`,className:`btn-primary`,children:`Ver laboratórios`}),(0,j.jsx)(A,{to:`/sobre`,className:`btn-secondary`,children:`Como funciona`})]})]}),(0,j.jsxs)(`div`,{className:`stats`,children:[(0,j.jsxs)(`div`,{className:`stat`,children:[(0,j.jsx)(`div`,{className:`stat-n`,children:er.disciplinas.length}),(0,j.jsx)(`div`,{className:`stat-l`,children:`Disciplinas`})]}),(0,j.jsxs)(`div`,{className:`stat`,children:[(0,j.jsx)(`div`,{className:`stat-n`,children:e}),(0,j.jsx)(`div`,{className:`stat-l`,children:`Laboratórios`})]}),(0,j.jsxs)(`div`,{className:`stat`,children:[(0,j.jsx)(`div`,{className:`stat-n`,children:`Docker`}),(0,j.jsx)(`div`,{className:`stat-l`,children:`Tecnologia base`})]})]}),(0,j.jsxs)(`section`,{className:`section`,children:[(0,j.jsx)(`div`,{className:`section-title`,children:`Por que usar`}),(0,j.jsxs)(`div`,{className:`info-grid`,children:[(0,j.jsxs)(`div`,{className:`info-card`,children:[(0,j.jsx)(`div`,{className:`icon`,children:`💻`}),(0,j.jsx)(`h3`,{children:`Funciona em qualquer máquina`}),(0,j.jsx)(`p`,{children:`Windows, macOS ou Linux — o ambiente é sempre idêntico para todos.`})]}),(0,j.jsxs)(`div`,{className:`info-card`,children:[(0,j.jsx)(`div`,{className:`icon`,children:`⚡`}),(0,j.jsx)(`h3`,{children:`Zero tempo de setup`}),(0,j.jsx)(`p`,{children:`Baixe, descompacte e rode. O laboratório está pronto em instantes.`})]}),(0,j.jsxs)(`div`,{className:`info-card`,children:[(0,j.jsx)(`div`,{className:`icon`,children:`🔄`}),(0,j.jsx)(`h3`,{children:`Reiniciável a qualquer momento`}),(0,j.jsx)(`p`,{children:`Errou? Destrua o ambiente e recrie do zero com um comando.`})]}),(0,j.jsxs)(`div`,{className:`info-card`,children:[(0,j.jsx)(`div`,{className:`icon`,children:`📦`}),(0,j.jsx)(`h3`,{children:`Tudo incluso no download`}),(0,j.jsx)(`p`,{children:`Ambiente, instruções e exercícios vêm juntos num único arquivo.`})]})]}),(0,j.jsxs)(`div`,{className:`prereq`,children:[(0,j.jsx)(`span`,{children:`🐳`}),(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:`Pré-requisito:`}),` Docker instalado na sua máquina. Gratuito e disponível para Windows, macOS e Linux. `,(0,j.jsx)(`a`,{href:`https://docs.docker.com/get-docker/`,target:`_blank`,rel:`noreferrer`,children:`Como instalar →`})]})]})]})]})]})}function nr(){let e=`/labdock/`;return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)($n,{}),(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`page-hero`,children:[(0,j.jsx)(`h1`,{children:`Sobre o LabDock`}),(0,j.jsx)(`p`,{children:`Por que esse projeto foi criado e o que ele resolve.`})]}),(0,j.jsxs)(`div`,{className:`detail-body`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`div`,{className:`section-title`,children:`A motivação`}),(0,j.jsxs)(`div`,{className:`sobre-block`,children:[(0,j.jsx)(`p`,{children:`Em disciplinas como Sistemas Operacionais, Redes de Computadores e Avaliação de Desempenho de Sistemas, nem sempre apenas acompanhar a explicação do professor é suficiente para consolidar o conteúdo. Em muitos casos, o entendimento acontece de verdade quando o aluno consegue testar, observar e repetir aquele contexto na prática.`}),(0,j.jsx)(`p`,{children:`Pensando nisso, e em conjunto com os professores dessas disciplinas, foram criados laboratórios que reproduzem cenários próximos aos vistos em sala de aula. A proposta é sair do modelo em que o aluno apenas observa uma demonstração na máquina do professor e avançar para uma experiência em que ele também pode executar o laboratório por conta própria.`}),(0,j.jsx)(`div`,{className:`quote`,children:(0,j.jsx)(`p`,{children:`"A ideia do LabDock é transformar a aula em prática: o aluno vê, roda, testa e aprende no próprio ambiente."`})}),(0,j.jsx)(`p`,{children:`Com o LabDock, esses ambientes podem ser executados tanto no laboratório da universidade quanto em casa, na máquina do próprio estudante. O foco é dar autonomia para praticar mais, revisar melhor os assuntos e tornar o aprendizado menos passivo e mais aplicado.`})]})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`div`,{className:`section-title`,children:`Como funciona`}),(0,j.jsxs)(`div`,{className:`sobre-block`,children:[(0,j.jsx)(`p`,{children:`Cada laboratório é empacotado como um ambiente Docker. O professor define previamente as ferramentas, dependências e exercícios que farão parte da atividade, e essa configuração fica descrita nos arquivos do laboratório.`}),(0,j.jsxs)(`p`,{children:[`Com isso, o aluno não precisa reproduzir manualmente o ambiente na própria máquina. Ao baixar o arquivo `,(0,j.jsx)(`code`,{children:`.zip`}),` e executar `,(0,j.jsx)(`code`,{children:`docker compose up`}),`, ele inicia o mesmo conjunto de serviços e configurações preparado pelo professor. Como o laboratório roda em contêineres isolados e reproduzíveis, o comportamento tende a ser o mesmo em diferentes máquinas, seja no laboratório da universidade ou em casa.`]}),(0,j.jsxs)(`div`,{className:`flow-diagram`,"aria-label":`Fluxo de funcionamento do LabDock`,children:[(0,j.jsxs)(`div`,{className:`flow-step flow-step-professor`,children:[(0,j.jsx)(`strong`,{children:`Professor`}),(0,j.jsx)(`span`,{children:`Define ferramentas e exercícios do lab`})]}),(0,j.jsx)(`div`,{className:`flow-arrow`,"aria-hidden":`true`,children:`↓`}),(0,j.jsxs)(`div`,{className:`flow-step flow-step-platform`,children:[(0,j.jsx)(`strong`,{children:`Plataforma LabDock`}),(0,j.jsx)(`span`,{children:`Lab publicado e disponível para download`})]}),(0,j.jsx)(`div`,{className:`flow-arrow`,"aria-hidden":`true`,children:`↓`}),(0,j.jsxs)(`div`,{className:`flow-step flow-step-student`,children:[(0,j.jsx)(`strong`,{children:`Aluno`}),(0,j.jsx)(`span`,{children:`Baixa o .zip com 1 clique no site`})]}),(0,j.jsx)(`div`,{className:`flow-arrow`,"aria-hidden":`true`,children:`↓`}),(0,j.jsxs)(`div`,{className:`flow-step flow-step-docker`,children:[(0,j.jsx)(`strong`,{children:`docker compose up`}),(0,j.jsx)(`span`,{children:`Ambiente pronto em qualquer máquina`})]}),(0,j.jsxs)(`div`,{className:`flow-prereq`,children:[(0,j.jsx)(`strong`,{children:`Pré-requisito único`}),(0,j.jsx)(`span`,{children:`Docker instalado · Windows · MacOS · Linux`})]})]})]})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`div`,{className:`section-title`,children:`Instituição`}),(0,j.jsxs)(`div`,{className:`inst-card`,children:[(0,j.jsxs)(`div`,{className:`inst-content`,children:[(0,j.jsx)(`div`,{className:`inst-eyebrow`,children:`Projeto vinculado à`}),(0,j.jsx)(`div`,{className:`inst-name`,children:`Universidade Federal da Paraíba`}),(0,j.jsx)(`div`,{className:`inst-sub`,children:`Departamento de Ciências Exatas`}),(0,j.jsx)(`div`,{className:`inst-sub`,children:`Curso de Sistemas de Informação`})]}),(0,j.jsxs)(`div`,{className:`inst-logos`,"aria-label":`Marcas institucionais`,children:[(0,j.jsx)(`div`,{className:`inst-logo-box`,children:(0,j.jsx)(`img`,{className:`inst-logo`,src:`${e}brands/ufpb.png`,alt:`Logo da Universidade Federal da Paraíba`})}),(0,j.jsx)(`div`,{className:`inst-logo-box`,children:(0,j.jsx)(`img`,{className:`inst-logo inst-logo-dcx`,src:`${e}brands/dcx.png`,alt:`Logo do Departamento de Ciências Exatas`})}),(0,j.jsx)(`div`,{className:`inst-logo-box`,children:(0,j.jsx)(`img`,{className:`inst-logo inst-logo-si`,src:`${e}brands/si.png`,alt:`Logo do curso de Sistemas de Informação`})})]})]})]})]})]})]})}function rr(){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)($n,{}),(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`page-hero`,children:[(0,j.jsx)(`h1`,{children:`Laboratórios`}),(0,j.jsx)(`p`,{children:`Escolha a disciplina e selecione o laboratório que deseja realizar.`})]}),(0,j.jsx)(`div`,{className:`detail-body`,children:(0,j.jsx)(`div`,{className:`disc-list`,children:er.disciplinas.map(e=>(0,j.jsxs)(`div`,{className:`disc-card`,children:[(0,j.jsxs)(`div`,{className:`disc-header`,children:[(0,j.jsxs)(`div`,{className:`disc-tag`,children:[(0,j.jsx)(`div`,{className:`disc-dot`,style:{background:e.cor}}),(0,j.jsx)(`span`,{className:`disc-name`,children:e.nome})]}),(0,j.jsxs)(`span`,{className:`disc-count`,children:[e.labs.length,` laboratório`,e.labs.length>1?`s`:``]})]}),(0,j.jsx)(`div`,{className:`disc-labs`,children:e.labs.map(t=>(0,j.jsxs)(A,{to:`/laboratorios/${e.slug}/${t.slug}`,className:`lab-row`,children:[(0,j.jsxs)(`div`,{className:`lab-row-info`,children:[(0,j.jsx)(`span`,{children:`🧪`}),(0,j.jsx)(`span`,{children:t.nome})]}),(0,j.jsx)(`span`,{className:`lab-row-arrow`,children:`→`})]},t.slug))})]},e.slug))})})]})]})}var ir=Object.assign({"/labs/avaliacao/lab-01/README.md":`# Avaliação de Desempenho — Lab 01: Benchmarking de CPU e Memória

## Objetivo

Executar benchmarks de CPU sob diferentes cargas, coletar métricas de desempenho e visualizar os resultados em gráficos. O aluno irá comparar o comportamento do sistema com 1, 2 e 4 núcleos de CPU ativos e analisar os resultados visualmente no Datawrapper.

---

## Contexto: O que é benchmarking?

**Benchmark** é um teste padronizado que mede o desempenho de um sistema sob condições controladas. Na avaliação de desempenho, benchmarks são usados para:

- Comparar sistemas diferentes sob as mesmas condições
- Identificar gargalos de desempenho
- Verificar o impacto de mudanças de configuração
- Coletar dados para modelagem e análise

Neste laboratório, o benchmark vai simular carga de CPU e medir duas métricas fundamentais:

- **Throughput** — quantas operações o sistema consegue processar por segundo. Quanto maior, melhor.
- **Latência** — quanto tempo cada operação leva para ser concluída. Quanto menor, melhor.

---

## Pré-requisitos

- Docker e Docker Compose instalados
- Conhecimento básico de terminal Linux

---

## Como iniciar o laboratório

Abra um terminal nesta pasta e execute:

\`\`\`bash
docker compose up -d
docker compose exec avd-lab-01 bash --login
\`\`\`

---

## Exercícios

### Exercício 1 — Entendendo o benchmark

O \`sysbench\` é uma ferramenta profissional de benchmark usada para medir desempenho de CPU. O teste funciona assim: ele pede ao processador que calcule todos os números primos até um limite definido. Quanto mais rápido o processador, maior o número de **eventos por segundo**.

Execute um teste rápido para ver o formato da saída:

\`\`\`bash
sysbench cpu --cpu-max-prime=20000 --threads=1 --time=5 run
\`\`\`

Entendendo os parâmetros:
- \`--cpu-max-prime=20000\` — calcula primos até 20.000 (define a complexidade do teste)
- \`--threads=1\` — usa apenas 1 thread (1 núcleo de CPU)
- \`--time=5\` — roda por 5 segundos

Na saída, observe:
- **events per second** — throughput: quantas operações por segundo
- **avg latency** — latência média em milissegundos por operação
- **95th percentile** — 95% das operações terminaram em até esse tempo

> **Por que o percentil 95 importa?** A média pode esconder picos de lentidão. Se a latência média é 0.20ms mas o percentil 95 é 0.50ms, significa que 5% das operações são muito mais lentas — o que em sistemas reais causa problemas visíveis ao usuário.

---

### Exercício 2 — Executar o benchmark automatizado

O script \`benchmark.sh\` roda 3 cenários automaticamente e salva os resultados em CSV:

\`\`\`bash
./benchmark.sh
\`\`\`

Os 3 cenários testados são:

| Cenário | Núcleos | Duração |
|---|---|---|
| Carga Leve | 1 | 10s |
| Carga Média | 2 | 10s |
| Carga Alta | 4 | 10s |

Aguarde a conclusão. Para cada cenário, o script exibe throughput, latência e uso de CPU.

> **O que esperar?** Com mais núcleos, o throughput tende a aumentar. Mas esse ganho raramente é linear — dobrar os núcleos não necessariamente dobra o desempenho, por causa de overhead de sincronização entre threads.

---

### Exercício 3 — Verificar o arquivo CSV gerado

O script salva os resultados em \`resultados/benchmark.csv\`. Visualize o conteúdo:

\`\`\`bash
cat resultados/benchmark.csv
\`\`\`

O formato do CSV é:

\`\`\`
cenario,nucleo,duracao_s,eventos_por_seg,latencia_media_ms,uso_cpu_percent
Carga Leve,1,10,...
Carga Media,2,10,...
Carga Alta,4,10,...
\`\`\`

Copie toda a saída do comando — você vai colar no Datawrapper no Exercício 5.

---

### Exercício 4 — Observar o sistema durante a carga

Abra um **Terminal 2** nesta pasta e entre no container:

\`\`\`bash
docker compose exec avd-lab-01 bash --login
\`\`\`

No **Terminal 2**, inicie o monitor:

\`\`\`bash
htop
\`\`\`

No **Terminal 1**, rode o benchmark novamente:

\`\`\`bash
./benchmark.sh
\`\`\`

Observe no **Terminal 2**:
- As barras de CPU — quantas estão ativas e quanto de cada uma está sendo usado
- Como o uso de CPU muda entre os cenários de carga leve, média e alta
- A coluna \`%CPU\` dos processos em execução

Pressione \`q\` para sair do htop.

---

### Exercício 5 — Visualizar os resultados no Datawrapper

O **Datawrapper** é uma ferramenta gratuita de visualização de dados, sem precisar de conta ou planilha.

**Passo 1** — Acesse [datawrapper.de](https://datawrapper.de) e clique em **"Start creating"**.

**Passo 2** — Na tela de upload, clique em **"Copy & paste data table"** e cole todo o conteúdo do arquivo CSV — com cabeçalho e todas as linhas:

\`\`\`
cenario,nucleo,duracao_s,eventos_por_seg,latencia_media_ms,uso_cpu_percent
Carga Leve,1,10,...
Carga Media,2,10,...
Carga Alta,4,10,...
\`\`\`

**Passo 3** — Clique em **Proceed**. Na etapa **Check & Describe**, confirme que os dados aparecem corretamente na tabela e clique em **Proceed** novamente.

**Passo 4** — Na etapa **Visualize**, escolha **Column Chart** (gráfico de colunas).

**Passo 5** — Clique na aba **Refine**. Em **Columns → Select column**, escolha \`eventos_por_seg\` no dropdown. O gráfico vai mostrar o throughput de cada cenário.

**Passo 6** — Para o gráfico de latência, troque o dropdown para \`latencia_media_ms\` e observe como o gráfico muda automaticamente.

**Passo 7** — Para o gráfico de uso de CPU, troque para \`uso_cpu_percent\`.

**O que observar nos gráficos:**
- O throughput aumentou de forma linear com mais núcleos?
- A latência diminuiu, aumentou ou ficou estável?
- O uso de CPU acompanha proporcionalmente o número de núcleos?

---

### Exercício 6 — Análise dos resultados

Com base nos gráficos gerados, responda:

1. **Qual cenário obteve maior throughput?** O resultado era esperado? Por quê?
2. **O aumento de núcleos melhorou o desempenho de forma linear?** 2 núcleos dobrou o throughput em relação a 1?
3. **O que aconteceu com a latência ao aumentar os núcleos?**
4. **Se esse sistema fosse um servidor real**, qual cenário de carga você escolheria para operação normal? Por quê?

> **Conceito:** A relação entre carga e desempenho raramente é linear. Em teoria das filas — que você estudará nesta disciplina — isso é explicado pela **Lei de Amdahl**: o ganho de desempenho com paralelismo é limitado pela fração do trabalho que não pode ser paralelizada.

---

## Como encerrar o laboratório

\`\`\`bash
exit
docker compose down
\`\`\`

> Os resultados ficam salvos na pasta \`resultados/\` mesmo após encerrar o container.`,"/labs/avaliacao/lab-02/README.md":`# Avaliação de Desempenho — Lab 02: Throughput e Latência com Apache Bench

## Objetivo

Medir o desempenho de um servidor web sob diferentes níveis de carga, coletando métricas de throughput e latência. O aluno irá simular requisições HTTP com concorrência variada, observar o comportamento do servidor e visualizar os resultados no Datawrapper.

---

## Contexto: Throughput e Latência em sistemas web

Em sistemas web, as duas métricas mais importantes são:

- **Throughput** — quantas requisições o servidor consegue atender por segundo. Medido em **req/s**. Quanto maior, melhor.
- **Latência** — quanto tempo o servidor leva para responder uma requisição. Medido em **milissegundos**. Quanto menor, melhor.

A **concorrência** é o número de requisições simultâneas que chegam ao servidor. Quanto maior a concorrência, mais o servidor precisa dividir seus recursos — e o impacto no throughput e na latência revela os limites do sistema.

Neste laboratório também medimos:
- **Percentil 90 (p90)** — 90% das requisições foram respondidas em até esse tempo
- **Percentil 99 (p99)** — 99% das requisições foram respondidas em até esse tempo

Os percentis são mais importantes que a média em sistemas reais: um servidor pode ter latência média de 10ms mas p99 de 500ms — o que significa que 1% dos usuários esperam muito mais que os outros.

---

## Pré-requisitos

- Docker e Docker Compose instalados
- Conhecimento básico de terminal Linux

---

## Como iniciar o laboratório

Abra um terminal nesta pasta e execute:

\`\`\`bash
docker compose up -d
docker compose exec avd-lab-02 bash --login
\`\`\`

---

## Exercícios

### Exercício 1 — Iniciar o servidor web e verificar o funcionamento

O container já vem com o Apache instalado. Inicie o servidor:

\`\`\`bash
service apache2 start
\`\`\`

Verifique se está respondendo:

\`\`\`bash
curl http://localhost/
\`\`\`

A resposta deve mostrar o HTML da página de teste. Isso confirma que o servidor está pronto para receber requisições.

---

### Exercício 2 — Entendendo o Apache Bench

O **Apache Bench** (\`ab\`) é uma ferramenta de benchmark HTTP que simula múltiplos usuários acessando um servidor ao mesmo tempo. Execute um teste simples:

\`\`\`bash
ab -n 100 -c 1 http://localhost/
\`\`\`

Entendendo os parâmetros:
- \`-n 100\` — total de 100 requisições a serem feitas
- \`-c 1\` — apenas 1 requisição por vez (sem concorrência)

Na saída, observe:
- **Requests per second** — throughput: quantas requisições por segundo
- **Time per request** — latência média em milissegundos
- **Percentage of requests served within a certain time** — distribuição de latência (p50, p90, p99)

---

### Exercício 3 — Executar o benchmark automatizado

O script \`benchmark_web.sh\` roda 3 cenários de carga e salva os resultados:

\`\`\`bash
./benchmark_web.sh
\`\`\`

Os 3 cenários testados são:

| Cenário | Requisições | Concorrência |
|---|---|---|
| Carga Leve | 100 | 1 simultânea |
| Carga Média | 100 | 10 simultâneas |
| Carga Alta | 100 | 50 simultâneas |

Aguarde a conclusão. Para cada cenário, o script exibe throughput, latência média, p90 e p99.

> **O que esperar?** Com mais concorrência, o throughput pode aumentar até certo ponto — depois começa a cair porque o servidor fica sobrecarregado. A latência tende a aumentar com mais concorrência.

---

### Exercício 4 — Verificar o CSV gerado

\`\`\`bash
cat resultados/benchmark_web.csv
\`\`\`

O formato é:

\`\`\`
cenario,requisicoes,concorrencia,req_por_seg,latencia_media_ms,latencia_p90_ms,latencia_p99_ms
Carga Leve,100,1,...
Carga Media,100,10,...
Carga Alta,100,50,...
\`\`\`

Copie toda a saída — você vai usar no Exercício 6.

---

### Exercício 5 — Observar o servidor durante a carga

Abra um **Terminal 2** nesta pasta e entre no container:

\`\`\`bash
docker compose exec avd-lab-02 bash --login
\`\`\`

No **Terminal 2**, monitore o sistema:

\`\`\`bash
htop
\`\`\`

No **Terminal 1**, rode o benchmark novamente:

\`\`\`bash
./benchmark_web.sh
\`\`\`

Observe no **Terminal 2**:
- O uso de CPU durante cada cenário
- Como a carga muda conforme aumenta a concorrência
- Quais processos estão consumindo mais recursos

---

### Exercício 6 — Visualizar no Datawrapper

**Passo 1** — Acesse [datawrapper.de](https://datawrapper.de) e clique em **"Start creating"**.

**Passo 2** — Clique em **"Copy & paste data table"** e cole o conteúdo completo do CSV.

**Passo 3** — Clique em **Proceed** até chegar em **Visualize**.

**Passo 4** — Escolha **Column Chart**.

**Passo 5** — Na aba **Refine → Select column**, explore cada métrica:
- \`req_por_seg\` — throughput por cenário
- \`latencia_media_ms\` — latência média
- \`latencia_p90_ms\` — latência no percentil 90
- \`latencia_p99_ms\` — latência no percentil 99

**O que observar:**
- O throughput aumentou ou caiu com mais concorrência?
- A diferença entre latência média e p99 é grande? O que isso indica?
- Qual cenário representa o melhor equilíbrio entre throughput e latência?

---

### Exercício 7 — Análise dos resultados

Com base nos gráficos, responda:

1. **O throughput aumentou linearmente com a concorrência?**
2. **Qual foi o impacto no p99 ao passar de carga leve para alta?**
3. **Existe um ponto onde aumentar a concorrência prejudica o desempenho?**
4. **O que a diferença entre latência média e p99 revela sobre o comportamento do servidor?**
5. **Se esse fosse um servidor em produção**, qual nível de concorrência você configuraria como limite?

> **Conceito:** Em teoria das filas, esse comportamento é descrito pela **Lei de Little**: o número médio de requisições no sistema é igual ao throughput multiplicado pela latência média. Quando a concorrência sobe além da capacidade do servidor, a latência explode — é o ponto de saturação do sistema.

---

## Como encerrar o laboratório

\`\`\`bash
exit
docker compose down
\`\`\`

> Os resultados ficam salvos na pasta \`resultados/\` mesmo após encerrar o container.`,"/labs/avaliacao/lab-03/README.md":`# Avaliação de Desempenho — Lab 03: Simulação de Filas

## Objetivo

Simular o comportamento de uma fila M/M/1 sob diferentes níveis de carga, coletar métricas de tempo de espera, tamanho da fila e utilização do servidor, e observar como o sistema se comporta quando se aproxima da saturação.

---

## Contexto: Teoria das Filas

A **teoria das filas** é um ramo da matemática aplicada que modela sistemas onde chegadas e atendimentos ocorrem de forma aleatória. É amplamente usada em avaliação de desempenho de sistemas computacionais, redes e servidores.

### O modelo M/M/1

O modelo **M/M/1** é o mais simples e fundamental da teoria das filas:

- **Primeiro M** — chegadas seguem distribuição de Poisson (intervalos aleatórios com média constante)
- **Segundo M** — tempos de serviço seguem distribuição exponencial (aleatórios com média constante)
- **1** — um único servidor atendendo os clientes

### Parâmetros fundamentais

- **λ (lambda)** — taxa de chegada: quantos clientes chegam por segundo em média
- **μ (mu)** — taxa de serviço: quantos clientes o servidor consegue atender por segundo
- **ρ (rho)** — utilização do servidor: \`ρ = λ/μ\`

### A regra mais importante

Quando \`ρ < 1\`, o sistema é estável — o servidor consegue dar conta das chegadas. Quando \`ρ → 1\`, o sistema começa a saturar: a fila cresce indefinidamente e o tempo de espera explode. Este é o comportamento que você vai observar neste laboratório.

---

## Pré-requisitos

- Docker e Docker Compose instalados
- Conhecimento básico de terminal Linux
- Noções de probabilidade e distribuições (desejável)

---

## Como iniciar o laboratório

Abra um terminal nesta pasta e execute:

\`\`\`bash
docker compose up -d
docker compose exec avd-lab-03 bash --login
\`\`\`

---

## Exercícios

### Exercício 1 — Explorar o código do simulador

Antes de rodar a simulação, leia o código para entender o que está sendo simulado:

\`\`\`bash
cat simulador.py
\`\`\`

Identifique no código:
- O valor de \`taxa_servico\` — quantos clientes o servidor atende por segundo
- Os 4 cenários simulados e suas taxas de chegada
- O que cada métrica coletada representa

> **Por que simulação?** Em sistemas reais, testar o comportamento próximo à saturação pode derrubar o serviço. A simulação permite estudar esses cenários com segurança, em qualquer escala de tempo.

---

### Exercício 2 — Rodar a simulação

Execute o simulador:

\`\`\`bash
./rodar_simulacao.sh
\`\`\`

Os 4 cenários simulados são:

| Cenário | Taxa chegada (λ) | Utilização (ρ) |
|---|---|---|
| Carga Leve | 3 clientes/s | 30% |
| Carga Média | 5 clientes/s | 50% |
| Carga Alta | 7 clientes/s | 70% |
| Carga Crítica | 9 clientes/s | 90% |

O servidor atende **10 clientes/s** em todos os cenários. Observe como as métricas mudam conforme a utilização aumenta.

---

### Exercício 3 — Verificar o CSV gerado

\`\`\`bash
cat resultados/simulacao_fila.csv
\`\`\`

O formato é:

\`\`\`
cenario,taxa_chegada,utilizacao_pct,espera_media_ms,tempo_sistema_ms,tamanho_fila_medio
Carga Leve (ρ=0.3),3,30.0,...
Carga Media (ρ=0.5),5,50.0,...
Carga Alta (ρ=0.7),7,70.0,...
Carga Critica (ρ=0.9),9,90.0,...
\`\`\`

Copie toda a saída — você vai usar no Exercício 5.

---

### Exercício 4 — Calcular os valores teóricos e comparar

A fila M/M/1 tem fórmulas fechadas que permitem calcular os valores esperados teoricamente. Compare os resultados da simulação com a teoria:

**Fórmulas M/M/1:**

- Utilização: \`ρ = λ/μ\`
- Tempo médio de espera na fila: \`Wq = ρ / (μ - λ)\`
- Tempo médio no sistema: \`W = 1 / (μ - λ)\`
- Tamanho médio da fila: \`Lq = ρ² / (1 - ρ)\`

Para o cenário de **Carga Alta** (λ=7, μ=10):

\`\`\`
ρ = 7/10 = 0.7
Wq = 0.7 / (10 - 7) = 0.233s = 233ms
W  = 1 / (10 - 7)   = 0.333s = 333ms
Lq = 0.49 / 0.3     = 1.63 clientes
\`\`\`

Compare esses valores com o que o simulador gerou. A diferença existe porque a simulação usa números aleatórios — com mais clientes simulados, os valores convergem para a teoria.

---

### Exercício 5 — Visualizar no Datawrapper

**Passo 1** — Acesse [datawrapper.de](https://datawrapper.de) e clique em **"Start creating"**.

**Passo 2** — Clique em **"Copy & paste data table"** e cole o CSV completo.

**Passo 3** — Clique em **Proceed** até chegar em **Visualize**.

**Passo 4** — Escolha **Column Chart**.

**Passo 5** — Na aba **Refine → Select column**, explore cada métrica:
- \`espera_media_ms\` — tempo médio de espera na fila
- \`tempo_sistema_ms\` — tempo total no sistema
- \`tamanho_fila_medio\` — quantos clientes aguardam em média

**O que observar:**
- Como a espera média muda entre ρ=0.3 e ρ=0.9?
- O crescimento é linear ou exponencial?
- O que acontece com o tamanho da fila quando ρ se aproxima de 1?

---

### Exercício 6 — Análise dos resultados

Com base nos gráficos e nos valores teóricos, responda:

1. **A espera média cresce de forma linear com a utilização?** O que isso implica para o projeto de sistemas?
2. **Qual a diferença entre ρ=0.7 e ρ=0.9 em termos de tempo de espera?** O resultado surpreende?
3. **Por que sistemas reais nunca devem operar com ρ próximo de 1?**
4. **Se o servidor fosse duas vezes mais rápido (μ=20)**, qual seria o impacto na espera para o cenário de carga crítica?
5. **Como esse modelo se relaciona com o que você observou no Lab 02** (Apache Bench)?

> **Conclusão:** A teoria das filas mostra que a relação entre utilização e tempo de espera é altamente não-linear. Um sistema com 70% de utilização pode ser razoável, mas com 90% a espera pode ser 3 a 10 vezes maior. Por isso, sistemas em produção geralmente são dimensionados para operar entre 50% e 70% de utilização — deixando margem para picos de carga.

---

## Como encerrar o laboratório

\`\`\`bash
exit
docker compose down
\`\`\`

> Os resultados ficam salvos na pasta \`resultados/\` mesmo após encerrar o container.`,"/labs/avd-2026-2/lab-01-variabilidade-merge-sort/README.md":`# LabDock

## Avaliação de Desempenho de Sistemas (2026.2)

### Lab 01 — Variabilidade e Comparação de Desempenho

**Professora:** Raquel Vigolvino Lopes

## Objetivo

Você vai descobrir, na prática, por que medir o tempo de um programa uma
única vez não basta. Vamos comparar duas versões do mesmo algoritmo de
ordenação, o **Merge Sort**: uma escrita em Python e outra em Java. Ao final,
você terá dados e gráficos para discutir variabilidade, tempo, memória e
escalabilidade.

## Antes de começar: a ideia do experimento

Pense assim: se você cronometrar todo dia o tempo que leva pra ir de casa até
a faculdade, pela mesma rota, você não vai ter o mesmo tempo todo dia. Um dia
tem mais trânsito, outro dia o sinal fecha, outro dia você anda um pouco mais
rápido sem nem perceber. O tempo “real” da viagem varia, mesmo que o trajeto
seja sempre o mesmo.

Com programas de computador é parecido: rodar o mesmo código, sobre os mesmos
dados, duas vezes seguidas, não vai dar exatamente o mesmo tempo. Isso é
normal — e é exatamente isso que você vai comprovar neste laboratório.

Essa diferença pode acontecer porque outros programas usam o computador ao
mesmo tempo, porque o sistema operacional alterna a atenção entre tarefas, ou
porque dados usados recentemente ficam temporariamente mais fáceis de acessar.
No Java, também existe a preparação automática do código para execução pela
máquina virtual, chamada **JIT** (*Just-In-Time*): nas primeiras execuções, ela
pode alterar um pouco os tempos observados.

Para uma comparação justa, faremos várias repetições e depois olharemos para
os resultados como um conjunto, usando medidas como média, mediana e desvio
padrão. Esse planejamento — decidir entradas, repetições e como resumir os
dados antes de concluir algo — é chamado de **planejamento experimental**.

## Pré-requisitos

- Docker e Docker Compose instalados.
- Um terminal aberto na pasta deste laboratório.
- Noções de complexidade de algoritmos ajudam, mas não são obrigatórias.

> **O que é Docker?** Pense nele como uma caixa pronta para o laboratório:
> dentro dela já estão Python, Java e as demais ferramentas necessárias. Você
> usa os comandos abaixo para abrir essa caixa, sem precisar instalar cada
> ferramenta separadamente no seu computador.

## Resumo rápido: comandos e resultado esperado

Execute estes comandos **depois de entrar no container**, como explicado na
próxima seção.

| O que fazer | Comando | O que esperar |
|---|---|---|
| 1. Criar uma lista de números para ordenar | \`python3 scripts/gerar_entrada.py 50000 entrada.txt\` | \`Arquivo 'entrada.txt' gerado com 50000 números (modo: aleatorio).\` |
| 2. Rodar o experimento | \`./scripts/executar_experimento.sh entrada.txt 50000\` | Linhas \`Executando python...\` e \`Executando java...\`; no fim, \`✔ Experimento concluído!\` |
| 3. Ver os resultados | \`cat resultados/experimento.csv\` | Uma tabela de texto com os tempos e a memória de cada execução |

> **Importante:** depois de gerar a entrada, use o **mesmo número** no
> comando do experimento. Esse número é registrado no CSV; se não bater, sua
> tabela ficará identificada incorretamente.
>
> \`\`\`bash
> python3 scripts/gerar_entrada.py 200000 entrada.txt
> ./scripts/executar_experimento.sh entrada.txt 200000
> #                                              ^^^^^^ tem que bater com o número acima
> \`\`\`

## Como iniciar o laboratório

1. Abra um terminal nesta pasta.
2. Inicie a caixa do laboratório em segundo plano:

   \`\`\`bash
   docker compose up -d
   \`\`\`

   Você deverá ver mensagens informando que o serviço foi criado ou iniciado.
   O \`-d\` significa “em segundo plano”: o container continua rodando enquanto
   você usa o terminal.

3. Entre no ambiente do laboratório:

   \`\`\`bash
   docker compose exec avd2026-2-lab-01 bash --login
   \`\`\`

   Se deu certo, o começo da linha do terminal muda para algo parecido com
   isto, indicando que você está dentro do container:

   \`\`\`text
   root@...:/lab#
   \`\`\`

Os comandos dos exercícios a seguir devem ser executados **dentro desse
ambiente**, a menos que seja indicado o contrário.

## Exercícios

### Exercício 1 — Conhecer as duas implementações

Antes de medir, veja o que será comparado:

\`\`\`bash
cat merge_sort.py
cat MergeSort.java
\`\`\`

Os dois arquivos implementam o **Merge Sort**, um jeito de ordenar números que
funciona como organizar um baralho: você divide o monte em partes menores até
ficar fácil lidar com elas e depois junta as partes já ordenadas. A parte em
que a função chama a si mesma para resolver pedaços menores é a **recursão**.
A parte que junta dois pedaços ordenados é a **mesclagem** (\`merge\`).

Ao ler os arquivos, identifique:

- Onde acontece a recursão em cada linguagem.
- Onde acontece a mesclagem (\`merge\`).
- Onde cada programa verifica a corretude no final — isto é, confirma que o
  resultado realmente ficou em ordem.

Não precisa alterar o código. A ideia é perceber que os dois programas fazem a
mesma tarefa; assim, as diferenças medidas podem ser discutidas em relação às
linguagens e ao ambiente de execução.

### Exercício 2 — Gerar uma entrada e fazer a primeira medição

Primeiro, crie uma lista com 50 mil números:

\`\`\`bash
python3 scripts/gerar_entrada.py 50000 entrada.txt
\`\`\`

Saída esperada:

\`\`\`text
Arquivo 'entrada.txt' gerado com 50000 números (modo: aleatorio).
\`\`\`

O primeiro número é o tamanho da lista. Por padrão, os números são criados em
ordem aleatória. Se quiser testar uma lista crescente ou decrescente, acrescente
o modo ao final do comando:

\`\`\`bash
python3 scripts/gerar_entrada.py 50000 entrada.txt decrescente
\`\`\`

Saída esperada:

\`\`\`text
Arquivo 'entrada.txt' gerado com 50000 números (modo: decrescente).
\`\`\`

Agora execute o experimento. Ele roda Python e Java cinco vezes cada e guarda
as medições:

\`\`\`bash
./scripts/executar_experimento.sh entrada.txt 50000
\`\`\`

Você verá mensagens parecidas com estas; os valores de tempo não serão iguais
aos do exemplo e podem variar entre execuções:

\`\`\`text
Compilando MergeSort.java...
Executando python (execução 1/5, tamanho=50000)...
...
Executando java (execução 5/5, tamanho=50000)...

✔ Experimento concluído! Resultados salvos em resultados/experimento.csv
\`\`\`

Se quiser fazer dez repetições em vez de cinco, passe o terceiro argumento:

\`\`\`bash
./scripts/executar_experimento.sh entrada.txt 50000 10
\`\`\`

Abra o arquivo criado:

\`\`\`bash
cat resultados/experimento.csv
\`\`\`

Ele terá um cabeçalho e uma linha para cada execução, por exemplo:

\`\`\`text
linguagem,tamanho_entrada,execucao,tempo_real_s,tempo_usuario_s,tempo_sistema_s,memoria_kb
python,50000,1,0.123,0.110,0.010,12345
java,50000,1,0.087,0.070,0.010,45678
\`\`\`

Os valores acima são apenas ilustrativos. O arquivo CSV é uma tabela em texto:
cada vírgula separa uma coluna. Ele é acumulativo, então novas execuções são
adicionadas ao final do mesmo arquivo.

#### O que cada tempo significa?

Imagine que você cronometra uma receita:

- **Tempo real** (*wall clock*) é o tempo do relógio na parede: começa quando
  você inicia e termina quando tudo acabou, inclusive esperas. É o tempo que
  você mediria com um cronômetro.
- **Tempo de usuário** é a parte do tempo de CPU usada pelo próprio programa,
  como comparar números e montar listas.
- **Tempo de sistema** é a parte do tempo de CPU usada para pedir ajuda ao
  sistema operacional, por exemplo ao ler o arquivo de entrada.
- **Memória** é o maior espaço de memória ocupado pelo programa durante a
  execução, medido aqui em kilobytes (KB).

Em uma máquina sem outras tarefas pesadas, o tempo real costuma ser próximo da
soma do tempo de usuário com o tempo de sistema. Mas essa relação pode mudar
quando há concorrência por CPU, espera por recursos ou outras atividades no
computador. Esse custo extra de coordenação e espera é chamado de **overhead**.

### Exercício 3 — Observar a variação entre execuções

Use **o mesmo tamanho de entrada** e observe as linhas no CSV de uma mesma
linguagem. Você pode repetir o comando anterior para acrescentar mais dados:

\`\`\`bash
./scripts/executar_experimento.sh entrada.txt 50000
cat resultados/experimento.csv
\`\`\`

Compare, por exemplo, todas as linhas que começam com \`python,50000\` e depois
as que começam com \`java,50000\`.

- Os tempos são idênticos entre repetições ou variam?
- Calcule manualmente, ou em uma planilha, a média e o desvio padrão de
  \`tempo_real_s\` para cada linguagem nesse tamanho. A **média** é um valor
  central; o **desvio padrão** mostra o quanto as medições se espalham em torno
  dessa média.
- O desvio padrão ficou pequeno (medições mais consistentes) ou grande
  (medições mais variáveis)? O que isso diz sobre confiar em apenas uma rodada?

### Exercício 4 — Testar diferentes tamanhos de entrada

Repita os exercícios 2 e 3 para **pelo menos três tamanhos diferentes**. Uma
boa sequência para começar é 10 mil, 100 mil e 1 milhão de números:

\`\`\`bash
python3 scripts/gerar_entrada.py 10000 entrada-10000.txt
./scripts/executar_experimento.sh entrada-10000.txt 10000

python3 scripts/gerar_entrada.py 100000 entrada-100000.txt
./scripts/executar_experimento.sh entrada-100000.txt 100000

python3 scripts/gerar_entrada.py 1000000 entrada-1000000.txt
./scripts/executar_experimento.sh entrada-1000000.txt 1000000
\`\`\`

> **Importante:** em cada par de comandos, o tamanho informado ao gerar o
> arquivo precisa ser o mesmo tamanho informado ao executar o experimento.

Você também pode testar os modos \`aleatorio\`, \`crescente\` e \`decrescente\` para
investigar se a ordem inicial dos números faz diferença. Como o script acumula
os resultados, o arquivo \`resultados/experimento.csv\` deverá ter linhas de
Python e Java para todos os tamanhos escolhidos.

> **Atenção:** entradas grandes podem levar alguns segundos. Isso não é erro:
> é parte do que você está observando. Se o computador ficar lento, comece com
> tamanhos menores e aumente aos poucos.

Aqui entra a ideia de **escalabilidade**: observe como o tempo muda quando a
quantidade de números aumenta. É como comparar o tempo de organizar 10 papéis,
100 papéis e mil papéis: se a pilha cresce, o trabalho também cresce, mas nem
sempre na mesma proporção. O Merge Sort tem complexidade teórica
\`O(n log n)\`, que descreve como o trabalho tende a crescer conforme \`n\`, o
tamanho da entrada, aumenta.

#### Para discutir após os testes

Use suas medições para responder às perguntas abaixo. Elas ajudam a transformar
os números do CSV em uma análise de desempenho:

1. **Observação inicial.** Qual foi o tempo de execução das duas versões
   (Python e Java) com entradas pequenas? Houve diferença significativa?
2. **Escalando a entrada.** O que acontece com os tempos de execução quando
   você aumenta o tamanho da entrada? Quem parece mais rápido em cada cenário?
3. **Ponto de virada.** Você percebeu alguma diferença na comparação das duas
   versões ao aumentar a entrada? Os resultados se invertem em algum momento?
4. **Reflexão sobre causas.** Por que você acha que Python pode parecer mais
   rápido em entradas pequenas, mas Java tende a melhorar em entradas maiores?
5. **Questão crítica.** O que esses resultados dizem sobre como devemos avaliar
   o desempenho de linguagens diferentes? É suficiente rodar apenas uma vez
   com uma entrada pequena?
6. **Conexão prática.** Em quais tipos de aplicações você acha que Python seria
   mais vantajoso e em quais Java poderia se destacar?

### Exercício 5 — Criar gráficos com a ferramenta que preferir

Copie o conteúdo de \`resultados/experimento.csv\` — ou baixe esse arquivo — e
monte os gráficos na ferramenta com que você se sentir mais confortável. O
[Datawrapper](https://www.datawrapper.de/) é uma sugestão, mas não é
obrigatório: você também pode usar Planilhas Google, Excel, LibreOffice Calc ou
outra ferramenta de gráficos.

Se escolher o Datawrapper:

1. Acesse o site e clique em **Start creating**.
2. Escolha **Copy & paste data table** e cole o conteúdo do CSV.
3. Clique em **Proceed** até chegar à etapa **Visualize**.
4. Escolha um gráfico adequado para comparar as linguagens. Para tempo médio,
   um gráfico de linhas pode usar o tamanho da entrada no eixo X e o tempo no
   eixo Y, com uma linha para Python e outra para Java.

Produza pelo menos dois gráficos:

- **Tempo de execução versus tamanho da entrada**, comparando Python e Java.
- Um gráfico à sua escolha usando **memória** ou outra métrica relevante.

Se houver mais de uma execução para cada tamanho, calcule a média antes de
montar o gráfico de tempo médio. Assim, uma execução excepcionalmente rápida ou
lenta terá menos peso na sua conclusão.

### Exercício 6 — Relatório final

Com os dados e gráficos em mãos, escreva um relatório curto. Ele pode ficar
neste README, em um documento separado ou no formato informado pela professora.
Responda às cinco perguntas abaixo:

1. **Comparação entre linguagens.** Qual implementação foi mais rápida? Isso
   se manteve para todos os tamanhos testados, ou houve alguma inversão? Se
   houve, a que você atribui essa mudança? *Dica: pense no que acontece antes
   de o algoritmo começar a rodar em cada linguagem, inclusive a preparação
   automática do Java (JIT).*
2. **Variabilidade.** Com base no Exercício 3, uma única execução seria
   suficiente para afirmar qual linguagem é mais rápida? Por quê?
3. **Escalabilidade.** No gráfico de tempo versus tamanho, o crescimento parece
   **linear**? Um crescimento linear desenha aproximadamente uma reta: dobrar
   a entrada tende a dobrar o tempo. O que você observou se aproxima disso ou
   é mais acentuado? Relacione a resposta à complexidade teórica do Merge Sort.
4. **Memória.** O consumo de memória cresce da mesma forma que o tempo? Alguma
   linguagem usa consistentemente mais memória que a outra?
5. **Métrica adicional.** Além de tempo e memória, proponha uma métrica que
   seria interessante medir — por exemplo, energia, operações de leitura e
   escrita (I/O), ou quantidade de comparações. Explique por que ela importa e,
   se possível, como poderia medi-la.

## Como encerrar o laboratório

Quando terminar, saia do container e desligue o ambiente:

\`\`\`bash
exit
docker compose down
\`\`\`

Saída esperada após o segundo comando: mensagens informando que o container e
a rede foram removidos. Seus resultados continuam na pasta \`resultados/\`, mesmo
depois de encerrar o container.
`,"/labs/avd-2026-2/lab-02-comparacao-compressao-ic/README.md":`# LabDock
## Avaliação de Desempenho de Sistemas (2026.2)
### Lab 02 — Comparação de Algoritmos de Compressão com Intervalos de Confiança

**Professora:** Raquel Vigolvino Lopes

## Objetivo

Comparar algoritmos de compressão usando medições repetidas, intervalos
de confiança e experimentos pareados, observando o compromisso entre
tempo de execução e tamanho final do arquivo comprimido.

## Contexto

Em avaliações de desempenho, frequentemente precisamos decidir qual
alternativa é "melhor" entre várias opções. No entanto, essa decisão
raramente deve ser baseada em uma única execução. Medições de tempo
podem variar, e métodos diferentes podem apresentar vantagens em
métricas diferentes.

Neste laboratório, você vai comparar métodos de compressão disponíveis
em sistemas Linux:

- \`zip\`
- \`tar.gz\` (tar + gzip)
- \`tar.bz2\` (tar + bzip2)
- \`tar.xz\` (tar + xz)

O \`tar\` sozinho apenas empacota arquivos. A compressão acontece quando
ele é combinado com algoritmos como \`gzip\`, \`bzip2\` ou \`xz\`.

O experimento será **pareado**: os mesmos conjuntos de arquivos serão
comprimidos por todos os métodos. Isso permite calcular a diferença
entre métodos para cada conjunto de dados e, a partir dessas
diferenças, construir um intervalo de confiança da diferença média.

## Pré-requisitos

- Docker e Docker Compose instalados
- Conhecimento básico de terminal Linux
- Noções iniciais de média, desvio padrão e intervalo de confiança

## Como iniciar o laboratório

Abra um terminal nesta pasta e execute:

\`\`\`bash
docker compose up -d
docker compose exec avd2026-2-lab-02 bash --login
\`\`\`

## Exercícios

### Exercício 1 — Empacotar, comprimir e formular hipóteses

Antes de executar o experimento completo, faça um teste pequeno para
observar a diferença entre apenas empacotar arquivos e realmente
comprimi-los:

\`\`\`bash
mkdir -p teste-compressao
printf "LabDock LabDock LabDock LabDock LabDock\\n%.0s" {1..200} > teste-compressao/exemplo.txt

tar -cf exemplo.tar teste-compressao
zip -qr exemplo.zip teste-compressao
tar -czf exemplo.tar.gz teste-compressao
tar -cjf exemplo.tar.bz2 teste-compressao
tar -cJf exemplo.tar.xz teste-compressao

ls -lh exemplo.tar exemplo.zip exemplo.tar.gz exemplo.tar.bz2 exemplo.tar.xz
\`\`\`

O arquivo \`.tar\` apenas empacota o diretório em um único arquivo. Já
os arquivos \`.zip\`, \`.tar.gz\`, \`.tar.bz2\` e \`.tar.xz\` comprimem usando
algoritmos e formatos diferentes.

Responda:

- O arquivo \`.tar\` ficou menor que os arquivos comprimidos? Por quê?
- Por que \`tar.gz\`, \`tar.bz2\` e \`tar.xz\` aparecem juntos com \`tar\`?
- Antes de medir, qual método você espera que seja mais rápido?
- Antes de medir, qual método você espera que gere o menor arquivo?
- Você espera que o método mais rápido também gere o menor arquivo?
  Justifique sua hipótese.

### Exercício 2 — Gerar conjuntos de arquivos

Gere os conjuntos de arquivos que serão usados no experimento:

\`\`\`bash
./scripts/gerar_datasets.sh
\`\`\`

Por padrão, o script cria a pasta \`dados/\` com diferentes conjuntos de
conteúdo, todos com aproximadamente o mesmo tamanho total:

- \`texto\`: arquivos textuais com frases repetidas
- \`csv\`: tabelas simulando medições de desempenho
- \`codigo\`: arquivos de código-fonte Python
- \`repetitivo\`: conteúdo altamente redundante
- \`aleatorio\`: conteúdo com menor padrão aparente

Você também pode escolher o tamanho aproximado de cada conjunto. Os
exemplos abaixo geram conjuntos de cerca de \`1M\` e \`10M\` cada:

\`\`\`bash
./scripts/gerar_datasets.sh dados 1M
./scripts/gerar_datasets.sh dados 10M
\`\`\`

Observe os tamanhos gerados:

\`\`\`bash
du -sh dados/*
\`\`\`

Responda:

- Quais conjuntos você espera que comprimam melhor?
- Quais conjuntos você espera que comprimam pior?
- Por que o tipo de dado pode influenciar a taxa de compressão?

### Exercício 3 — Executar o experimento

Execute o experimento com 10 repetições:

\`\`\`bash
./scripts/executar_experimento.sh dados 10
\`\`\`

O script comprime cada conjunto de arquivos usando \`zip\`, \`tar.gz\`,
\`tar.bz2\` e \`tar.xz\`. Para cada combinação, ele mede:

- tempo real de execução
- tempo de usuário
- tempo de sistema
- uso máximo de memória
- tamanho original
- tamanho comprimido
- taxa de compressão

Os resultados são salvos em:

\`\`\`bash
resultados/experimento.csv
\`\`\`

Cada linha representa uma execução:

\`\`\`text
dataset,metodo,repeticao,tempo_real_s,tempo_usuario_s,tempo_sistema_s,memoria_kb,tamanho_original_bytes,tamanho_comprimido_bytes,taxa_compressao,arquivo_saida
\`\`\`

A taxa de compressão é calculada como:

\`\`\`text
tamanho_comprimido / tamanho_original
\`\`\`

Quanto menor a taxa, maior foi a redução de tamanho.

### Exercício 4 — Calcular intervalos de confiança

Analise os resultados de tempo real:

\`\`\`bash
python3 scripts/analisar_resultados.py resultados/experimento.csv
\`\`\`

O script mostra:

- a média de cada método em cada conjunto de dados
- a margem do intervalo de confiança de 95%
- o limite inferior e superior do intervalo
- a diferença pareada entre dois métodos

Por padrão, a comparação pareada é:

\`\`\`text
tar.bz2 - tar.gz
\`\`\`

Ou seja, valores positivos indicam que \`tar.bz2\` foi mais lento que
\`tar.gz\` para aquela métrica; valores negativos indicam que foi mais
rápido.

Você pode comparar outros métodos:

\`\`\`bash
python3 scripts/analisar_resultados.py resultados/experimento.csv --baseline tar.gz --comparado tar.xz
python3 scripts/analisar_resultados.py resultados/experimento.csv --baseline zip --comparado tar.gz
\`\`\`

Também é possível analisar o tamanho final:

\`\`\`bash
python3 scripts/analisar_resultados.py resultados/experimento.csv --metrica taxa_compressao --baseline tar.gz --comparado tar.xz
\`\`\`

Responda:

- O intervalo de confiança da diferença inclui zero?
- Se inclui zero, o que isso sugere sobre a diferença entre os métodos?
- Se não inclui zero, qual método apresentou melhor desempenho para a
  métrica analisada?

### Exercício 5 — Visualizar no Datawrapper

Copie o conteúdo de \`resultados/experimento.csv\` e importe no
[Datawrapper](https://www.datawrapper.de/):

1. Acesse datawrapper.de e clique em **Start creating**
2. Clique em **Copy & paste data table** e cole o conteúdo do CSV
3. Clique em **Proceed** até chegar em **Visualize**
4. Escolha gráficos adequados para comparar os métodos

Produza pelo menos dois gráficos:

- **Tempo médio de compressão por método e dataset**
- **Taxa de compressão por método e dataset**

Sugestões:

- gráfico de barras agrupadas para comparar métodos por dataset
- gráfico de pontos para mostrar tempo versus taxa de compressão
- gráfico de linhas se você decidir criar datasets com tamanhos
  diferentes

### Exercício 6 — Alterar o experimento

Agora modifique o experimento para investigar uma nova pergunta. Você
pode:

- criar seus próprios arquivos dentro de \`dados/\`
- remover alguns datasets e manter apenas os que deseja analisar
- aumentar o número de repetições
- comparar apenas dois métodos
- criar datasets de tamanhos diferentes

Exemplos:

\`\`\`bash
./scripts/executar_experimento.sh dados 30
python3 scripts/analisar_resultados.py resultados/experimento.csv --baseline tar.bz2 --comparado tar.xz
\`\`\`

Se você quiser recomeçar do zero:

\`\`\`bash
rm -rf resultados
./scripts/executar_experimento.sh dados 10
\`\`\`

### Exercício 7 — Relatório final

Com base nos dados coletados, nos intervalos de confiança e nos
gráficos produzidos, escreva um relatório curto respondendo:

1. **Tempo de compressão.** Qual método foi mais rápido? Isso se
   manteve em todos os tipos de arquivo?
2. **Tamanho final.** Qual método gerou os menores arquivos? Ele também
   foi o mais rápido?
3. **Compromisso entre métricas.** Existe uma troca entre tempo de
   execução e taxa de compressão? Explique usando seus dados.
4. **Experimento pareado.** Por que faz sentido comparar os métodos
   usando os mesmos datasets?
5. **Intervalo de confiança da diferença.** Em alguma comparação o
   intervalo incluiu zero? O que isso significa?
6. **Influência do tipo de dado.** Os resultados mudaram entre texto,
   CSV, código, dados repetitivos e dados aleatórios?
7. **Decisão prática.** Se você precisasse escolher um método para
   comprimir muitos arquivos em um servidor, qual escolheria? Depende
   do objetivo ser economizar tempo ou espaço?

## Como encerrar o laboratório

\`\`\`bash
exit
docker compose down
\`\`\`

Os dados em \`dados/\` e os resultados em \`resultados/\` ficam salvos na
pasta do laboratório mesmo após encerrar o container.
`,"/labs/avd-2026-2/lab-03-regressao-linear-desempenho/README.md":`# LabDock
## Avaliação de Desempenho de Sistemas (2026.2)
### Lab 03 — Regressão Linear para Predição de Desempenho

**Professora:** Raquel Vigolvino Lopes

## Objetivo

Explorar dados de compressão e construir modelos de regressão linear
simples e múltipla. Antes de ajustar os modelos, você analisará a
relação entre as variáveis por meio de gráficos de dispersão e da
correlação de Pearson.

## Contexto

Nos laboratórios anteriores, você observou a variabilidade das
medições e comparou alternativas usando intervalos de confiança. Neste
laboratório, a pergunta muda: será possível usar características de um
cenário para prever uma métrica de desempenho?

O experimento mantém o método de compressão fixo como \`tar.gz\` e varia
três características dos conjuntos de arquivos, que poderão ser usadas
como variáveis preditoras:

- \`tamanho_total_mb\`: tamanho total do conjunto de arquivos;
- \`quantidade_arquivos\`: número de arquivos no conjunto;
- \`repetitividade_pct\`: percentual de conteúdo repetitivo nos arquivos.

Após explorar os dados, escolha uma das seguintes métricas de tempo
como variável resposta:

- \`tempo_real_s\`: tempo decorrido total;
- \`tempo_usuario_s\`: tempo de CPU gasto em modo usuário;
- \`tempo_sistema_s\`: tempo de CPU gasto pelo sistema operacional.

Com uma variável preditora, você terá uma **regressão linear simples**:

\`\`\`text
tempo_usuario_s = b0 + b1 * tamanho_total_mb
\`\`\`

Com duas variáveis preditoras, terá uma **regressão linear múltipla**:

\`\`\`text
tempo_usuario_s = b0 + b1 * tamanho_total_mb + b2 * repetitividade_pct
\`\`\`

As repetições de cada cenário são usadas para calcular uma média antes
do ajuste dos modelos. Assim, medições repetidas registram a
variabilidade, mas não são tratadas como novos cenários experimentais.

## Pré-requisitos

- Docker e Docker Compose instalados;
- conhecimento básico de terminal Linux;
- noções iniciais de média, gráficos e correlação.

## Como iniciar o laboratório

Abra um terminal nesta pasta e execute:

\`\`\`bash
docker compose up -d
docker compose exec avd2026-2-lab-03 bash --login
\`\`\`

## Exercícios

### Exercício 1 — Formular hipóteses

Antes de gerar os dados, responda:

- Um conjunto maior deve aumentar o tempo de usuário durante a
  compressão? Por quê?
- Mantendo o tamanho total igual, um conjunto com muitos arquivos deve
  afetar o tempo real? Por quê?
- A repetitividade pode afetar os tempos medidos? Como?

Essas respostas são hipóteses. Você vai confrontá-las com os gráficos,
as correlações e os modelos ajustados.

### Exercício 2 — Gerar cenários controlados

Gere os cenários do experimento:

\`\`\`bash
python3 scripts/gerar_cenarios.py
\`\`\`

O comando cria 27 cenários, combinando três valores para cada variável:

| Variável | Valores padrão |
| --- | --- |
| Tamanho total | 1 MB, 4 MB e 8 MB |
| Quantidade de arquivos | 5, 50 e 200 |
| Repetitividade | 20%, 60% e 95% |

As combinações ficam em \`dados/cenarios/\`. O arquivo
\`dados/cenarios.csv\` registra as características de cada cenário.
Os dados são sintéticos: a repetitividade representa a proporção de
bytes construídos a partir de um padrão repetido. Ao gerar novamente os
cenários, o conteúdo anterior da pasta \`dados/\` é substituído.

Antes da execução completa, você pode testar o fluxo com oito cenários:

\`\`\`bash
python3 scripts/gerar_cenarios.py --tamanhos-mb 1,2 --quantidades-arquivos 5,50 --repetitividades 20,95
\`\`\`

Depois do teste, execute novamente o comando sem parâmetros para gerar
os 27 cenários da atividade principal.

Observe o manifesto:

\`\`\`bash
cat dados/cenarios.csv
\`\`\`

### Exercício 3 — Coletar as medições

Execute cinco repetições para cada cenário:

\`\`\`bash
./scripts/executar_experimentos.sh dados 5
\`\`\`

O script salva uma linha por execução em:

\`\`\`text
resultados/experimento.csv
\`\`\`

Além das variáveis dos cenários, o arquivo registra \`tempo_real_s\`,
\`tempo_usuario_s\`, \`tempo_sistema_s\`, memória, tamanho comprimido e
taxa de compressão. Cada nova execução substitui o CSV e remove os
arquivos comprimidos de execuções anteriores. Como os tempos podem ser
curtos, evite executar outras tarefas pesadas durante a coleta.

### Exercício 4 — Explorar os dados antes da regressão

Escolha inicialmente uma variável resposta e gere os gráficos de
dispersão e a matriz de correlação de Pearson. Por exemplo, para
explorar o tempo real:

\`\`\`bash
python3 scripts/explorar_dados.py resultados/experimento.csv --resposta tempo_real_s
\`\`\`

Repita para \`tempo_usuario_s\` e, caso apresente variação suficiente,
para \`tempo_sistema_s\`:

\`\`\`bash
python3 scripts/explorar_dados.py resultados/experimento.csv --resposta tempo_usuario_s
python3 scripts/explorar_dados.py resultados/experimento.csv --resposta tempo_sistema_s
\`\`\`

O script cria, em \`resultados/exploracao/\`:

- um gráfico de dispersão da resposta escolhida contra cada preditor;
- \`matriz_correlacao.svg\`, com as correlações entre todas as variáveis;
- \`matriz_correlacao.csv\`, para inspeção em uma planilha.

Analise:

1. Há uma relação aproximadamente linear entre a resposta e cada
   preditor?
2. Quais preditores têm maior correlação, em valor absoluto, com a
   resposta escolhida?
3. Há preditores muito correlacionados entre si? Isso pode indicar
   multicolinearidade e tornar a interpretação de uma regressão
   múltipla menos confiável.

Não existe uma variável resposta obrigatória. Escolha a que apresentar
relações mais úteis para a análise e justifique essa escolha com os
gráficos e as correlações observadas.

### Exercício 5 — Regressão linear simples

Escolha uma variável resposta e **um preditor indicado pela exploração**.
Por exemplo, se \`quantidade_arquivos\` tiver relação linear com
\`tempo_real_s\`, execute:

\`\`\`bash
python3 scripts/analisar_regressao.py resultados/experimento.csv --resposta tempo_real_s --preditores quantidade_arquivos
\`\`\`

Se os gráficos indicarem que \`tamanho_total_mb\` explica melhor o tempo
de usuário, você pode ajustar outro modelo:

\`\`\`bash
python3 scripts/analisar_regressao.py resultados/experimento.csv --resposta tempo_usuario_s --preditores tamanho_total_mb
\`\`\`

O script informa a equação ajustada, \`R2\`, \`R2 ajustado\`, \`RMSE\`, \`MAE\`
e o coeficiente padronizado. Um \`R2 ajustado\` pode ser menor que \`R2\`,
ou até negativo, quando o modelo explica pouco da variação observada.

Em uma regressão simples, interprete o coeficiente como uma associação
nos cenários observados. Ela não isola os efeitos das demais variáveis
do experimento.

### Exercício 6 — Regressão linear múltipla

Escolha a mesma resposta e dois preditores que tenham relação com ela,
mas que não apresentem correlação excessiva entre si. Por exemplo:

\`\`\`bash
python3 scripts/analisar_regressao.py resultados/experimento.csv --resposta tempo_usuario_s --preditores tamanho_total_mb repetitividade_pct
\`\`\`

Compare o modelo múltiplo com os modelos simples correspondentes.
Além dos coeficientes na unidade original, a saída mostra coeficientes
padronizados. Eles ajudam a comparar a intensidade da associação entre
preditores com unidades diferentes, mas não representam causalidade.

Responda:

- O \`R2 ajustado\` melhorou ao adicionar o segundo preditor? A melhora
  parece relevante?
- Os erros do modelo (\`RMSE\` e \`MAE\`) são pequenos na escala da resposta
  escolhida?
- Os preditores escolhidos apresentam multicolinearidade preocupante?
- Algum coeficiente teve sinal contrário ao esperado? Como isso pode
  ser explicado?

Um modelo linear é apenas uma aproximação. Ele pode produzir uma
previsão negativa para um tempo; isso não representa um tempo negativo
real, mas uma limitação do modelo para aquela combinação de variáveis.

### Exercício 7 — Relatório final

Escreva um relatório curto respondendo:

1. Qual variável resposta você escolheu e por quê?
2. O que os gráficos de dispersão e as correlações de Pearson mostraram?
3. Qual modelo simples apresentou o melhor ajuste?
4. Qual modelo múltiplo você testou? Os preditores escolhidos tinham
   correlação forte entre si?
5. A inclusão do segundo preditor trouxe uma melhora relevante no
   \`R2 ajustado\`?
6. Quais limitações e fontes de variabilidade permanecem fora do modelo?

## Como encerrar o laboratório

\`\`\`bash
exit
docker compose down
\`\`\`
`,"/labs/avd-2026-2/lab-04-paralelismo-escalabilidade-primos/README.md":`# LabDock
## Avaliação de Desempenho de Sistemas (2026.2)
### Lab 04 — Paralelismo e Escalabilidade na Busca de Primos

**Professora:** Raquel Vigolvino Lopes

## Objetivo

Investigar como o número de threads e o tamanho da carga de trabalho
afetam o tempo de execução e a utilização de CPU de um programa Java
paralelo.

## Contexto

O programa procura números primos no intervalo de 1 até um limite
informado. Ele divide esse intervalo entre as threads solicitadas e
soma as quantidades encontradas em cada parte. O resultado deve ser
igual para todas as configurações; o que muda é o custo da execução.

Neste experimento, \`numero_maximo\` representa a carga de trabalho e
\`threads\` representa o grau de paralelismo solicitado. A utilização de
CPU registrada é a média do processo Java como percentual da capacidade
total de processamento disponibilizada ao container. O número de
processadores disponíveis também aparece no CSV.

## Pré-requisitos

- Docker e Docker Compose instalados;
- noções básicas de terminal Linux;
- conceitos iniciais de tempo de execução, CPU e threads.

## Como iniciar

Na pasta do laboratório, execute:

\`\`\`bash
docker compose up -d --build
docker compose exec avd2026-2-lab-04 bash --login
\`\`\`

## Exercícios

### Exercício 1 — Conhecer o ambiente e o programa

Registre no relatório o modelo de CPU, a memória e o sistema operacional
do computador hospedeiro. Consulte essas informações nas configurações
do seu sistema, fora do container. Depois, no container, consulte o
ambiente que executará o benchmark:

\`\`\`bash
nproc
java -version
\`\`\`

Antes de medir, leia \`BenchmarkNumerosPrimos.java\`. Identifique como o
intervalo é dividido e como as contagens parciais são combinadas.

### Exercício 2 — Efeito do número de threads

Mantenha \`numero_maximo\` fixo em 1000000 (ou outro valor grande que você desejar) e varie o número de threads.
Inclua 1 thread, valores intermediários, inclua o valor de \`nproc\` e também valores acima de \`nproc\`. Ajuste a lista do exemplo à quantidade de processadores disponível no seu container. O programa aceita até \`numero_maximo\`
threads, embora usar tantas threads não seja uma escolha recomendada. Escolha um valor de repetições a serem executadas de cada cenário (ideal é 30). No exemplo abaixo estão configuradas 5 repetições de cada experimento.

\`\`\`bash
./scripts/executar_experimentos.sh 1,2,4,8 1000000 5 resultados/threads.csv
\`\`\`

O programa faz uma rodada de aquecimento e as repetições na mesma JVM para cada configuração; somente as repetições entram no CSV. Cada medição cria o conjunto de threads dentro do intervalo cronometrado.
No arquivo \`threads.csv\`, agrupe as linhas por \`threads\` e calcule a média de \`tempo_ms\` e \`utilizacao_cpu_pct\`. Faça um gráfico de threads por tempo médio e outro de threads por utilização média. Explique por que adicionar
threads pode deixar de trazer ganhos ou até aumentar o tempo.

### Exercício 3 — Efeito do tamanho da carga

Escolha uma quantidade de threads a partir dos resultados anteriores e mantenha-a fixa. Varie o limite da busca:

\`\`\`bash
./scripts/executar_experimentos.sh 4 1000000,2000000,3000000,4000000 30 resultados/carga.csv
\`\`\`

No arquivo \`carga.csv\`, agrupe as linhas por \`numero_maximo\` e calcule a média de \`tempo_ms\`. Faça um gráfico do limite de busca por tempo médio. Discuta se o crescimento observado parece proporcional e quais fatores
podem explicar diferenças.

Se os valores estiverem muito altos e o experimento demorar muito (mais de 10min) pra rodar, pode alterar os valores. Execute o experimento com uma quantidade grande de repetições de forma que você possa estudar a cauda dos tempos de execução. Em geral, os contratos de nível de serviço falam de tempo médio de resposta (ou execução) e também da cauda desses tempos (que são, por exemplo, os temos de resposta no percentil 90, 95 ou 99).

### Exercício 4 — Relatório

No relatório você tem que contextualizar bem os experimentos que executou, por que escolheu os valores que escolheu, justificar quantidade de repetições, justificar a decisão pela quantidade de threads a ser usada no segundo experimento.

Use tabelas e gráficos construídos a partir dos dados nos arquivos CSVs para responder questões interessantes (algumas listadas abaixo mas pode acrescentar outras). Apresente também os intervalos de confiança da média de suas métricas para a comparação adequada; faça um estudo da cauda do tempo de execução e veja se existe algum modelo de regressão limear que possa prever o tempo de execução com base no número de threads e no número usado para encontrar primos menores que ele. 

1. Como o número de threads afetou o tempo de execução e a utilização de CPU?
2. Qual configuração de threads foi mais adequada nesta máquina? Por quê?
3. O resultado seria necessariamente igual em outra máquina ou com outro limite de recursos no container?
4. Como o aumento de \`numero_maximo\` afetou o tempo de execução?
5. O programa apresentou escalabilidade nos valores medidos? Justifique e discuta custos de criação/sincronização das threads e limites de CPU.
6. Qual o tempo de resposta dos 5% das execuções mais lentas de cada cenário?

## Sobre as medições

O valor 1000000 acompanha o exemplo da prática, mas a busca pode terminar rápido demais para comparar configurações em algumas máquinas. Nesse caso, use limites maiores e registre os valores utilizados. Para cada
configuração, o programa faz uma execução de aquecimento na mesma JVM, descarta essa medição e grava as repetições seguintes. Outros processos, limites do Docker e diferenças de hardware também podem alterar os resultados. Compare medições feitas no mesmo ambiente e interprete a utilização de CPU junto com o tempo.

## Encerrar

\`\`\`bash
exit
docker compose down
\`\`\`
`,"/labs/avd-2026-2/lab-05-planejamento-capacidade-web/README.md":`# Lab 05 — Planejamento de Capacidade de um Serviço Web

**Disciplina:** Avaliação de Desempenho de Sistemas  
**Conteúdos:** modelagem, leis operacionais e simulação de eventos discretos

Uma empresa deseja avaliar a capacidade do seu serviço web diante de um possível aumento na demanda. O serviço possui três camadas. Cada requisição passa primeiro pelo front-end e depois pelo back-end, com um servidor e uma fila FIFO por camada na configuração inicial. O banco de dados tem capacidade superprovisionada e seu tempo de processamento é considerado desprezível.

Você vai caracterizar a carga com base em um trace, implementar e verificar um simulador e usar os resultados para recomendar uma configuração de infraestrutura.

## Preparação

Na pasta extraída do ZIP, execute:

\`\`\`bash
docker compose run --rm avd2026-2-lab-05
\`\`\`

Os arquivos editados no contêiner ficam salvos na pasta do laboratório. Se já tiver Python 3.10 ou superior, você também pode executar os scripts diretamente dessa pasta. Eles usam apenas a biblioteca padrão.

O arquivo \`traces/servico-web.csv\` é um trace sintético com janela de observação de **0 a 60.000 ms**. Cada linha representa uma requisição, com as colunas \`id\`, \`chegada_ms\`, \`tipo\`, \`frontend_ms\` e \`backend_ms\`. As duas últimas colunas são demandas de serviço em milissegundos. Há consultas, buscas e atualizações. O arquivo \`traces/verificacao.csv\` contém um caso pequeno para conferência manual.

## Etapa 1 — Caracterização da carga

1. Calcule a taxa média de chegada em requisições por segundo usando a janela completa. Faça um gráfico da taxa ao longo do tempo com janelas de duração fixa.
2. Identifique períodos de baixa, média e alta intensidade e justifique a escolha dos intervalos.
3. Calcule as frequências dos tipos e suas demandas de serviço nas duas camadas. Calcule também as demandas médias por camada para o trace completo e para cada período selecionado.
4. Estime o limite de vazão da configuração de dois servidores em série, um por camada, por \`X_max = 1 / max(D_front, D_back)\`. Use demandas em segundos para obter requisições por segundo. Identifique o gargalo potencial e compare as estimativas entre períodos.

**Discussão:** as médias globais são suficientes para identificar problemas durante os picos?

## Etapa 2 — Implementação do simulador

Complete a função \`simular\` em \`simulador.py\`. O código inicial lê o trace e entrega as requisições à função.

- Reproduza os instantes de chegada. Modele uma agenda de eventos, o início e o fim do atendimento e uma fila FIFO compartilhada por camada. Ao terminar no front-end, a requisição entra imediatamente no back-end.
- Comece com o sistema vazio e processe o trace até drenar as duas filas. Para empates de horário, documente a ordem de processamento e preserve a ordem FIFO entre chegadas simultâneas.
- Registre por requisição a chegada externa, a chegada em cada camada e os instantes de início e fim de cada atendimento. Calcule a espera em cada fila e o tempo de resposta da chegada externa à saída do back-end. Exporte os registros em CSV.
- Calcule vazão, utilização, espera, tempo de resposta e número médio de requisições no sistema. Para medir o número médio, integre a quantidade de requisições no sistema entre eventos e divida pelo tempo de observação. Inclua requisições em fila e em serviço.

## Etapa 3 — Verificação

Use a mesma janela, de zero à última saída, para todas as medidas desta etapa. Distinga essa janela da janela de chegadas da Etapa 1. Repita a verificação com o trace principal e preserve as unidades nas contas.

| Lei | O que conferir |
| --- | --- |
| Fluxo Forçado | \`X_i = V_i × X\`, com uma visita por camada para cada requisição concluída. |
| Utilização | \`U_i = X_i × S_i\`, usando o tempo médio de serviço \`S_i\` e a vazão da camada na mesma unidade de tempo. Compare com a fração de tempo ocupado medida na simulação. |
| Demanda de Serviço | \`D_i = V_i × S_i = U_i / X\` para um servidor na camada. Compare com a demanda calculada a partir do trace. |
| Little | \`L = X × R\`. Compare com o número médio calculado integrando a ocupação, usando a mesma fronteira do sistema para \`L\`, \`X\` e \`R\`. |

Confira também a ordem e os horários de atendimento usando \`traces/verificacao.csv\`. Os intervalos de serviço esperados no front-end são \`[0,4]\`, \`[4,7]\` e \`[7,9]\` ms. No back-end são \`[4,14]\`, \`[14,19]\` e \`[19,20]\` ms. Os tempos de resposta são **14, 18 e 15 ms**. Explique eventuais diferenças.

**Discussão:** que tipos de erro podem passar despercebidos mesmo quando as leis operacionais fecham?

## Etapa 4 — Intensidades de carga

Divida os instantes de chegada, medidos desde zero, pelo fator desejado. Isso comprime proporcionalmente os intervalos sem alterar a ordem, os tipos e as demandas do trace. A janela de chegadas também é dividida pelo fator.

| Cenário | Fator de carga |
| --- | ---: |
| Original | 1,0 |
| A | 1,25 |
| B | 1,5 |
| C | 2,0 |

\`\`\`bash
python3 preparar_trace.py traces/servico-web.csv 1.25 resultados/cenario-a.csv
python3 preparar_trace.py traces/servico-web.csv 1.5 resultados/cenario-b.csv
python3 preparar_trace.py traces/servico-web.csv 2 resultados/cenario-c.csv
\`\`\`

Execute seu simulador para todos os cenários e faça gráficos de utilização por camada, vazão e tempo médio de resposta em função da carga. Identifique recursos próximos da saturação e analise o tamanho das filas ao longo do tempo, especialmente durante os picos. Registre quanto tempo a fila leva para drenar depois do fim da janela de chegadas.

**Discussão:** a vazão e o tempo de resposta mudaram na mesma proporção que a taxa de chegada?

## Distribuição e cauda do tempo de resposta

Para **cada combinação de carga e infraestrutura avaliada**, calcule a média, a mediana, o P90, o P95 e o P99. Informe o método usado para calcular os percentis. Faça um histograma ou gráfico de distribuição acumulada e use uma visualização para a cauda, como a curva da fração de requisições acima de cada tempo.

Meça a fração de requisições com resposta **superior a 300 ms**. Compare como a cauda evolui com a carga e com a utilização dos recursos. Explore se as alternativas de capacidade reduzem também os tempos mais elevados.

**Discussão:** uma configuração com média inferior a 300 ms pode oferecer uma experiência ruim a parte das requisições? Use as medições para justificar.

## Etapa 5 — Planejamento de capacidade

A empresa quer suportar **50% de aumento na taxa de chegada**, mantendo o **tempo médio de resposta abaixo de 300 ms**. Use o cenário B, com fator 1,5.

1. Avalie o cumprimento do requisito na configuração atual e identifique a camada limitante.
2. Proponha e implemente pelo menos duas alternativas. Você pode adicionar servidores atrás de uma fila FIFO comum ou modelar servidores mais rápidos, justificando a redução nas demandas. Registre a capacidade instalada e a ocupação de cada servidor ou a utilização média da camada.
3. Compare as configurações usando a mesma carga. Apresente vazão, utilização, filas, tempo médio e métricas de cauda. Recomende uma configuração e justifique a decisão.

**Discussão:** o que acontece se, ao ampliar a capacidade do gargalo inicial, outra camada passar a limitar o desempenho?

## Entregáveis

- Código-fonte do simulador.
- Scripts de análise e transformação dos traces.
- Gráficos e tabelas dos experimentos.
- Relatório técnico com a modelagem, a verificação, os resultados e a recomendação de capacidade. Explicite as hipóteses e limitações, incluindo o uso de um trace finito, a simplificação do banco de dados e as fronteiras de observação.
`,"/labs/redes/lab-01/README.md":`# Redes de Computadores — Lab 01: Cliente-Servidor TCP

## Objetivo

Compreender na prática o modelo cliente-servidor utilizando o protocolo TCP/IP. O aluno irá iniciar dois containers em uma rede virtual Docker, observar a comunicação TCP, enviar mensagens entre os containers e simular situações de falha de rede.

---

## Pré-requisitos

- Docker e Docker Compose instalados
- Conhecimento básico de terminal Linux
- Noções de endereçamento IP e portas

---

## Como iniciar o laboratório

Abra um terminal nesta pasta e execute:

\`\`\`bash
docker compose up -d
\`\`\`

Em seguida, entre no container do cliente (**Terminal 1**):

\`\`\`bash
docker compose exec cliente bash --login
\`\`\`

> Este será o terminal principal do aluno durante o laboratório.

---

## Exercícios

### Exercício 1 — Conectar o cliente ao servidor

No **Terminal 1** (dentro do container), execute:

\`\`\`bash
python3 client.py
\`\`\`

Experimente enviar as seguintes mensagens e observe as respostas:
- \`oi\`
- \`hora\`
- qualquer texto livre (será ecoado de volta)
- \`sair\` para encerrar a conexão

---

### Exercício 2 — Observar os logs do servidor

Abra um **Terminal 2** nesta pasta (fora do container) e execute:

\`\`\`bash
docker compose logs -f servidor
\`\`\`

Volte ao **Terminal 1**, execute \`python3 client.py\` novamente e envie mensagens. Observe os logs aparecendo em tempo real no **Terminal 2**.

---

### Exercício 3 — Verificar a rede entre os containers

No **Terminal 1** (dentro do container), verifique as interfaces de rede:

\`\`\`bash
ip addr
\`\`\`

Teste a conectividade com o servidor via ping:

\`\`\`bash
ping servidor
\`\`\`

Use \`Ctrl+C\` para interromper o ping.

---

### Exercício 4 — Capturar tráfego com tcpdump

No **Terminal 1** (dentro do container), inicie a captura de tráfego TCP na porta 9000:

\`\`\`bash
tcpdump -i eth0 port 9000 -v
\`\`\`

Abra um **Terminal 3** nesta pasta e entre no container novamente:

\`\`\`bash
docker compose exec cliente bash --login
\`\`\`

Execute o cliente Python nesse novo terminal:

\`\`\`bash
python3 client.py
\`\`\`

Envie mensagens e observe o handshake TCP (SYN, SYN-ACK, ACK) sendo capturado no **Terminal 1**.

---

### Exercício 5 — Simular queda do servidor

No **Terminal 1**, execute o cliente Python:

\`\`\`bash
python3 client.py
\`\`\`

Com o cliente em execução, abra um **Terminal 2** nesta pasta e pare o servidor:

\`\`\`bash
docker compose stop servidor
\`\`\`

Observe no **Terminal 1** o que acontece com a conexão TCP quando o servidor cai.

Depois reinicie o servidor no **Terminal 2**:

\`\`\`bash
docker compose start servidor
\`\`\`

E tente conectar novamente no **Terminal 1**:

\`\`\`bash
python3 client.py
\`\`\`

---

### Exercício 6 — Conectar usando netcat

No **Terminal 1** (dentro do container), conecte diretamente com netcat, sem usar o script Python:

\`\`\`bash
nc servidor 9000
\`\`\`

Digite mensagens manualmente e observe as respostas do servidor. Use \`Ctrl+C\` para encerrar.

---

## Como encerrar o laboratório

No **Terminal 1**, saia do container:

\`\`\`bash
exit
\`\`\`

No **Terminal 2**, derrube os containers:

\`\`\`bash
docker compose down
\`\`\``,"/labs/redes/lab-02/README.md":`# Redes de Computadores — Lab 02: Análise de Tráfego com tcpdump

## Objetivo

Capturar e analisar tráfego de rede em tempo real utilizando o tcpdump. O aluno irá gerar diferentes tipos de tráfego (HTTP, DNS, ICMP) e observar como os pacotes trafegam nas camadas do modelo TCP/IP, identificando protocolos, endereços e portas.

---

## Pré-requisitos

- Docker e Docker Compose instalados
- Conhecimento básico de terminal Linux
- Noções dos modelos OSI e TCP/IP

---

## Como iniciar o laboratório

Abra um terminal nesta pasta e execute:

\`\`\`bash
docker compose up -d
docker compose exec analisador bash --login
\`\`\`

---

## Exercícios

### Exercício 1 — Listar interfaces de rede

Antes de capturar, verifique quais interfaces estão disponíveis:

\`\`\`bash
tcpdump -D
\`\`\`

\`\`\`bash
ip addr
\`\`\`

Anote o nome da interface principal (geralmente \`eth0\`).

---

### Exercício 2 — Capturar tráfego ICMP (ping)

Abra um **Terminal 2** nesta pasta e entre no container:

\`\`\`bash
docker compose exec analisador bash --login
\`\`\`

No **Terminal 1**, inicie a captura de pacotes ICMP:

\`\`\`bash
tcpdump -i eth0 icmp -v
\`\`\`

No **Terminal 2**, gere tráfego com ping:

\`\`\`bash
ping -c 4 8.8.8.8
\`\`\`

Observe no **Terminal 1** os pacotes ICMP Echo Request e Echo Reply sendo capturados. Use \`Ctrl+C\` para parar a captura.

---

### Exercício 3 — Capturar tráfego DNS

No **Terminal 1**, capture apenas tráfego DNS (porta 53):

\`\`\`bash
tcpdump -i any port 53 -v
\`\`\`

No **Terminal 2**, faça uma consulta DNS:

\`\`\`bash
dig google.com
\`\`\`

\`\`\`bash
dig github.com
\`\`\`

Observe no **Terminal 1** as queries DNS e as respostas com os endereços IP resolvidos.

---

### Exercício 4 — Capturar tráfego HTTP

No **Terminal 1**, capture tráfego na porta 80:

\`\`\`bash
tcpdump -i eth0 port 80 -v
\`\`\`

No **Terminal 2**, faça uma requisição HTTP:

\`\`\`bash
curl -v http://example.com
\`\`\`

Observe o handshake TCP (SYN, SYN-ACK, ACK) e os dados HTTP trafegando.

---

### Exercício 5 — Filtrar por host

No **Terminal 1**, capture apenas pacotes de um host específico:

\`\`\`bash
tcpdump -i eth0 host 8.8.8.8 -v
\`\`\`

No **Terminal 2**, gere tráfego para esse host:

\`\`\`bash
ping -c 4 8.8.8.8
dig @8.8.8.8 google.com
\`\`\`

Observe que apenas os pacotes destinados ou originados de \`8.8.8.8\` aparecem na captura.

---

### Exercício 6 — Salvar captura em arquivo

Capture o tráfego e salve em um arquivo \`.pcap\` para análise posterior:

\`\`\`bash
tcpdump -i eth0 -w /lab/captura.pcap -c 20
\`\`\`

Em outro terminal, gere tráfego variado:

\`\`\`bash
ping -c 5 8.8.8.8
curl http://example.com
dig google.com
\`\`\`

Depois leia o arquivo capturado:

\`\`\`bash
tcpdump -r /lab/captura.pcap -v
\`\`\`

---

## Como encerrar o laboratório

No terminal dentro do container:

\`\`\`bash
exit
\`\`\`

No terminal fora do container:

\`\`\`bash
docker compose down
\`\`\``,"/labs/redes/lab-03/README.md":`# Redes de Computadores — Lab 03: Roteamento entre Redes

## Objetivo

Compreender na prática como o roteamento conecta redes distintas. O aluno irá configurar rotas estáticas entre dois hosts em sub-redes diferentes, usando um container como roteador, observando como os pacotes trafegam entre as redes.

---

## Topologia

\`\`\`
[host-a]  192.168.1.2
    |
  rede-a (192.168.1.0/24)
    |
[roteador] 192.168.1.254 <--> 192.168.2.254
    |
  rede-b (192.168.2.0/24)
    |
[host-b]  192.168.2.2
\`\`\`

---

## Pré-requisitos

- Docker e Docker Compose instalados
- Conhecimento básico de terminal Linux
- Noções de endereçamento IP e sub-redes

---

## Como iniciar o laboratório

Abra um terminal nesta pasta e execute:

\`\`\`bash
docker compose up -d
\`\`\`

Abra 3 terminais, um para cada container:

**Terminal 1 — roteador:**
\`\`\`bash
docker compose exec roteador bash --login
\`\`\`

**Terminal 2 — host-a:**
\`\`\`bash
docker compose exec host-a bash --login
\`\`\`

**Terminal 3 — host-b:**
\`\`\`bash
docker compose exec host-b bash --login
\`\`\`

---

## Exercícios

### Exercício 1 — Verificar endereços IP de cada container

Em cada terminal, execute:

\`\`\`bash
ip addr
\`\`\`

Confirme os endereços:
- \`roteador\` → \`192.168.1.254\` e \`192.168.2.254\`
- \`host-a\` → \`192.168.1.2\`
- \`host-b\` → \`192.168.2.2\`

---

### Exercício 2 — Testar conectividade na mesma rede

No **Terminal 2** (host-a), teste o ping para o roteador:

\`\`\`bash
ping -c 4 192.168.1.254
\`\`\`

No **Terminal 3** (host-b), teste o ping para o roteador:

\`\`\`bash
ping -c 4 192.168.2.254
\`\`\`

Ambos devem funcionar pois estão na mesma sub-rede que o roteador.

---

### Exercício 3 — Testar conectividade entre redes (sem rota)

No **Terminal 2** (host-a), tente pingar o host-b:

\`\`\`bash
ping -c 4 192.168.2.2
\`\`\`

Observe que **não funciona** — o host-a não sabe como chegar à rede \`192.168.2.0/24\`.

---

### Exercício 4 — Configurar rotas estáticas

No **Terminal 2** (host-a), adicione uma rota para a rede-b via roteador:

\`\`\`bash
ip route add 192.168.2.0/24 via 192.168.1.254
\`\`\`

No **Terminal 3** (host-b), adicione uma rota para a rede-a via roteador:

\`\`\`bash
ip route add 192.168.1.0/24 via 192.168.2.254
\`\`\`

Verifique as rotas configuradas em cada host:

\`\`\`bash
ip route
\`\`\`

---

### Exercício 5 — Testar conectividade entre redes (com rota)

No **Terminal 2** (host-a), tente pingar o host-b novamente:

\`\`\`bash
ping -c 4 192.168.2.2
\`\`\`

Agora deve funcionar! O pacote sai do host-a, passa pelo roteador e chega ao host-b.

---

### Exercício 6 — Observar o roteamento com tcpdump

No **Terminal 1** (roteador), capture o tráfego em todas as interfaces:

\`\`\`bash
tcpdump -i any icmp -v
\`\`\`

No **Terminal 2** (host-a), execute o ping:

\`\`\`bash
ping -c 4 192.168.2.2
\`\`\`

Observe no **Terminal 1** os pacotes chegando pela \`rede-a\` e sendo encaminhados para a \`rede-b\`.

---

## Como encerrar o laboratório

Em cada terminal dentro dos containers:

\`\`\`bash
exit
\`\`\`

No terminal fora dos containers:

\`\`\`bash
docker compose down
\`\`\``,"/labs/so/lab-01/README.md":`# SO — Lab 01: Gerenciamento de Processos

## Objetivo
Explorar o gerenciamento de processos em um sistema Linux, observando como o sistema operacional aloca recursos, cria e encerra processos e monitora CPU e memória em tempo real.

## Pré-requisitos
- Docker instalado na máquina
- Docker Compose instalado

## Como iniciar o laboratório

Suba o container com o comando abaixo. O \`-d\` significa que ele vai rodar em segundo plano (detached), sem travar o terminal:
\`\`\`bash
docker compose up -d
\`\`\`

Agora entre dentro do container para começar os exercícios. É como "entrar" em outra máquina Linux:
\`\`\`bash
docker compose exec so-lab-01 bash --login
\`\`\`

---

## Exercícios

### Exercício 1 — Listando processos

O comando \`ps aux\` mostra todos os processos que estão rodando no sistema no momento. Cada linha é um processo diferente. As colunas mais importantes são:
- **PID** — identificador único do processo
- **%CPU** — quanto de processador ele está usando
- **%MEM** — quanto de memória ele está usando
- **COMMAND** — qual programa está rodando

\`\`\`bash
ps aux
\`\`\`

Para listar os 10 processos que mais consomem CPU, do maior para o menor:
\`\`\`bash
ps aux --sort=-%cpu | head -10
\`\`\`
> \`--sort=-%cpu\` ordena pela coluna CPU em ordem decrescente. \`head -10\` pega apenas as 10 primeiras linhas.

---

### Exercício 2 — Monitorando em tempo real

O \`htop\` é um monitor interativo — ele atualiza as informações automaticamente a cada segundo, como um "gerenciador de tarefas" do Linux:
\`\`\`bash
htop
\`\`\`
Observe as colunas **PID**, **CPU%**, **MEM%** e **TIME**. Pressione \`q\` para sair.

---

### Exercício 3 — Criando processos em paralelo

O comando \`sleep 300\` cria um processo que simplesmente "dorme" por 300 segundos sem fazer nada. O \`&\` no final faz ele rodar em segundo plano, liberando o terminal para o próximo comando:
\`\`\`bash
sleep 300 &
sleep 300 &
sleep 300 &
\`\`\`

Agora liste os processos para ver os 3 que acabou de criar. O \`grep sleep\` filtra apenas as linhas que contém a palavra "sleep":
\`\`\`bash
ps aux | grep sleep
\`\`\`
> O símbolo \`|\` (pipe) passa o resultado de um comando para outro. Aqui, passa a lista de processos para o \`grep\` filtrar.

---

### Exercício 4 — Encerrando processos com sinais

No Linux, para encerrar um processo você envia um "sinal" para ele. Os dois mais comuns são:

- **SIGTERM** — pede educadamente para o processo encerrar. O processo pode terminar o que estava fazendo antes de fechar.
- **SIGKILL** — força o encerramento imediatamente, sem chance de o processo reagir.

Pegue o PID de um dos processos \`sleep\` que criou no exercício anterior e rode:
\`\`\`bash
kill -SIGTERM <PID>
\`\`\`

Depois tente com o SIGKILL em outro PID:
\`\`\`bash
kill -SIGKILL <PID>
\`\`\`

> Substitua \`<PID>\` pelo número que apareceu no \`ps aux\`. Observe a diferença: com SIGTERM o processo pode ignorar o sinal, com SIGKILL não.

---

### Exercício 5 — Simulando carga no sistema

O \`stress-ng\` é uma ferramenta que força o processador a trabalhar intensamente, simulando uma situação de alta carga. O \`--cpu 2\` usa 2 núcleos e \`--timeout 30s\` para depois de 30 segundos:
\`\`\`bash
stress-ng --cpu 2 --timeout 30s &
\`\`\`

Agora abra o htop para ver o impacto em tempo real:
\`\`\`bash
htop
\`\`\`
> Observe como o uso de CPU dispara. Compare com como estava antes de rodar o stress-ng.

---

## Como encerrar o laboratório

Saia do container:
\`\`\`bash
exit
\`\`\`

Desligue o container:
\`\`\`bash
docker compose down
\`\`\`
> O \`docker compose down\` para e remove o container. Tudo que foi feito dentro dele é apagado — o ambiente volta do zero na próxima vez que subir.
`,"/labs/so/lab-02/README.md":'# SO — Lab 02: Sistema de Arquivos e Permissões\n\n## Objetivo\nExplorar a estrutura do sistema de arquivos Linux, entender como as permissões funcionam e como o sistema operacional controla o acesso de usuários a arquivos e diretórios.\n\n## Pré-requisitos\n- Docker instalado na máquina\n- Docker Compose instalado\n\n## Como iniciar o laboratório\n\nSuba o container:\n```bash\ndocker compose up -d\n```\n\nEntre no container:\n```bash\ndocker compose exec so-lab-02 bash --login\n```\n\n---\n\n## Exercícios\n\n### Exercício 1 — Explorando a estrutura de diretórios\n\nO Linux organiza tudo em uma árvore de diretórios a partir da raiz `/`. Cada pasta tem um propósito específico no sistema:\n- `/etc` — arquivos de configuração do sistema\n- `/var` — arquivos variáveis como logs\n- `/home` — pastas pessoais dos usuários\n- `/tmp` — arquivos temporários\n\nVisualize a estrutura completa com o comando `tree`:\n```bash\ntree / -L 2\n```\n> `-L 2` limita a exibição a 2 níveis de profundidade, para não exibir tudo de uma vez.\n\nNavegue entre os diretórios e explore o conteúdo:\n```bash\ncd /etc\nls -lh\ncd /home\nls -lh\n```\n> O `-lh` no `ls` exibe os arquivos em formato de lista (`-l`) com tamanhos legíveis por humanos (`-h`), como "4.0K" em vez de "4096".\n\n---\n\n### Exercício 2 — Criando arquivos e diretórios\n\nCrie uma estrutura de diretórios para simular um projeto:\n```bash\ncd /lab\nmkdir -p projeto/src projeto/docs projeto/testes\n```\n> `mkdir -p` cria todos os diretórios de uma vez, inclusive os intermediários.\n\nCrie arquivos dentro das pastas:\n```bash\ntouch projeto/src/main.sh\ntouch projeto/docs/readme.txt\necho "Meu primeiro arquivo" > projeto/docs/readme.txt\ncat projeto/docs/readme.txt\n```\n> `touch` cria um arquivo vazio. `echo "texto" > arquivo` escreve texto dentro do arquivo. `cat` exibe o conteúdo.\n\n---\n\n### Exercício 3 — Entendendo permissões\n\nNo Linux, cada arquivo tem 3 tipos de permissão para 3 grupos diferentes:\n\n- **Tipos:** `r` (leitura), `w` (escrita), `x` (execução)\n- **Grupos:** dono do arquivo, grupo, outros usuários\n\nVeja as permissões dos arquivos criados:\n```bash\nls -l projeto/src/main.sh\n```\n\nA saída será algo como `-rw-r--r--`. Leia assim:\n```\n- rw- r-- r--\n│  │   │   └── outros: só leitura\n│  │   └────── grupo: só leitura\n│  └────────── dono: leitura e escrita\n└───────────── tipo: arquivo comum\n```\n\n---\n\n### Exercício 4 — Alterando permissões com chmod\n\nDê permissão de execução ao arquivo `main.sh`:\n```bash\nchmod +x projeto/src/main.sh\nls -l projeto/src/main.sh\n```\n> `+x` adiciona permissão de execução. Observe como a saída mudou de `-rw-r--r--` para `-rwxr-xr-x`.\n\nAgora remova todas as permissões de "outros":\n```bash\nchmod o-rwx projeto/src/main.sh\nls -l projeto/src/main.sh\n```\n> `o-rwx` significa: para "outros" (`o`), remover (`-`) leitura, escrita e execução (`rwx`).\n\n---\n\n### Exercício 5 — Verificando uso de disco\n\nVeja quanto espaço está sendo usado no sistema:\n```bash\ndf -h\n```\n> `df` mostra o uso de disco por partição. `-h` exibe os valores em formato legível (KB, MB, GB).\n\nVeja o tamanho dos diretórios que criou:\n```bash\ndu -sh /lab/projeto/*\n```\n> `du` mostra o tamanho de diretórios. `-s` exibe o total de cada um e `-h` em formato legível.\n\n---\n\n## Como encerrar o laboratório\n\nSaia do container:\n```bash\nexit\n```\n\nDesligue o container:\n```bash\ndocker compose down\n```\n',"/labs/so/lab-03/README.md":`# SO — Lab 03: Escalonamento e Prioridade de Processos

## Objetivo
Entender como o sistema operacional Linux decide qual processo deve utilizar o processador, e aprender a controlar a prioridade de processos usando as ferramentas \`nice\` e \`renice\`.

## Pré-requisitos
- Docker instalado na máquina
- Docker Compose instalado

## Como iniciar o laboratório

Suba o container:
\`\`\`bash
docker compose up -d
\`\`\`

Entre no container:
\`\`\`bash
docker compose exec so-lab-03 bash --login
\`\`\`

---

## Conceito: O que é escalonamento?

O escalonador do Linux é a parte do sistema operacional responsável por decidir qual processo vai usar o processador em cada momento. Como vários processos competem pela CPU ao mesmo tempo, o escalonador usa critérios como prioridade e tempo de espera para tomar essa decisão.

A prioridade de um processo no Linux é controlada pelo valor **nice**:
- Varia de **-20** (maior prioridade — processo é "menos gentil" com os outros) até **19** (menor prioridade — processo cede espaço para os demais)
- O valor padrão é **0**
- Apenas root pode definir valores negativos (alta prioridade)

> **Importante:** a diferença de prioridade só é visível quando os processos **competem pelo mesmo núcleo de CPU**. Por isso, este container está configurado para usar apenas 1 núcleo (\`cpuset: "0"\`), garantindo que a disputa aconteça e o impacto da prioridade seja claramente observado.

---

## Exercícios

### Exercício 1 — Verificando a prioridade dos processos

Liste todos os processos mostrando suas colunas de prioridade:
\`\`\`bash
ps -eo pid,ni,pri,cmd --sort=ni
\`\`\`
> \`-eo\` define quais colunas exibir: \`pid\` (identificador), \`ni\` (valor nice), \`pri\` (prioridade interna do kernel), \`cmd\` (comando). \`--sort=ni\` ordena pelo valor nice.

Observe que a maioria dos processos tem \`NI = 0\`, que é o padrão.

---

### Exercício 2 — Iniciando um processo com prioridade baixa

O comando \`nice\` permite iniciar um processo já com uma prioridade definida. Inicie um processo de carga com prioridade baixa (valor 15):
\`\`\`bash
nice -n 15 stress-ng --cpu 1 --timeout 60s > /dev/null 2>&1 &
\`\`\`
> \`-n 15\` define o valor nice como 15 (baixa prioridade). O \`&\` faz rodar em segundo plano. O \`> /dev/null 2>&1\` redireciona a saída do processo para lugar nenhum, evitando que mensagens poluam o terminal.

Agora verifique se o processo foi criado com a prioridade correta:
\`\`\`bash
ps -eo pid,ni,cmd | grep stress
\`\`\`

Observe o valor \`NI = 15\` na saída.

---

### Exercício 3 — Iniciando um processo com prioridade alta

Agora inicie outro processo de carga, desta vez com prioridade alta (valor -10). Como é um valor negativo, precisa de root:
\`\`\`bash
nice -n -10 stress-ng --cpu 1 --timeout 60s > /dev/null 2>&1 &
\`\`\`

Liste os dois processos e compare:
\`\`\`bash
ps -eo pid,ni,cmd | grep stress
\`\`\`

Você deve ver dois processos \`stress-ng\` com valores \`NI\` diferentes: um com 15 e outro com -10.

---

### Exercício 4 — Alterando a prioridade de um processo em execução

O \`renice\` permite mudar a prioridade de um processo que já está rodando. Primeiro, crie um processo:
\`\`\`bash
stress-ng --cpu 1 --timeout 120s > /dev/null 2>&1 &
\`\`\`

Pegue o PID dele:
\`\`\`bash
ps -eo pid,ni,cmd | grep stress
\`\`\`

Agora altere a prioridade para 10:
\`\`\`bash
renice -n 10 -p <PID>
\`\`\`
> Substitua \`<PID>\` pelo número do processo. \`-n 10\` define o novo valor nice e \`-p\` especifica o PID alvo.

Verifique se a mudança foi aplicada:
\`\`\`bash
ps -eo pid,ni,cmd | grep stress
\`\`\`

---

### Exercício 5 — Observando o impacto no htop

Com processos de diferentes prioridades competindo pelo mesmo núcleo de CPU, o impacto da prioridade fica visível. Inicie os três processos e abra o htop:
\`\`\`bash
stress-ng --cpu 1 --timeout 60s > /dev/null 2>&1 &
nice -n 19 stress-ng --cpu 1 --timeout 60s > /dev/null 2>&1 &
nice -n -10 stress-ng --cpu 1 --timeout 60s > /dev/null 2>&1 &
htop
\`\`\`

No htop, pressione \`F6\` e ordene por \`NI\` para ver os processos organizados por prioridade. Observe como o processo com \`NI = -10\` recebe mais tempo de CPU do que o com \`NI = 19\` — pois estão disputando o mesmo núcleo.

> **Por que isso acontece?** Quando a máquina tem múltiplos núcleos livres, cada processo ocupa um núcleo diferente e todos recebem 100% — a prioridade não faz diferença. Com apenas 1 núcleo disponível, o escalonador precisa dividir o tempo entre os processos, e é aí que a prioridade importa.
>
> **Regra prática:** quanto **menor** o valor nice, **maior** a fatia de CPU que o processo recebe. Um processo com \`NI = -10\` vai receber muito mais tempo de processador do que um com \`NI = 19\` disputando o mesmo núcleo.

Pressione \`q\` para sair do htop.

---

### Exercício 6 — Encerrando todos os processos stress-ng

Ao final, encerre todos os processos de carga de uma vez:
\`\`\`bash
pkill stress-ng
\`\`\`
> \`pkill\` encerra todos os processos com o nome especificado.

---

## Como encerrar o laboratório

Saia do container:
\`\`\`bash
exit
\`\`\`

Desligue o container:
\`\`\`bash
docker compose down
\`\`\`
`});function ar(){let{disciplinaSlug:e,labSlug:t}=ht(),n=er.disciplinas.find(t=>t.slug===e),r=n?.labs.find(e=>e.slug===t),i=!!(r?.readme&&ir[r.readme]);if(!r)return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)($n,{}),(0,j.jsx)(`div`,{className:`container`,children:(0,j.jsxs)(`div`,{className:`page-hero`,children:[(0,j.jsx)(`h1`,{children:`Laboratório não encontrado`}),(0,j.jsx)(A,{to:`/laboratorios`,children:`← Voltar ao catálogo`})]})})]});let a=r.download.url.startsWith(`http`)||r.download.url.startsWith(`#`)?r.download.url:`/labdock/${r.download.url}`;return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)($n,{}),(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`page-hero`,children:[(0,j.jsxs)(`div`,{className:`breadcrumb`,children:[(0,j.jsx)(A,{to:`/laboratorios`,children:`Laboratórios`}),` › `,n.nome,` › `,r.nome]}),(0,j.jsx)(`h1`,{className:`detail-title`,children:r.nome}),(0,j.jsx)(`p`,{className:`detail-desc`,children:r.descricao}),(0,j.jsxs)(`div`,{className:`detail-tags`,children:[(0,j.jsx)(`span`,{className:`dtag`,children:n.nome}),(0,j.jsxs)(`span`,{className:`dtag`,children:[`Nível: `,r.nivel]}),(0,j.jsxs)(`span`,{className:`dtag`,children:[`⏱ `,r.duracao]})]})]}),(0,j.jsxs)(`div`,{className:`detail-body`,children:[(0,j.jsxs)(`div`,{className:`detail-section`,children:[(0,j.jsx)(`h4`,{children:`O que você vai aprender`}),(0,j.jsx)(`div`,{className:`obj-list`,children:r.objetivos.map((e,t)=>(0,j.jsxs)(`div`,{className:`obj-item`,children:[(0,j.jsx)(`span`,{className:`check`,children:`✓`}),(0,j.jsx)(`span`,{children:e})]},t))})]}),(0,j.jsxs)(`div`,{className:`detail-section`,children:[(0,j.jsx)(`h4`,{children:`Professor responsável`}),(0,j.jsxs)(`div`,{className:`prof-card`,children:[(0,j.jsx)(`div`,{className:`prof-avatar`,children:r.professor.iniciais}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`div`,{className:`prof-name`,children:r.professor.nome}),(0,j.jsx)(`div`,{className:`prof-dept`,children:r.professor.departamento})]})]})]}),(0,j.jsxs)(`div`,{className:`detail-section`,children:[(0,j.jsx)(`h4`,{children:`Ferramentas no ambiente`}),(0,j.jsx)(`div`,{className:`tools-grid`,children:r.ferramentas.map(e=>(0,j.jsx)(`span`,{className:`tool`,children:e},e))})]}),(0,j.jsxs)(`div`,{className:`download-box`,children:[(0,j.jsx)(`h4`,{children:`Baixar laboratório`}),(0,j.jsx)(`p`,{children:`Inclui o ambiente Docker completo, instruções de uso e o enunciado dos exercícios.`}),(0,j.jsxs)(`a`,{href:a,className:`download-btn`,children:[`⬇ Baixar `,r.download.arquivo]}),(0,j.jsxs)(`div`,{className:`download-hint`,children:[`Pré-requisito: Docker instalado · `,(0,j.jsx)(`a`,{href:`https://docs.docker.com/get-docker/`,target:`_blank`,rel:`noreferrer`,children:`Como instalar o Docker`})]})]}),i&&(0,j.jsxs)(`div`,{className:`roteiro-box roteiro-box--featured`,children:[(0,j.jsx)(`span`,{className:`roteiro-box-label`,children:`Próximo passo`}),(0,j.jsx)(`h4`,{children:`Abra o roteiro guiado`}),(0,j.jsx)(`p`,{children:`Depois de baixar o laboratório, veja o passo a passo completo, com todos os exercícios e comandos explicados.`}),(0,j.jsxs)(A,{to:`/laboratorios/${e}/${t}/roteiro`,className:`roteiro-btn`,children:[(0,j.jsx)(`span`,{"aria-hidden":`true`,children:`📘`}),(0,j.jsx)(`span`,{children:`Ver roteiro completo`}),(0,j.jsx)(`span`,{className:`roteiro-btn-arrow`,"aria-hidden":`true`,children:`→`})]})]})]})]})]})}function or(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var sr=or();function cr(e){sr=e}var lr={exec:()=>null};function ur(e){let t=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),i=t[r];return i||(i=e(r),t[r]=i),i}}function M(e,t=``){let n=typeof e==`string`?e:e.source,r={replace:(e,t)=>{let i=typeof t==`string`?t:t.source;return i=i.replace(N.caret,`$1`),n=n.replace(e,i),r},getRegex:()=>new RegExp(n,t)};return r}var dr=((e=``)=>{try{return!!RegExp(`(?<=1)(?<!1)`+e)}catch{return!1}})(),N={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:ur(e=>RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:ur(e=>RegExp(`^ {0,${e}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`)),fencesBeginRegex:ur(e=>RegExp(`^ {0,${e}}(?:\`\`\`|~~~)`)),headingBeginRegex:ur(e=>RegExp(`^ {0,${e}}#`)),htmlBeginRegex:ur(e=>RegExp(`^ {0,${e}}<(?:[a-z].*>|!--)`,`i`)),blockquoteBeginRegex:ur(e=>RegExp(`^ {0,${e}}>`))},fr=/^(?:[ \t]*(?:\n|$))+/,pr=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,mr=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,hr=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,gr=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,_r=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,vr=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,yr=M(vr).replace(/bull/g,_r).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,``).getRegex(),br=M(vr).replace(/bull/g,_r).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),xr=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,Sr=/^[^\n]+/,Cr=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,wr=M(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace(`label`,Cr).replace(`title`,/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),Tr=M(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,_r).getRegex(),Er=`address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul`,Dr=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,Or=M(`^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))`,`i`).replace(`comment`,Dr).replace(`tag`,Er).replace(`attribute`,/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),kr=e=>M(xr).replace(`hr`,hr).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,e).replace(`html`,`</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)`).replace(`tag`,Er).getRegex(),Ar=kr(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),jr=kr(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),Mr={blockquote:M(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace(`paragraph`,jr).getRegex(),code:pr,def:wr,fences:mr,heading:gr,hr,html:Or,lheading:yr,list:Tr,newline:fr,paragraph:Ar,table:lr,text:Sr},Nr=M(`^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)`).replace(`hr`,hr).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`blockquote`,` {0,3}>`).replace(`code`,`(?: {4}| {0,3}	)[^\\n]`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]`).replace(`html`,`</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)`).replace(`tag`,Er).getRegex(),Pr={...Mr,lheading:br,table:Nr,paragraph:M(xr).replace(`hr`,hr).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`table`,Nr).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]`).replace(`html`,`</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)`).replace(`tag`,Er).getRegex()},Fr={...Mr,html:M(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace(`comment`,Dr).replace(/tag/g,`(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b`).getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:lr,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:M(xr).replace(`hr`,hr).replace(`heading`,` *#{1,6} *[^
]`).replace(`lheading`,yr).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`|fences`,``).replace(`|list`,``).replace(`|html`,``).replace(`|tag`,``).getRegex()},Ir=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Lr=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Rr=/^( {2,}|\\)\n(?!\s*$)/,zr=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Br=/[\p{P}\p{S}]/u,Vr=/[\s\p{P}\p{S}]/u,Hr=/[^\s\p{P}\p{S}]/u,Ur=M(/^((?![*_])punctSpace)/,`u`).replace(/punctSpace/g,Vr).getRegex(),Wr=/[\p{Pi}\p{Ps}"']/u,Gr=/(?!~)[\p{P}\p{S}]/u,Kr=/(?!~)[\s\p{P}\p{S}]/u,qr=/(?:[^\s\p{P}\p{S}]|~)/u,Jr=M(/link|precode-code|html/,`g`).replace(`link`,/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace(`precode-`,dr?"(?<!`)()":"(^^|[^`])").replace(`code`,/(?<b>`+)[^`]+\k<b>(?!`)/).replace(`html`,/<(?! )[^<>]*?>/).getRegex(),Yr=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Xr=M(Yr,`u`).replace(/punct/g,Br).getRegex(),Zr=M(Yr,`u`).replace(/punct/g,Gr).getRegex(),Qr=M(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,`u`).replace(/openQuote/g,Wr).replace(/punct/g,Br).getRegex(),$r=`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)`,ei=M($r,`gu`).replace(/notPunctSpace/g,Hr).replace(/punctSpace/g,Vr).replace(/punct/g,Br).getRegex(),ti=M($r,`gu`).replace(/notPunctSpace/g,qr).replace(/punctSpace/g,Kr).replace(/punct/g,Gr).getRegex(),ni=M(`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Hr).replace(/punctSpace/g,Vr).replace(/punct/g,Br).getRegex(),ri=M(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)`,`gu`).replace(/notPunctSpace/g,Hr).replace(/punctSpace/g,Vr).replace(/punct/g,Br).getRegex(),ii=M(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Hr).replace(/punctSpace/g,Vr).replace(/punct/g,Br).getRegex(),ai=M(/^~~?(?:((?!~)punct)|[^\s~])/,`u`).replace(/punct/g,Br).getRegex(),oi=M(`^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Hr).replace(/punctSpace/g,Vr).replace(/punct/g,Br).getRegex(),si=M(/\\(punct)/,`gu`).replace(/punct/g,Br).getRegex(),ci=M(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace(`scheme`,/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace(`email`,/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),li=M(Dr).replace(`(?:-->|$)`,`-->`).getRegex(),ui=M(`^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>`).replace(`comment`,li).replace(`attribute`,/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),di=/(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/,fi=M(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?\s*\)/).replace(`label`,di).replace(`href`,/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]+|(?=\))/).replace(`title`,/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),pi=M(/^!?\[(label)\]\[(ref)\]/).replace(`label`,di).replace(`ref`,Cr).getRegex(),mi=M(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,Cr).getRegex(),hi=M(`reflink|nolink(?!\\()`,`g`).replace(`reflink`,pi).replace(`nolink`,mi).getRegex(),gi=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,_i={_backpedal:lr,anyPunctuation:si,autolink:ci,blockSkip:Jr,br:Rr,code:Lr,del:lr,delLDelim:lr,delRDelim:lr,emStrongLDelim:Xr,emStrongRDelimAst:ei,emStrongRDelimUnd:ri,escape:Ir,link:fi,nolink:mi,punctuation:Ur,reflink:pi,reflinkSearch:hi,tag:ui,text:zr,url:lr},vi={..._i,emStrongLDelim:Qr,emStrongRDelimAst:ni,emStrongRDelimUnd:ii,link:M(/^!?\[(label)\]\((.*?)\)/).replace(`label`,di).getRegex(),reflink:M(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace(`label`,di).getRegex()},yi={..._i,emStrongRDelimAst:ti,emStrongLDelim:Zr,delLDelim:ai,delRDelim:oi,url:M(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace(`protocol`,gi).replace(`email`,/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:M(/^(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace(`protocol`,gi).getRegex()},bi={...yi,br:M(Rr).replace(`{2,}`,`*`).getRegex(),text:M(yi.text).replace(`\\b_`,`\\b_| {2,}\\n`).replace(/\{2,\}/g,`*`).getRegex()},xi={normal:Mr,gfm:Pr,pedantic:Fr},Si={normal:_i,gfm:yi,breaks:bi,pedantic:vi},Ci={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},wi=e=>Ci[e];function Ti(e,t){if(t){if(N.escapeTest.test(e))return e.replace(N.escapeReplace,wi)}else if(N.escapeTestNoEncode.test(e))return e.replace(N.escapeReplaceNoEncode,wi);return e}function Ei(e){try{e=encodeURI(e).replace(N.percentDecode,`%`)}catch{return null}return e}function Di(e,t){let n=e.replace(N.findPipe,(e,t,n)=>{let r=!1,i=t;for(;--i>=0&&n[i]===`\\`;)r=!r;return r?`|`:` |`}).split(N.splitPipe),r=0;if(n[0].trim()||n.shift(),n.length>0&&!n.at(-1)?.trim()&&n.pop(),t)if(n.length>t)n.splice(t);else for(;n.length<t;)n.push(``);for(;r<n.length;r++)n[r]=n[r].trim().replace(N.slashPipe,`|`);return n}function Oi(e,t,n){let r=e.length;if(r===0)return``;let i=0;for(;i<r;){let a=e.charAt(r-i-1);if(a===t&&!n)i++;else if(a!==t&&n)i++;else break}return e.slice(0,r-i)}function ki(e){let t=e.split(`
`),n=t.length-1;for(;n>=0&&N.blankLine.test(t[n]);)n--;return t.length-n<=2?e:t.slice(0,n+1).join(`
`)}function Ai(e,t){if(e.indexOf(t[1])===-1)return-1;let n=0;for(let r=0;r<e.length;r++)if(e[r]===`\\`)r++;else if(e[r]===t[0])n++;else if(e[r]===t[1]&&(n--,n<0))return r;return n>0?-2:-1}function ji(e,t=0){let n=t,r=``;for(let t of e)if(t===`	`){let e=4-n%4;r+=` `.repeat(e),n+=e}else r+=t,n++;return r}function Mi(e,t,n,r,i){let a=t.href,o=t.title||null,s=e[1].replace(i.other.outputLinkReplace,`$1`),c=e[0].charAt(0)===`!`;r.state.inLink=!0;let l=r.state.linkEmitted,u=r.state.inRawBlock;r.state.linkEmitted=!1;let d=r.inlineTokens(s),f=r.state.linkEmitted;if(r.state.linkEmitted=l,r.state.inLink=!1,!c){if(f){r.state.inRawBlock=u;return}r.state.linkEmitted=!0}return{type:c?`image`:`link`,raw:n,href:a,title:o,text:s,tokens:d}}function Ni(e,t,n){let r=e.match(n.other.indentCodeCompensation);if(r===null)return t;let i=r[1];return t.split(`
`).map(e=>{let t=e.match(n.other.beginningSpace);if(t===null)return e;let[r]=t;return r.length>=i.length?e.slice(i.length):e}).join(`
`)}var Pi=class{options;rules;lexer;constructor(e){this.options=e||sr}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:`space`,raw:t[0]}}code(e){let t=this.rules.block.code.exec(e);if(t){let e=this.options.pedantic?t[0]:ki(t[0]);return{type:`code`,raw:e,codeBlockStyle:`indented`,text:e.replace(this.rules.other.codeRemoveIndent,``)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let e=t[0],n=Ni(e,t[3]||``,this.rules);return{type:`code`,raw:e,lang:t[2]?t[2].trim().replace(this.rules.inline.anyPunctuation,`$1`):t[2],text:n}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let e=t[2].trim();if(this.rules.other.endingHash.test(e)){let t=Oi(e,`#`);(this.options.pedantic||!t||this.rules.other.endingSpaceChar.test(t))&&(e=t.trim())}return{type:`heading`,raw:Oi(t[0],`
`),depth:t[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:`hr`,raw:Oi(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let e=Oi(t[0],`
`).split(`
`),n=``,r=``,i=[];for(;e.length>0;){let t=!1,a=[],o;for(o=0;o<e.length;o++)if(this.rules.other.blockquoteStart.test(e[o]))a.push(e[o]),t=!0;else if(!t)a.push(e[o]);else break;e=e.slice(o);let s=a.join(`
`),c=s.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,``);n=n?`${n}
${s}`:s,r=r?`${r}
${c}`:c;let l=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(c,i,!0),this.lexer.state.top=l,e.length===0)break;let u=i.at(-1);if(u?.type===`code`)break;if(u?.type===`blockquote`){let t=u,a=e.join(`
`),o=t.raw+`
`+a.replace(this.rules.other.blockquoteSetextReplace2,``),s=this.blockquote(o);i[i.length-1]=s,n=`${n}
${a}`,r=r.substring(0,r.length-t.text.length)+s.text;break}else if(u?.type===`list`){let t=u,a=t.raw+`
`+e.join(`
`),o=this.list(a);i[i.length-1]=o,n=n.substring(0,n.length-u.raw.length)+o.raw,r=r.substring(0,r.length-t.raw.length)+o.raw,e=a.substring(i.at(-1).raw.length).split(`
`);continue}}return{type:`blockquote`,raw:n,tokens:i,text:r}}}list(e){let t=this.rules.block.list.exec(e);if(t){let n=t[1].trim(),r=n.length>1,i={type:`list`,raw:``,ordered:r,start:r?+n.slice(0,-1):``,loose:!1,items:[]};n=r?`\\d{1,9}\\${n.slice(-1)}`:`\\${n}`,this.options.pedantic&&(n=r?n:`[*+-]`);let a=this.rules.other.listItemRegex(n),o=!1;for(;e;){let n=!1,r=``,s=``;if(!(t=a.exec(e))||this.rules.block.hr.test(e))break;r=t[0],e=e.substring(r.length);let c=ji(t[2].split(`
`,1)[0],t[1].length),l=e.split(`
`,1)[0],u=!c.trim(),d=0;if(this.options.pedantic?(d=2,s=c.trimStart()):u?d=t[1].length+1:(d=c.search(this.rules.other.nonSpaceChar),d=d>4?1:d,s=c.slice(d),d+=t[1].length),u&&this.rules.other.blankLine.test(l)&&(r+=l+`
`,e=e.substring(l.length+1),n=!0),!n){let t=this.rules.other.nextBulletRegex(d),n=this.rules.other.hrRegex(d),i=this.rules.other.fencesBeginRegex(d),a=this.rules.other.headingBeginRegex(d),o=this.rules.other.htmlBeginRegex(d),f=this.rules.other.blockquoteBeginRegex(d);for(;e;){let p=e.split(`
`,1)[0],m;if(l=p,this.options.pedantic?(l=l.replace(this.rules.other.listReplaceNesting,`  `),m=l):m=l.replace(this.rules.other.tabCharGlobal,`    `),i.test(l)||a.test(l)||o.test(l)||f.test(l)||t.test(l)||n.test(l))break;if(m.search(this.rules.other.nonSpaceChar)>=d||!l.trim())s+=`
`+m.slice(d);else{if(u||c.replace(this.rules.other.tabCharGlobal,`    `).search(this.rules.other.nonSpaceChar)>=4||i.test(c)||a.test(c)||n.test(c))break;s+=`
`+l}u=!l.trim(),r+=p+`
`,e=e.substring(p.length+1),c=m.slice(d)}}i.loose||(o?i.loose=!0:this.rules.other.doubleBlankLine.test(r)&&(o=!0)),i.items.push({type:`list_item`,raw:r,task:!!this.options.gfm&&this.rules.other.listIsTask.test(s),loose:!1,text:s,tokens:[]}),i.raw+=r}let s=i.items.at(-1);if(s)s.raw=s.raw.trimEnd(),s.text=s.text.trimEnd();else return;i.raw=i.raw.trimEnd();for(let e of i.items)if(this.lexer.state.top=!1,e.tokens=this.lexer.blockTokens(e.text,[]),!i.loose){let t=e.tokens.filter(e=>e.type===`space`);i.loose=t.length>0&&t.some(e=>this.rules.other.anyLine.test(e.raw))}for(let e of i.items){let t=e.tokens[0];if(e.task&&(t?.type===`text`||t?.type===`paragraph`)){e.text=e.text.replace(this.rules.other.listReplaceTask,``),t.raw=t.raw.replace(this.rules.other.listReplaceTask,``),t.text=t.text.replace(this.rules.other.listReplaceTask,``);for(let e=this.lexer.inlineQueue.length-1;e>=0;e--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[e].src)){this.lexer.inlineQueue[e].src=this.lexer.inlineQueue[e].src.replace(this.rules.other.listReplaceTask,``);break}let n=this.rules.other.listTaskCheckbox.exec(e.raw);if(n){let t={type:`checkbox`,raw:n[0]+` `,checked:n[0]!==`[ ]`};e.checked=t.checked,i.loose?e.tokens[0]&&[`paragraph`,`text`].includes(e.tokens[0].type)&&`tokens`in e.tokens[0]&&e.tokens[0].tokens?(e.tokens[0].raw=t.raw+e.tokens[0].raw,e.tokens[0].text=t.raw+e.tokens[0].text,e.tokens[0].tokens.unshift(t)):e.tokens.unshift({type:`paragraph`,raw:t.raw,text:t.raw,tokens:[t]}):e.tokens.unshift(t)}}else e.task&&=!1}if(i.loose)for(let e of i.items){e.loose=!0;for(let t of e.tokens)t.type===`text`&&(t.type=`paragraph`)}return i}}html(e){let t=this.rules.block.html.exec(e);if(t){let e=ki(t[0]);return{type:`html`,block:!0,raw:e,pre:t[1]===`pre`||t[1]===`script`||t[1]===`style`,text:e}}}def(e){let t=this.rules.block.def.exec(e);if(t){let e=t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal,` `),n=t[2]?t[2].replace(this.rules.other.hrefBrackets,`$1`).replace(this.rules.inline.anyPunctuation,`$1`):``,r=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,`$1`):t[3];return{type:`def`,tag:e,raw:Oi(t[0],`
`),href:n,title:r}}}table(e){let t=this.rules.block.table.exec(e);if(!t||!this.rules.other.tableDelimiter.test(t[2]))return;let n=Di(t[1]),r=t[2].replace(this.rules.other.tableAlignChars,``).split(`|`),i=t[3]?.trim()?t[3].replace(this.rules.other.tableRowBlankLine,``).split(`
`):[],a={type:`table`,raw:Oi(t[0],`
`),header:[],align:[],rows:[]};if(n.length===r.length){for(let e of r)this.rules.other.tableAlignRight.test(e)?a.align.push(`right`):this.rules.other.tableAlignCenter.test(e)?a.align.push(`center`):this.rules.other.tableAlignLeft.test(e)?a.align.push(`left`):a.align.push(null);for(let e=0;e<n.length;e++)a.header.push({text:n[e],tokens:this.lexer.inline(n[e]),header:!0,align:a.align[e]});for(let e of i)a.rows.push(Di(e,a.header.length).map((e,t)=>({text:e,tokens:this.lexer.inline(e),header:!1,align:a.align[t]})));return a}}lheading(e){let t=this.rules.block.lheading.exec(e);if(t){let e=t[1].trim();return{type:`heading`,raw:Oi(t[0],`
`),depth:t[2].charAt(0)===`=`?1:2,text:e,tokens:this.lexer.inline(e)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let e=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1];return{type:`paragraph`,raw:t[0],text:e,tokens:this.lexer.inline(e)}}}text(e){let t=this.rules.block.text.exec(e);if(t)return{type:`text`,raw:t[0],text:t[0],tokens:this.lexer.inline(t[0])}}escape(e){let t=this.rules.inline.escape.exec(e);if(t)return{type:`escape`,raw:t[0],text:t[1]}}tag(e){let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:`html`,raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){let t=this.rules.inline.link.exec(e);if(t){let e=t[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(e)){if(!this.rules.other.endAngleBracket.test(e))return;let t=Oi(e.slice(0,-1),`\\`);if((e.length-t.length)%2==0)return}else{let e=Ai(t[2],`()`);if(e===-2)return;if(e>-1){let n=(t[0].indexOf(`!`)===0?5:4)+t[1].length+e;t[2]=t[2].substring(0,e),t[0]=t[0].substring(0,n).trim(),t[3]=``}}let n=t[2],r=``;if(this.options.pedantic){let e=this.rules.other.pedanticHrefTitle.exec(n);e&&(n=e[1],r=e[3])}else r=t[3]?t[3].slice(1,-1):``;return n=n.trim(),this.rules.other.startAngleBracket.test(n)&&(n=this.options.pedantic&&!this.rules.other.endAngleBracket.test(e)?n.slice(1):n.slice(1,-1)),Mi(t,{href:n&&n.replace(this.rules.inline.anyPunctuation,`$1`),title:r&&r.replace(this.rules.inline.anyPunctuation,`$1`)},t[0],this.lexer,this.rules)}}reflink(e,t){let n;if((n=this.rules.inline.reflink.exec(e))||(n=this.rules.inline.nolink.exec(e))){let e=t[(n[2]||n[1]).replace(this.rules.other.multipleSpaceGlobal,` `).toLowerCase()];if(!e){let e=n[0].charAt(0);return{type:`text`,raw:e,text:e}}return Mi(n,e,n[0],this.lexer,this.rules)}}emStrong(e,t,n=``){let r=this.rules.inline.emStrongLDelim.exec(e);if(!(!r||!r[1]&&!r[2]&&!r[3]&&!r[4]||r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))&&(!(r[1]||r[3])||!n||this.rules.inline.punctuation.exec(n))){let i=[...r[0]].length-1,a,o,s=i,c=0,l=r[0][0],u=n===l,d=l===`*`?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(d.lastIndex=0,t=t.slice(-1*e.length+i);(r=d.exec(t))!==null;){if(a=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!a)continue;if(o=[...a].length,r[3]||r[4]){s+=o;continue}else if(r[5]||r[6]){if(i%3&&!((i+o)%3)){c+=o;continue}if(u)break}if(s-=o,s>0)continue;o=Math.min(o,o+s+c);let t=[...r[0]][0].length,n=e.slice(0,i+r.index+t+o);if(Math.min(i,o)%2){let e=n.slice(1,-1);return{type:`em`,raw:n,text:e,tokens:this.lexer.inlineTokens(e)}}let l=n.slice(2,-2);return{type:`strong`,raw:n,text:l,tokens:this.lexer.inlineTokens(l)}}}}codespan(e){let t=this.rules.inline.code.exec(e);if(t){let e=t[2].replace(this.rules.other.newLineCharGlobal,` `),n=this.rules.other.nonSpaceChar.test(e),r=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return n&&r&&(e=e.substring(1,e.length-1)),{type:`codespan`,raw:t[0],text:e}}}br(e){let t=this.rules.inline.br.exec(e);if(t)return{type:`br`,raw:t[0]}}del(e,t,n=``){let r=this.rules.inline.delLDelim.exec(e);if(r&&(!r[1]||!n||this.rules.inline.punctuation.exec(n))){let n=[...r[0]].length-1,i,a,o=n,s=this.rules.inline.delRDelim;for(s.lastIndex=0,t=t.slice(-1*e.length+n);(r=s.exec(t))!==null;){if(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!i||(a=[...i].length,a!==n))continue;if(r[3]||r[4]){o+=a;continue}if(o-=a,o>0)continue;a=Math.min(a,a+o);let t=[...r[0]][0].length,s=e.slice(0,n+r.index+t+a),c=s.slice(n,-n);return{type:`del`,raw:s,text:c,tokens:this.lexer.inlineTokens(c)}}}}autolink(e){let t=this.rules.inline.autolink.exec(e);if(t){let e,n;return t[2]===`@`?(e=t[1],n=`mailto:`+e):(e=t[1],n=e),{type:`link`,raw:t[0],text:e,href:n,tokens:[{type:`text`,raw:e,text:e}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let e,n;if(t[2]===`@`)e=t[0],n=`mailto:`+e;else{let r;do r=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??``;while(r!==t[0]);e=t[0],n=t[1]===`www.`?`http://`+t[0]:t[0]}return{type:`link`,raw:t[0],text:e,href:n,tokens:[{type:`text`,raw:e,text:e}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let e=this.lexer.state.inRawBlock;return{type:`text`,raw:t[0],text:t[0],escaped:e}}}},Fi=class e{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||sr,this.options.tokenizer=this.options.tokenizer||new Pi,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,top:!0};let t={other:N,block:xi.normal,inline:Si.normal};this.options.pedantic?(t.block=xi.pedantic,t.inline=Si.pedantic):this.options.gfm&&(t.block=xi.gfm,this.options.breaks?t.inline=Si.breaks:t.inline=Si.gfm),this.tokenizer.rules=t}static get rules(){return{block:xi,inline:Si}}static lex(t,n){return new e(n).lex(t)}static lexInline(t,n){return new e(n).inlineTokens(t)}lex(e){e=e.replace(N.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let t=this.inlineQueue[e];this.inlineTokens(t.src,t.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){this.tokenizer.lexer=this,this.options.pedantic&&(e=e.replace(N.tabCharGlobal,`    `).replace(N.spaceLine,``));let r=1/0;for(;e;){if(e.length<r)r=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}let i;if(this.options.extensions?.block?.some(n=>(i=n.call({lexer:this},e,t))?(e=e.substring(i.raw.length),t.push(i),!0):!1))continue;if(i=this.tokenizer.space(e)){e=e.substring(i.raw.length);let n=t.at(-1);i.raw.length===1&&n!==void 0?n.raw+=`
`:t.push(i);continue}if(i=this.tokenizer.code(e)){e=e.substring(i.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+i.raw,n.text+=`
`+i.text,this.inlineQueue.at(-1).src=n.text):t.push(i);continue}if(i=this.tokenizer.fences(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.heading(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.hr(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.blockquote(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.list(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.html(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.def(e)){e=e.substring(i.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+i.raw,n.text+=`
`+i.raw,this.inlineQueue.at(-1).src=n.text):this.tokens.links[i.tag]||(this.tokens.links[i.tag]={href:i.href,title:i.title},t.push(i));continue}if(i=this.tokenizer.table(e)){e=e.substring(i.raw.length),t.push(i);continue}if(i=this.tokenizer.lheading(e)){e=e.substring(i.raw.length),t.push(i);continue}let a=e;if(this.options.extensions?.startBlock){let t=1/0,n=e.slice(1),r;this.options.extensions.startBlock.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(a=e.substring(0,t+1))}if(this.state.top&&(i=this.tokenizer.paragraph(a))){let r=t.at(-1);n&&r?.type===`paragraph`?(r.raw+=(r.raw.endsWith(`
`)?``:`
`)+i.raw,r.text+=`
`+i.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=r.text):t.push(i),n=a.length!==e.length,e=e.substring(i.raw.length);continue}if(i=this.tokenizer.text(e)){e=e.substring(i.raw.length);let n=t.at(-1);n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+i.raw,n.text+=`
`+i.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=n.text):t.push(i);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}linkInText(e){if(!e.includes(`[`))return!1;let t=this.tokenizer.rules.inline.link;for(let n of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(t.test(n[0])&&e.charAt(n.index-1)!==`!`)return!0;for(let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let e=t[0],n=e.lastIndexOf(`[`);if(!(e.charAt(0)===`!`||!Object.hasOwn(this.tokens.links,e.slice(n+1,-1)))&&!(n>1&&this.linkInText(e.slice(1,n-1))))return!0}return!1}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=e;if(this.tokens.links&&e.includes(`[`)){let e=this.tokenizer.rules.inline.reflinkSearch,t=n=>{let r=n.lastIndexOf(`[`);if(!Object.hasOwn(this.tokens.links,n.slice(r+1,-1)))return n;if(r>1&&n.charAt(0)!==`!`){let i=n.slice(1,r-1);if(this.linkInText(i))return`[`+i.replace(e,t)+`][`+`a`.repeat(n.length-r-2)+`]`}return`[`+`a`.repeat(n.length-2)+`]`};n=n.replace(e,t)}n=n.replace(this.tokenizer.rules.inline.anyPunctuation,e=>`+`.repeat(e.length)),n=n.replace(this.tokenizer.rules.inline.blockSkip,(e,t,n)=>{let r=n?n.length:0;return e.slice(0,r)+`[`+`a`.repeat(e.length-r-2)+`]`}),n=this.options.hooks?.emStrongMask?.call({lexer:this},n)??n;let r=!1,i=``,a=1/0;for(;e;){if(e.length<a)a=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}r||(i=``),r=!1;let o;if(this.options.extensions?.inline?.some(n=>(o=n.call({lexer:this},e,t))?(e=e.substring(o.raw.length),t.push(o),!0):!1))continue;if(o=this.tokenizer.escape(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.tag(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.link(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(o.raw.length);let n=t.at(-1);o.type===`text`&&n?.type===`text`?(n.raw+=o.raw,n.text+=o.text):t.push(o);continue}if(o=this.tokenizer.emStrong(e,n,i)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.codespan(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.br(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.del(e,n,i)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.autolink(e)){e=e.substring(o.raw.length),t.push(o);continue}if(!this.state.inLink&&(o=this.tokenizer.url(e))){e=e.substring(o.raw.length),t.push(o);continue}let s=e;if(this.options.extensions?.startInline){let t=1/0,n=e.slice(1),r;this.options.extensions.startInline.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(s=e.substring(0,t+1))}if(o=this.tokenizer.inlineText(s)){e=e.substring(o.raw.length),o.raw.slice(-1)!==`_`&&(i=o.raw.slice(-1)),r=!0;let n=t.at(-1);n?.type===`text`?(n.raw+=o.raw,n.text+=o.text):t.push(o);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return t}infiniteLoopError(e){let t=`Infinite loop on byte: `+e;if(this.options.silent)console.error(t);else throw Error(t)}},Ii=class{options;parser;constructor(e){this.options=e||sr}space(e){return``}code({text:e,lang:t,escaped:n}){let r=(t||``).match(N.notSpaceStart)?.[0],i=e.replace(N.endingNewline,``)+`
`;return r?`<pre><code class="language-`+Ti(r)+`">`+(n?i:Ti(i,!0))+`</code></pre>
`:`<pre><code>`+(n?i:Ti(i,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return``}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,n=e.start,r=``;for(let t=0;t<e.items.length;t++){let n=e.items[t];r+=this.listitem(n)}let i=t?`ol`:`ul`,a=t&&n!==1?` start="`+n+`"`:``;return`<`+i+a+`>
`+r+`</`+i+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return`<input `+(e?`checked="" `:``)+`disabled="" type="checkbox"> `}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t=``,n=``;for(let t=0;t<e.header.length;t++)n+=this.tablecell(e.header[t]);t+=this.tablerow({text:n});let r=``;for(let t=0;t<e.rows.length;t++){let i=e.rows[t];n=``;for(let e=0;e<i.length;e++)n+=this.tablecell(i[e]);r+=this.tablerow({text:n})}return r&&=`<tbody>${r}</tbody>`,`<table>
<thead>
`+t+`</thead>
`+r+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),n=e.header?`th`:`td`;return(e.align?`<${n} align="${e.align}">`:`<${n}>`)+t+`</${n}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${Ti(e,!0)}</code>`}br(e){return`<br>`}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,tokens:n}){let r=this.parser.parseInline(n),i=Ei(e);if(i===null)return r;e=i;let a=`<a href="`+e+`"`;return t&&(a+=` title="`+Ti(t)+`"`),a+=`>`+r+`</a>`,a}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(r,this.parser.textRenderer));let i=Ei(e);if(i===null)return Ti(n);e=i;let a=`<img src="${e}" alt="${Ti(n)}"`;return t&&(a+=` title="${Ti(t)}"`),a+=`>`,a}text(e){return`tokens`in e&&e.tokens?this.parser.parseInline(e.tokens):`escaped`in e&&e.escaped?e.text:Ti(e.text)}},Li=class{strong({text:e}){return e}em({text:e}){return e}codespan({text:e}){return e}del({text:e}){return e}html({text:e}){return e}text({text:e}){return e}link({text:e}){return``+e}image({text:e}){return``+e}br(){return``}checkbox({raw:e}){return e}},P=class e{options;renderer;textRenderer;constructor(e){this.options=e||sr,this.options.renderer=this.options.renderer||new Ii,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Li}static parse(t,n){return new e(n).parse(t)}static parseInline(t,n){return new e(n).parseInline(t)}parse(e){this.renderer.parser=this;let t=``;for(let n=0;n<e.length;n++){let r=e[n];if(this.options.extensions?.renderers?.[r.type]){let e=r,n=this.options.extensions.renderers[e.type].call({parser:this},e);if(n!==!1||![`space`,`hr`,`heading`,`code`,`table`,`blockquote`,`list`,`checkbox`,`html`,`def`,`paragraph`,`text`].includes(e.type)){t+=n||``;continue}}let i=r;switch(i.type){case`space`:t+=this.renderer.space(i);break;case`hr`:t+=this.renderer.hr(i);break;case`heading`:t+=this.renderer.heading(i);break;case`code`:t+=this.renderer.code(i);break;case`table`:t+=this.renderer.table(i);break;case`blockquote`:t+=this.renderer.blockquote(i);break;case`list`:t+=this.renderer.list(i);break;case`checkbox`:t+=this.renderer.checkbox(i);break;case`html`:t+=this.renderer.html(i);break;case`def`:t+=this.renderer.def(i);break;case`paragraph`:t+=this.renderer.paragraph(i);break;case`text`:t+=this.renderer.text(i);break;default:{let e=`Token with "`+i.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return t}parseInline(e,t=this.renderer){this.renderer.parser=this;let n=``;for(let r=0;r<e.length;r++){let i=e[r];if(this.options.extensions?.renderers?.[i.type]){let e=this.options.extensions.renderers[i.type].call({parser:this},i);if(e!==!1||![`escape`,`html`,`link`,`image`,`checkbox`,`strong`,`em`,`codespan`,`br`,`del`,`text`].includes(i.type)){n+=e||``;continue}}let a=i;switch(a.type){case`escape`:n+=t.text(a);break;case`html`:n+=t.html(a);break;case`link`:n+=t.link(a);break;case`image`:n+=t.image(a);break;case`checkbox`:n+=t.checkbox(a);break;case`strong`:n+=t.strong(a);break;case`em`:n+=t.em(a);break;case`codespan`:n+=t.codespan(a);break;case`br`:n+=t.br(a);break;case`del`:n+=t.del(a);break;case`text`:n+=t.text(a);break;default:{let e=`Token with "`+a.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return n}},F=class{options;block;constructor(e){this.options=e||sr}static passThroughHooks=new Set([`preprocess`,`postprocess`,`processAllTokens`,`emStrongMask`]);static passThroughHooksRespectAsync=new Set([`preprocess`,`postprocess`,`processAllTokens`]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(e=this.block){return e?Fi.lex:Fi.lexInline}provideParser(e=this.block){return e?P.parse:P.parseInline}},I=new class{defaults=or();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=P;Renderer=Ii;TextRenderer=Li;Lexer=Fi;Tokenizer=Pi;Hooks=F;constructor(...e){this.use(...e)}walkTokens(e,t){let n=[];for(let r of e)switch(n=n.concat(t.call(this,r)),r.type){case`table`:{let e=r;for(let r of e.header)n=n.concat(this.walkTokens(r.tokens,t));for(let r of e.rows)for(let e of r)n=n.concat(this.walkTokens(e.tokens,t));break}case`list`:{let e=r;n=n.concat(this.walkTokens(e.items,t));break}default:{let e=r;this.defaults.extensions?.childTokens?.[e.type]?this.defaults.extensions.childTokens[e.type].forEach(r=>{let i=e[r].flat(1/0);n=n.concat(this.walkTokens(i,t))}):e.tokens&&(n=n.concat(this.walkTokens(e.tokens,t)))}}return n}use(...e){let t=this.defaults.extensions||{renderers:{},childTokens:{}};return e.forEach(e=>{let n={...e};if(n.async=this.defaults.async||n.async||!1,e.extensions&&(e.extensions.forEach(e=>{if(!e.name)throw Error(`extension name required`);if(`renderer`in e){let n=t.renderers[e.name];n?t.renderers[e.name]=function(...t){let r=e.renderer.apply(this,t);return r===!1&&(r=n.apply(this,t)),r}:t.renderers[e.name]=e.renderer}if(`tokenizer`in e){if(!e.level||e.level!==`block`&&e.level!==`inline`)throw Error(`extension level must be 'block' or 'inline'`);let n=t[e.level];n?n.unshift(e.tokenizer):t[e.level]=[e.tokenizer],e.start&&(e.level===`block`?t.startBlock?t.startBlock.push(e.start):t.startBlock=[e.start]:e.level===`inline`&&(t.startInline?t.startInline.push(e.start):t.startInline=[e.start]))}`childTokens`in e&&e.childTokens&&(t.childTokens[e.name]=e.childTokens)}),n.extensions=t),e.renderer){let t=this.defaults.renderer||new Ii(this.defaults);for(let n in e.renderer){if(!(n in t))throw Error(`renderer '${n}' does not exist`);if([`options`,`parser`].includes(n))continue;let r=n,i=e.renderer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n||``}}n.renderer=t}if(e.tokenizer){let t=this.defaults.tokenizer||new Pi(this.defaults);for(let n in e.tokenizer){if(!(n in t))throw Error(`tokenizer '${n}' does not exist`);if([`options`,`rules`,`lexer`].includes(n))continue;let r=n,i=e.tokenizer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.tokenizer=t}if(e.hooks){let t=this.defaults.hooks||new F;for(let n in e.hooks){if(!(n in t))throw Error(`hook '${n}' does not exist`);if([`options`,`block`].includes(n))continue;let r=n,i=e.hooks[r],a=t[r];F.passThroughHooks.has(n)?t[r]=e=>{if(this.defaults.async&&F.passThroughHooksRespectAsync.has(n))return(async()=>{let n=await i.call(t,e);return a.call(t,n)})();let r=i.call(t,e);return a.call(t,r)}:t[r]=(...e)=>{if(this.defaults.async)return(async()=>{let n=await i.apply(t,e);return n===!1&&(n=await a.apply(t,e)),n})();let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.hooks=t}if(e.walkTokens){let t=this.defaults.walkTokens,r=e.walkTokens;n.walkTokens=function(e){let n=[];return n.push(r.call(this,e)),t&&(n=n.concat(t.call(this,e))),n}}this.defaults={...this.defaults,...n}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return Fi.lex(e,t??this.defaults)}parser(e,t){return P.parse(e,t??this.defaults)}parseMarkdown(e){return(t,n)=>{let r={...n},i={...this.defaults,...r},a=this.onError(!!i.silent,!!i.async);if(this.defaults.async===!0&&r.async===!1)return a(Error(`marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.`));if(typeof t>`u`||t===null)return a(Error(`marked(): input parameter is undefined or null`));if(typeof t!=`string`)return a(Error(`marked(): input parameter is of type `+Object.prototype.toString.call(t)+`, string expected`));if(i.hooks&&(i.hooks.options=i,i.hooks.block=e),i.async)return(async()=>{let n=i.hooks?await i.hooks.preprocess(t):t,r=await(i.hooks?await i.hooks.provideLexer(e):e?Fi.lex:Fi.lexInline)(n,i),a=i.hooks?await i.hooks.processAllTokens(r):r;i.walkTokens&&await Promise.all(this.walkTokens(a,i.walkTokens));let o=await(i.hooks?await i.hooks.provideParser(e):e?P.parse:P.parseInline)(a,i);return i.hooks?await i.hooks.postprocess(o):o})().catch(a);try{i.hooks&&(t=i.hooks.preprocess(t));let n=(i.hooks?i.hooks.provideLexer(e):e?Fi.lex:Fi.lexInline)(t,i);i.hooks&&(n=i.hooks.processAllTokens(n)),i.walkTokens&&this.walkTokens(n,i.walkTokens);let r=(i.hooks?i.hooks.provideParser(e):e?P.parse:P.parseInline)(n,i);return i.hooks&&(r=i.hooks.postprocess(r)),r}catch(e){return a(e)}}}onError(e,t){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let e=`<p>An error occurred:</p><pre>`+Ti(n.message+``,!0)+`</pre>`;return t?Promise.resolve(e):e}if(t)return Promise.reject(n);throw n}}};function L(e,t){return I.parse(e,t)}L.options=L.setOptions=function(e){return I.setOptions(e),L.defaults=I.defaults,cr(L.defaults),L},L.getDefaults=or,L.defaults=sr;function Ri(...e){return I.use(...e),L.defaults=I.defaults,cr(L.defaults),L}L.use=Ri,L.walkTokens=function(e,t){return I.walkTokens(e,t)},L.parseInline=I.parseInline,L.Parser=P,L.parser=P.parse,L.Renderer=Ii,L.TextRenderer=Li,L.Lexer=Fi,L.lexer=Fi.lex,L.Tokenizer=Pi,L.Hooks=F,L.parse=L,L.options,L.setOptions,L.walkTokens,L.parseInline,P.parse,Fi.lex;var zi=`lab-01-variabilidade-merge-sort`,Bi=`avaliacao-desempenho-sistemas-2026-2`,Vi=[{title:`1. Criar a entrada`,command:`python3 scripts/gerar_entrada.py 50000 entrada.txt`,expected:`Arquivo 'entrada.txt' gerado com 50000 números (modo: aleatorio).`},{title:`2. Rodar o experimento`,command:`./scripts/executar_experimento.sh entrada.txt 50000`,expected:`Executando python... Executando java... Experimento concluído.`},{title:`3. Conferir a tabela`,command:`cat resultados/experimento.csv`,expected:`Uma tabela CSV com linguagem, tamanho, execução, tempos e memória.`}],Hi=[{label:`Tempo real`,description:`É o tempo do cronômetro: começa quando o programa inicia e termina quando ele acaba.`},{label:`Tempo de usuário`,description:`É o tempo de CPU gasto pelo próprio programa comparando e organizando números.`},{label:`Tempo de sistema`,description:`É o tempo de CPU gasto em pedidos ao sistema operacional, como ler o arquivo de entrada.`},{label:`Memória`,description:`É o maior espaço de memória usado pelo programa durante a execução.`}],Ui=[{title:`Exercício 1`,subtitle:`Conhecer as duas implementações`,body:`Antes de medir, compare os arquivos Python e Java. Os dois fazem Merge Sort: dividem a lista em partes menores, ordenam essas partes e depois juntam tudo.`,commands:[`cat merge_sort.py`,`cat MergeSort.java`],checks:[`Onde acontece a recursão em cada linguagem.`,`Onde acontece a mesclagem, chamada de merge.`,`Onde cada programa confirma que o resultado ficou ordenado.`]},{title:`Exercício 2`,subtitle:`Gerar uma entrada e medir pela primeira vez`,body:`Crie uma lista com 50 mil números e rode Python e Java cinco vezes cada. O CSV será acumulativo: novas medições entram no final do arquivo.`,commands:[`python3 scripts/gerar_entrada.py 50000 entrada.txt`,`./scripts/executar_experimento.sh entrada.txt 50000`,`cat resultados/experimento.csv`],checks:[`Aparecem linhas para python e java.`,`Cada linguagem tem mais de uma execução.`,`Os tempos não precisam ser iguais aos exemplos.`]},{title:`Exercício 3`,subtitle:`Observar a variação entre execuções`,body:`Use o mesmo arquivo de entrada e rode o experimento novamente. A pergunta central é: as repetições deram exatamente o mesmo tempo?`,commands:[`./scripts/executar_experimento.sh entrada.txt 50000`,`cat resultados/experimento.csv`],checks:[`Compare as linhas python,50000 entre si.`,`Compare as linhas java,50000 entre si.`,`Calcule média e desvio padrão do tempo_real_s.`]},{title:`Exercício 4`,subtitle:`Testar tamanhos diferentes`,body:`Agora a ideia é observar escalabilidade: o que acontece quando o tamanho da entrada cresce?`,commands:[`python3 scripts/gerar_entrada.py 10000 entrada-10000.txt`,`./scripts/executar_experimento.sh entrada-10000.txt 10000`,`python3 scripts/gerar_entrada.py 100000 entrada-100000.txt`,`./scripts/executar_experimento.sh entrada-100000.txt 100000`,`python3 scripts/gerar_entrada.py 1000000 entrada-1000000.txt`,`./scripts/executar_experimento.sh entrada-1000000.txt 1000000`],checks:[`O número usado para gerar a entrada deve ser o mesmo usado no experimento.`,`O CSV deve ter resultados para pelo menos três tamanhos.`,`Entradas grandes podem demorar alguns segundos.`],reflection:[[`Observação inicial`,`Qual foi o tempo de execução das duas versões (Python e Java) com entradas pequenas? Houve diferença significativa?`],[`Escalando a entrada`,`O que acontece com os tempos de execução quando você aumenta o tamanho da entrada? Quem parece mais rápido em cada cenário?`],[`Ponto de virada`,`Você percebeu alguma diferença na comparação das duas versões ao aumentar a entrada? Os resultados se invertem em algum momento?`],[`Reflexão sobre causas`,`Por que você acha que Python pode parecer mais rápido em entradas pequenas, mas Java tende a melhorar em entradas maiores?`],[`Questão crítica`,`O que esses resultados dizem sobre como devemos avaliar o desempenho de linguagens diferentes? É suficiente rodar apenas uma vez com uma entrada pequena?`],[`Conexão prática`,`Em quais tipos de aplicações você acha que Python seria mais vantajoso e em quais Java poderia se destacar?`]]},{title:`Exercício 5`,subtitle:`Criar gráficos com a ferramenta que preferir`,body:`Use o CSV para montar gráficos. Você pode usar Datawrapper, Planilhas Google, Excel, LibreOffice Calc ou outra ferramenta que já conheça. Se houver várias execuções por tamanho, calcule a média antes de fazer o gráfico de tempo.`,commands:[`cat resultados/experimento.csv`],checks:[`Gráfico de tempo de execução versus tamanho da entrada.`,`Gráfico usando memória ou outra métrica relevante.`,`Linhas ou cores separadas para Python e Java.`]},{title:`Exercício 6`,subtitle:`Escrever o relatório final`,body:`O relatório deve usar os dados e gráficos para sustentar as conclusões. A resposta não deve ser baseada em uma execução isolada.`,commands:[],checks:[`Comparação entre linguagens.`,`Variabilidade entre execuções.`,`Escalabilidade e relação com O(n log n).`,`Consumo de memória.`,`Uma métrica adicional que valeria medir.`]}];function Wi({children:e}){return(0,j.jsx)(`pre`,{className:`roteiro-code`,children:(0,j.jsx)(`code`,{children:e})})}function Gi({disciplina:e,lab:t,disciplinaSlug:n,labSlug:r}){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)($n,{}),(0,j.jsxs)(`main`,{className:`container roteiro-page`,children:[(0,j.jsxs)(`section`,{className:`roteiro-hero`,children:[(0,j.jsxs)(`div`,{className:`breadcrumb`,children:[(0,j.jsx)(A,{to:`/laboratorios`,children:`Laboratórios`}),` › `,(0,j.jsx)(A,{to:`/laboratorios/${n}/${r}`,children:t.nome}),` › Roteiro`]}),(0,j.jsxs)(`div`,{className:`roteiro-hero-grid`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`p`,{className:`roteiro-kicker`,children:e.nome}),(0,j.jsx)(`h1`,{children:`Lab 01: Variabilidade e Comparação de Desempenho`}),(0,j.jsx)(`p`,{children:`Um roteiro guiado para entender por que medir o tempo de um programa uma única vez não basta. O aluno compara Merge Sort em Python e Java, coleta dados, cria gráficos e escreve uma conclusão baseada em evidência.`}),(0,j.jsxs)(`div`,{className:`roteiro-actions`,children:[(0,j.jsx)(`a`,{className:`btn-primary`,href:`#passo-a-passo`,children:`Começar roteiro`}),(0,j.jsx)(`a`,{className:`btn-secondary`,href:`#entrega`,children:`Ver entrega final`}),(0,j.jsxs)(A,{to:`/laboratorios/${n}/${r}`,className:`roteiro-return-btn`,children:[(0,j.jsx)(`span`,{"aria-hidden":`true`,children:`←`}),` Voltar para a página do laboratório`]})]})]}),(0,j.jsxs)(`aside`,{className:`roteiro-summary`,"aria-label":`Resumo do laboratório`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`span`,{children:`Professora`}),(0,j.jsx)(`strong`,{children:t.professor.nome})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`span`,{children:`Duração`}),(0,j.jsx)(`strong`,{children:t.duracao})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`span`,{children:`Nível`}),(0,j.jsx)(`strong`,{children:t.nivel})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`span`,{children:`Ferramentas`}),(0,j.jsx)(`strong`,{children:`Python, Java, Docker, CSV`})]})]})]})]}),(0,j.jsxs)(`section`,{className:`roteiro-panel roteiro-intro`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`p`,{className:`section-title`,children:`Ideia central`}),(0,j.jsx)(`h2`,{children:`O mesmo caminho pode levar tempos diferentes`}),(0,j.jsx)(`p`,{children:`Imagine cronometrar todos os dias o tempo de casa até a faculdade. A rota é a mesma, mas o trânsito, o sinal e pequenas diferenças no caminho mudam o resultado. Com programas acontece algo parecido: o mesmo código, com os mesmos dados, pode variar entre execuções.`})]}),(0,j.jsxs)(`div`,{className:`roteiro-analogy`,"aria-label":`Analogia visual do experimento`,children:[(0,j.jsx)(`div`,{children:`Casa`}),(0,j.jsx)(`span`,{children:`rota igual`}),(0,j.jsx)(`div`,{children:`Faculdade`}),(0,j.jsx)(`small`,{children:`tempos diferentes a cada medição`})]})]}),(0,j.jsxs)(`section`,{className:`roteiro-panel`,children:[(0,j.jsx)(`p`,{className:`section-title`,children:`Como pensar no experimento`}),(0,j.jsxs)(`div`,{className:`roteiro-flow`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`Entrada`}),(0,j.jsx)(`span`,{children:`Lista de números`})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`Repetições`}),(0,j.jsx)(`span`,{children:`Python e Java várias vezes`})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`CSV`}),(0,j.jsx)(`span`,{children:`Tempo e memória registrados`})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`Gráficos`}),(0,j.jsx)(`span`,{children:`Comparação por linguagem`})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`strong`,{children:`Relatório`}),(0,j.jsx)(`span`,{children:`Conclusão com evidência`})]})]})]}),(0,j.jsxs)(`section`,{className:`roteiro-panel`,children:[(0,j.jsx)(`p`,{className:`section-title`,children:`Preparação`}),(0,j.jsxs)(`div`,{className:`roteiro-two-col`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`h2`,{children:`1. Abra o ambiente do laboratório`}),(0,j.jsx)(`p`,{children:`O Docker funciona como uma caixa pronta: dentro dela já estão Python, Java e as ferramentas do experimento. Primeiro ligue a caixa, depois entre nela.`})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(Wi,{children:`docker compose up -d
docker compose exec avd2026-2-lab-01 bash --login`}),(0,j.jsxs)(`p`,{className:`roteiro-hint`,children:[`Quando aparecer algo parecido com `,(0,j.jsx)(`code`,{children:`root@...:/lab#`}),`, os próximos comandos já são dentro do container.`]})]})]})]}),(0,j.jsxs)(`section`,{className:`roteiro-panel`,id:`passo-a-passo`,children:[(0,j.jsx)(`p`,{className:`section-title`,children:`Resumo executável`}),(0,j.jsx)(`h2`,{children:`O caminho mínimo para gerar dados`}),(0,j.jsx)(`div`,{className:`roteiro-command-grid`,children:Vi.map((e,t)=>(0,j.jsxs)(`article`,{className:`roteiro-command-card${t===2?` roteiro-command-card--wide`:``}`,children:[(0,j.jsx)(`h3`,{children:e.title}),(0,j.jsx)(Wi,{children:e.command}),(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:`Esperado:`}),` `,e.expected]})]},e.title))}),(0,j.jsxs)(`div`,{className:`roteiro-warning`,children:[(0,j.jsx)(`strong`,{children:`Atenção ao tamanho da entrada`}),(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:`50.000 é apenas um exemplo.`}),` Você pode escolher outro tamanho de entrada; só use o mesmo número para gerar o arquivo e para executar o experimento.`]}),(0,j.jsxs)(`div`,{className:`roteiro-size-guide`,"aria-label":`Sugestões de tamanhos de entrada`,children:[(0,j.jsx)(`span`,{children:`Boas opções para testar:`}),(0,j.jsx)(`code`,{children:`10.000`}),(0,j.jsx)(`code`,{children:`50.000`}),(0,j.jsx)(`code`,{children:`100.000`}),(0,j.jsx)(`code`,{children:`1.000.000`})]}),(0,j.jsx)(Wi,{children:`python3 scripts/gerar_entrada.py 200000 entrada.txt
./scripts/executar_experimento.sh entrada.txt 200000`})]})]}),(0,j.jsxs)(`section`,{className:`roteiro-panel`,children:[(0,j.jsx)(`p`,{className:`section-title`,children:`Conceitos que aparecem no CSV`}),(0,j.jsx)(`h2`,{children:`Como ler as métricas sem travar no vocabulário`}),(0,j.jsx)(`div`,{className:`roteiro-metric-grid`,children:Hi.map(e=>(0,j.jsxs)(`article`,{className:`roteiro-metric-card`,children:[(0,j.jsx)(`span`,{children:e.label}),(0,j.jsx)(`p`,{children:e.description})]},e.label))}),(0,j.jsxs)(`div`,{className:`roteiro-note`,children:[(0,j.jsx)(`strong`,{children:`JIT no Java`}),(0,j.jsx)(`p`,{children:`A máquina virtual Java pode preparar e otimizar partes do código durante as primeiras execuções. Por isso, comparar só uma rodada pode levar a uma conclusão fraca.`})]})]}),(0,j.jsxs)(`section`,{className:`roteiro-panel`,children:[(0,j.jsx)(`p`,{className:`section-title`,children:`Exercícios`}),(0,j.jsx)(`h2`,{children:`Passo a passo do laboratório`}),(0,j.jsx)(`div`,{className:`roteiro-exercises`,children:Ui.map(e=>(0,j.jsxs)(`article`,{className:`roteiro-exercise`,children:[(0,j.jsxs)(`div`,{className:`roteiro-exercise-head`,children:[(0,j.jsx)(`span`,{children:e.title}),(0,j.jsx)(`h3`,{children:e.subtitle})]}),(0,j.jsx)(`p`,{children:e.body}),e.commands.length>0&&(0,j.jsx)(Wi,{children:e.commands.join(`
`)}),(0,j.jsx)(`ul`,{children:e.checks.map(e=>(0,j.jsx)(`li`,{children:e},e))}),e.reflection&&(0,j.jsxs)(`div`,{className:`roteiro-reflection`,children:[(0,j.jsx)(`strong`,{children:`Depois dos testes, discuta estas questões`}),(0,j.jsx)(`ol`,{children:e.reflection.map(([e,t])=>(0,j.jsxs)(`li`,{children:[(0,j.jsx)(`b`,{children:e}),(0,j.jsx)(`span`,{children:t})]},e))})]})]},e.title))})]}),(0,j.jsxs)(`section`,{className:`roteiro-panel`,id:`entrega`,children:[(0,j.jsx)(`p`,{className:`section-title`,children:`Entrega final`}),(0,j.jsx)(`h2`,{children:`O relatório precisa responder estas cinco perguntas`}),(0,j.jsxs)(`ol`,{className:`roteiro-report-list`,children:[(0,j.jsx)(`li`,{children:`Qual implementação foi mais rápida? Isso se manteve em todos os tamanhos?`}),(0,j.jsx)(`li`,{children:`Uma única execução seria suficiente para afirmar qual linguagem é mais rápida?`}),(0,j.jsx)(`li`,{children:`O crescimento do tempo parece linear ou mais acentuado? Relacione com O(n log n).`}),(0,j.jsx)(`li`,{children:`O consumo de memória cresce da mesma forma que o tempo?`}),(0,j.jsx)(`li`,{children:`Além de tempo e memória, qual outra métrica seria interessante medir?`})]})]}),(0,j.jsxs)(`section`,{className:`roteiro-panel roteiro-finish`,children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`p`,{className:`section-title`,children:`Encerramento`}),(0,j.jsx)(`h2`,{children:`Ao terminar, desligue o ambiente`}),(0,j.jsxs)(`p`,{children:[`Os resultados continuam salvos na pasta `,(0,j.jsx)(`code`,{children:`resultados/`}),`.`]})]}),(0,j.jsx)(Wi,{children:`exit
docker compose down`})]})]})]})}function Ki(){let{disciplinaSlug:e,labSlug:t}=ht(),n=er.disciplinas.find(t=>t.slug===e),r=n?.labs.find(e=>e.slug===t),i=r?.readme&&ir[r.readme]?L.parse(ir[r.readme]):null;return r&&e===Bi&&t===zi?(0,j.jsx)(Gi,{disciplina:n,lab:r,disciplinaSlug:e,labSlug:t}):!r||!i?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)($n,{}),(0,j.jsx)(`div`,{className:`container`,children:(0,j.jsxs)(`div`,{className:`page-hero`,children:[(0,j.jsx)(`h1`,{children:`Roteiro não encontrado`}),(0,j.jsx)(A,{to:`/laboratorios`,children:`← Voltar ao catálogo`})]})})]}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)($n,{}),(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsxs)(`div`,{className:`page-hero`,children:[(0,j.jsxs)(`div`,{className:`breadcrumb`,children:[(0,j.jsx)(A,{to:`/laboratorios`,children:`Laboratórios`}),` › `,(0,j.jsx)(A,{to:`/laboratorios/${e}/${t}`,children:r.nome}),` › Roteiro`]}),(0,j.jsxs)(`h1`,{className:`detail-title`,children:[`Roteiro — `,r.nome]}),(0,j.jsx)(A,{to:`/laboratorios/${e}/${t}`,className:`roteiro-return-btn roteiro-back`,children:`← Voltar para a página do laboratório`})]}),(0,j.jsx)(`div`,{className:`detail-body`,children:(0,j.jsx)(`div`,{className:`readme-content`,dangerouslySetInnerHTML:{__html:i}})})]})]})}function qi(){return(0,j.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,j.jsx)(`path`,{d:`M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.8h10a2.8 2.8 0 0 0 2.8-2.8V7A2.8 2.8 0 0 0 17 4.2H7Zm10.25 1.65a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 6.5A5.5 5.5 0 1 1 6.5 12 5.5 5.5 0 0 1 12 6.5Zm0 2.2A3.3 3.3 0 1 0 15.3 12 3.3 3.3 0 0 0 12 8.7Z`,fill:`currentColor`})})}function Ji(){return(0,j.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,j.jsx)(`path`,{d:`M6.94 8.5A1.56 1.56 0 1 1 6.9 5.38a1.56 1.56 0 0 1 .04 3.12ZM5.6 9.8h2.67V18H5.6Zm4.34 0h2.55v1.12h.04a2.79 2.79 0 0 1 2.52-1.38c2.7 0 3.2 1.78 3.2 4.1V18h-2.66v-3.89c0-.93-.02-2.12-1.3-2.12s-1.5 1.01-1.5 2.05V18H9.94Z`,fill:`currentColor`})})}function Yi(){return(0,j.jsx)(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`,children:(0,j.jsx)(`path`,{d:`M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.21.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18a2.65 2.65 0 0 0-1.1-1.46c-.9-.62.07-.6.07-.6a2.1 2.1 0 0 1 1.53 1.03 2.14 2.14 0 0 0 2.92.84 2.16 2.16 0 0 1 .64-1.35c-2.22-.25-4.56-1.11-4.56-4.93a3.85 3.85 0 0 1 1.03-2.68 3.57 3.57 0 0 1 .1-2.64s.84-.27 2.75 1.03a9.5 9.5 0 0 1 5 0c1.9-1.3 2.74-1.03 2.74-1.03a3.57 3.57 0 0 1 .1 2.64 3.84 3.84 0 0 1 1.03 2.68c0 3.83-2.34 4.68-4.58 4.93a2.4 2.4 0 0 1 .69 1.86V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z`,fill:`currentColor`})})}var Xi=[{href:`https://instagram.com/daviddev_m`,label:`Instagram`,handle:`@daviddev_m`,icon:(0,j.jsx)(qi,{})},{href:`https://br.linkedin.com/in/davidmaiadev`,label:`LinkedIn`,handle:`linkedin.com/in/davidmaiadev`,icon:(0,j.jsx)(Ji,{})},{href:`https://github.com/Daviddevlinux`,label:`GitHub`,handle:`github.com/Daviddevlinux`,icon:(0,j.jsx)(Yi,{})}];function Zi(){return(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)($n,{}),(0,j.jsxs)(`div`,{className:`container`,children:[(0,j.jsx)(`div`,{className:`page-hero`,children:(0,j.jsx)(`h1`,{children:`Contato`})}),(0,j.jsx)(`div`,{className:`detail-body`,children:(0,j.jsxs)(`div`,{className:`contact-layout`,children:[(0,j.jsxs)(`section`,{className:`profile-card`,children:[(0,j.jsx)(`div`,{className:`profile-header profile-header-stack`,children:(0,j.jsxs)(`div`,{className:`profile-identity`,children:[(0,j.jsx)(`div`,{className:`profile-avatar`,children:`DM`}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`div`,{className:`profile-name`,children:`David Gonçalves Maia`}),(0,j.jsx)(`div`,{className:`profile-sub`,children:`Sistemas de Informação · UFPB`}),(0,j.jsx)(`a`,{href:`mailto:david.goncalves@dcx.ufpb.br`,className:`profile-email`,children:`david.goncalves@dcx.ufpb.br`})]})]})}),(0,j.jsx)(`div`,{className:`social-strip`,children:Xi.map(e=>(0,j.jsxs)(`a`,{href:e.href,target:`_blank`,rel:`noreferrer`,className:`social-link`,"aria-label":e.label,title:e.label,children:[(0,j.jsx)(`span`,{className:`social-icon`,children:e.icon}),(0,j.jsxs)(`span`,{className:`social-meta`,children:[(0,j.jsx)(`span`,{className:`social-name`,children:e.label}),(0,j.jsx)(`span`,{className:`social-handle`,children:e.handle})]})]},e.label))})]}),(0,j.jsxs)(`section`,{className:`contrib-card`,children:[(0,j.jsx)(`div`,{className:`section-title`,children:`Contribuição`}),(0,j.jsx)(`h2`,{children:`Quer melhorar o LabDock?`}),(0,j.jsx)(`p`,{children:`O projeto possui código público no GitHub. Se quiser contribuir com melhorias, correções ou novos laboratórios, entre no perfil e acompanhe o repositório.`}),(0,j.jsxs)(`a`,{href:`https://github.com/Daviddevlinux/labdock`,target:`_blank`,rel:`noreferrer`,className:`contrib-button`,children:[(0,j.jsx)(Yi,{}),(0,j.jsx)(`span`,{children:`Ver GitHub do projeto`})]})]})]})})]})]})}function Qi(){return Zn(),(0,j.jsx)(On,{basename:`/labdock/`.replace(/\/$/,``),children:(0,j.jsxs)(Bt,{children:[(0,j.jsx)(Rt,{path:`/`,element:(0,j.jsx)(tr,{})}),(0,j.jsx)(Rt,{path:`/sobre`,element:(0,j.jsx)(nr,{})}),(0,j.jsx)(Rt,{path:`/laboratorios`,element:(0,j.jsx)(rr,{})}),(0,j.jsx)(Rt,{path:`/laboratorios/:disciplinaSlug/:labSlug`,element:(0,j.jsx)(ar,{})}),(0,j.jsx)(Rt,{path:`/laboratorios/:disciplinaSlug/:labSlug/roteiro`,element:(0,j.jsx)(Ki,{})}),(0,j.jsx)(Rt,{path:`/contato`,element:(0,j.jsx)(Zi,{})})]})})}(0,Jn.createRoot)(document.getElementById(`root`)).render((0,j.jsx)(x.StrictMode,{children:(0,j.jsx)(Qi,{})}));