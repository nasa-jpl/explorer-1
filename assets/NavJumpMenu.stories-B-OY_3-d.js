import{_ as r}from"./NavJumpMenu-BjW7b6L9.js";import"./iframe-D1Ox32QS.js";import"./preload-helper-PPVm8Dsz.js";import"./mixins-CRTkhkDh.js";import"./useApi-CUWMwLLw-DLzCOqQI.js";import"./NavSecondary-BI2bCAym.js";import"./theme-dxOcSNGa.js";import"./BaseLink-BfOpNIkS.js";import"./MixinAnimationCaret-CokuCMPt.js";import"./IconCaret-BDdM6HUq.js";import"./IconDropdown-yOd6WBrj.js";import"./NavDropdownToggle-BOLppCUG.js";import"./NavSecondaryDropdownContent-B4ZR86fw.js";import"./getHeadingId-nSxJa9Jj.js";import"./lodash-BAIanqd6.js";const v={title:"Navigation/Jump Menu",component:r,tags:["navigation"],excludeStories:/.*Data$/,decorators:()=>({template:'<story style="visibility: visible!important;" />'})},t=[{title:"Heading title",path:"#heading_title"},{title:"Heading title",path:"#heading_title"},{title:"Heading title",path:"#heading_title"},{title:"Heading title",path:"#heading_title"},{title:"Heading title",path:"#heading_title"}],e={name:"Jump Menu",args:{title:"Page Title",jumpLinks:t,invert:!0}},a={args:{title:"Page Title",jumpLinks:[...t,...t,...t,...t,...t,...t,...t,...t],invert:!0}},i={args:{title:"Page Title",jumpLinks:t,invert:!1}},_=["BaseStory","ExtraLong","Light"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Jump Menu',
  args: {
    title: 'Page Title',
    jumpLinks: JumpLinksData,
    invert: true
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Page Title',
    jumpLinks: [...JumpLinksData, ...JumpLinksData, ...JumpLinksData, ...JumpLinksData, ...JumpLinksData, ...JumpLinksData, ...JumpLinksData, ...JumpLinksData],
    invert: true
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Page Title',
    jumpLinks: JumpLinksData,
    invert: false
  }
}`,...i.parameters?.docs?.source}}};export{e as BaseStory,a as ExtraLong,i as Light,_ as __namedExportsOrder,v as default};
