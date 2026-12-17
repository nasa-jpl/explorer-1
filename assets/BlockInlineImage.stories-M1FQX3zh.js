import{a as r}from"./BaseImageCaption.stories-COtKeXzY.js";import{B as o}from"./BlockInlineImage-CzhQ6XEI.js";import"./BaseImageCaption-CUVHDgi3.js";import"./iframe-CoLrd_hQ.js";import"./preload-helper-PPVm8Dsz.js";import"./BaseLink-CFJdrrae.js";import"./theme-Ptw8h_Ex.js";import"./MixinAnimationCaret-CLXRu7v7.js";import"./IconCaret-DHq9KBLr.js";import"./mixins-r55fQzOR.js";import"./useApi-CUWMwLLw-DtZ1yEsN.js";import"./MixinFancybox-D6oY8fa-.js";import"./IconExpand-BfbsDw5t.js";import"./BaseImagePlaceholder-Dv5dqvkH.js";import"./BaseImage-B9Zpd_lW.js";import"./BlockText-t-utqxLp.js";const S={title:"Components/Blocks/BlockInlineImage",component:o,tags:["wagtail-blocks"],excludeStories:/.*(Data)$/},e={block:{blockType:"InlineImageBlock",text:`<p>Maecenas luctus finibus arcu, a sodales leo varius quis. Aenean bibendum pellentesque eros, porttitor tempus lectus elementum venenatis. Aliquam erat volutpat. Pellentesque congue sapien lacus, sit amet imperdiet diam pellentesque vitae. In egestas aliquet tellus et pulvinar.</p>
      <p>Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Aenean vestibulum eros sed erat elementum mattis. Etiam fermentum velit id libero vulputate, quis lacinia nunc consequat. Nullam maximus turpis non elementum mattis. Proin volutpat tellus et nibh suscipit posuere. </p>
      <p>Sed ipsum lorem, sodales a lacinia nec, sagittis in erat. Praesent vel est turpis. Suspendisse potenti. Vivamus quis odio ligula. Sed ornare magna elementum nibh tincidunt, non maximus felis lobortis. Cras in quam ornare, egestas nulla et, semper orci. Vivamus sed ornare ipsum. Aenean at tincidunt nunc, at euismod nibh. Integer molestie aliquam risus sed ultrices. </p>`,alignTo:"right",image:{...r,alt:"Inline image",src:{height:500,url:"https://picsum.photos/700/500",width:700},original:"https://picsum.photos/1400/1000"},displayCaption:!0}},a={name:"Align Right",args:{data:e.block,variant:"large"}},t={args:{data:{...e.block,caption:"<p>My custom caption.</p>"}}},n={args:{data:{...e.block,alignTo:"left"}}},i={args:{data:{...e.block,image:{...r,alt:"Inline image",src:{height:600,url:"https://picsum.photos//500/600",width:500}}},variant:"large"}},s={tags:["regression-887"],args:{data:{...e.block,text:`<h3>University of Nevada, Las Vegas (UNLV)</h3>
        <p>Ordinary paragraph text should wrap within the text column without overlapping the adjacent image.</p>
        <ul><li><a href="https://www.unlv.edu/sites/default/files/page_files/2693/Sciences-Research-QuantumComputing.pdf">https://www.unlv.edu/sites/default/files/page_files/2693/Sciences-Research-QuantumComputing.pdf</a></li></ul>`,image:{...r,alt:"Wide inline image",src:{height:56,url:"/explorer-1/images/png/brand-jpl-logo-222222-94h28w@2x.png",width:188},original:"/explorer-1/images/png/brand-jpl-logo-222222-94h28w@2x.png"}}}},C=["BlockInlineImageData","BaseStory","CustomCaption","AlignLeft","PortraitImage","WideImageLongLink"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Align Right',
  args: {
    data: BlockInlineImageData.block,
    variant: 'large'
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      ...BlockInlineImageData.block,
      caption: '<p>My custom caption.</p>'
    }
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      ...BlockInlineImageData.block,
      alignTo: 'left'
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    data: {
      ...BlockInlineImageData.block,
      image: {
        ...BaseImageCaptionData,
        alt: 'Inline image',
        src: {
          height: 600,
          url: 'https://picsum.photos//500/600',
          width: 500
        }
      }
    },
    variant: 'large'
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  tags: ['regression-887'],
  args: {
    data: {
      ...BlockInlineImageData.block,
      text: \`<h3>University of Nevada, Las Vegas (UNLV)</h3>
        <p>Ordinary paragraph text should wrap within the text column without overlapping the adjacent image.</p>
        <ul><li><a href="https://www.unlv.edu/sites/default/files/page_files/2693/Sciences-Research-QuantumComputing.pdf">https://www.unlv.edu/sites/default/files/page_files/2693/Sciences-Research-QuantumComputing.pdf</a></li></ul>\`,
      image: {
        ...BaseImageCaptionData,
        alt: 'Wide inline image',
        src: {
          height: 56,
          url: '/explorer-1/images/png/brand-jpl-logo-222222-94h28w@2x.png',
          width: 188
        },
        original: '/explorer-1/images/png/brand-jpl-logo-222222-94h28w@2x.png'
      }
    }
  }
}`,...s.parameters?.docs?.source}}};export{n as AlignLeft,a as BaseStory,e as BlockInlineImageData,t as CustomCaption,i as PortraitImage,s as WideImageLongLink,C as __namedExportsOrder,S as default};
