import{_ as r}from"./NavJumpMenu-BlHFP8xd.js";import"./iframe-CoLrd_hQ.js";import"./preload-helper-PPVm8Dsz.js";import"./mixins-r55fQzOR.js";import"./useApi-CUWMwLLw-DtZ1yEsN.js";import"./NavSecondary-Ch-iJVBc.js";import"./theme-Ptw8h_Ex.js";import"./BaseLink-CFJdrrae.js";import"./MixinAnimationCaret-CLXRu7v7.js";import"./IconCaret-DHq9KBLr.js";import"./IconDropdown-BqAUAmgf.js";import"./NavDropdownToggle-CX1m9mND.js";import"./NavSecondaryDropdownContent-CCzeg2Ai.js";import"./getHeadingId-DDErTO5X.js";import"./lodash-BmWiuDpl.js";const v={title:"Navigation/Jump Menu",component:r,tags:["navigation"],excludeStories:/.*Data$/,decorators:()=>({template:'<story style="visibility: visible!important;" />'})},t=[{title:"Heading title",path:"#heading_title"},{title:"Heading title",path:"#heading_title"},{title:"Heading title",path:"#heading_title"},{title:"Heading title",path:"#heading_title"},{title:"Heading title",path:"#heading_title"}],e={name:"Jump Menu",args:{title:"Page Title",jumpLinks:t,invert:!0}},a={args:{title:"Page Title",jumpLinks:[...t,...t,...t,...t,...t,...t,...t,...t],invert:!0}},i={args:{title:"Page Title",jumpLinks:t,invert:!1}},_=["BaseStory","ExtraLong","Light"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
