import{c as o,j as e}from"./createLucideIcon.B0yEi3NI.js";import{r as l}from"./index.BB0SbgvW.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],d=o("chevron-down",i);function m({question:r,answer:s}){const[t,a]=l.useState(!1);return e.jsxs("div",{className:"border-b border-slate-200 dark:border-slate-700",children:[e.jsxs("button",{className:"w-full flex items-center justify-between py-4 text-left font-semibold text-neutral-dark dark:text-slate-100 hover:text-primary dark:hover:text-primary transition-colors",onClick:()=>a(n=>!n),"aria-expanded":t,children:[e.jsx("span",{children:r}),e.jsx(d,{className:`flex-shrink-0 ml-4 transition-transform ${t?"rotate-180":""}`,size:20})]}),t&&e.jsx("div",{className:"pb-4 text-neutral-gray dark:text-slate-300 leading-relaxed",children:s})]})}export{m as default};
