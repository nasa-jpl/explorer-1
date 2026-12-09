import{B as n}from"./BaseButton-CSIdTsNi.js";import{I as c,a as i}from"./IconPrev-BlPTfVU9.js";const p={title:"Components/Base/BaseButton",component:n,excludeStories:/.*(Data)$/,parameters:{slots:{default:"The contents of the button, usually text. Override with `<template #default>`",iconLeft:"Appears to the left of the `default` slot. Override with `<template #iconLeft>`",iconRight:"Appears to the right of the `default` slot. Override with `<template #iconRight>`"},docs:{description:{component:"Simple button with style variations."}}}},t={ariaLabel:"Link to learn more",compact:!1,disabled:!1,to:"/",default:"Button"},e={name:"Primary Button",args:{...t,variant:"primary"}},a={args:{...t,variant:"secondary"}},r={args:{...t,variant:"dark"},decorators:[()=>({template:'<div id="storyRoot" class="p-8 bg-gray-dark edu:bg-primary-dark"><story/></div>'})]},o={args:{...t,compact:!0},parameters:{slots:{iconLeft:{description:"Appears to the left of the `default` slot. Override with `<template #iconLeft>`",components:{IconPrev:c},template:'<IconPrev class="text-xs mr-2" />'}}}},s={args:{...t,compact:!0},parameters:{slots:{iconRight:{description:"Appears to the right of the `default` slot. Override with `<template #iconRight>`",components:{IconNext:i},template:'<IconNext class="text-xs ml-2" />'}}}},m=["BaseButtonData","BaseStory","SecondaryButton","DarkButton","IconLeft","IconRight"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Primary Button',
  args: {
    ...BaseButtonData,
    variant: 'primary'
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    ...BaseButtonData,
    variant: 'secondary'
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    ...BaseButtonData,
    variant: 'dark'
  },
  decorators: [() => ({
    template: \`<div id="storyRoot" class="p-8 bg-gray-dark edu:bg-primary-dark"><story/></div>\`
  })]
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    ...BaseButtonData,
    compact: true
  },
  parameters: {
    slots: {
      iconLeft: {
        description: 'Appears to the left of the \`default\` slot. Override with \`<template #iconLeft>\`',
        components: {
          IconPrev
        },
        template: \`<IconPrev class="text-xs mr-2" />\`
      }
    }
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    ...BaseButtonData,
    compact: true
  },
  parameters: {
    slots: {
      iconRight: {
        description: 'Appears to the right of the \`default\` slot. Override with \`<template #iconRight>\`',
        components: {
          IconNext
        },
        template: \`<IconNext class="text-xs ml-2" />\`
      }
    }
  }
}`,...s.parameters?.docs?.source}}};const u=Object.freeze(Object.defineProperty({__proto__:null,BaseButtonData:t,BaseStory:e,DarkButton:r,IconLeft:o,IconRight:s,SecondaryButton:a,__namedExportsOrder:m,default:p},Symbol.toStringTag,{value:"Module"}));export{u as B};
