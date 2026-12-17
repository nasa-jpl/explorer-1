import{S as o}from"./SearchResultGridItem-DSWa0oCL.js";import"./iframe-CoLrd_hQ.js";import"./preload-helper-PPVm8Dsz.js";import"./theme-Ptw8h_Ex.js";import"./BaseLink-CFJdrrae.js";import"./MixinAnimationCaret-CLXRu7v7.js";import"./IconCaret-DHq9KBLr.js";import"./BaseImage-B9Zpd_lW.js";import"./BaseImagePlaceholder-Dv5dqvkH.js";import"./BlockLinkCard-CtSTdsEb.js";import"./mixins-r55fQzOR.js";import"./useApi-CUWMwLLw-DtZ1yEsN.js";import"./IconArrow-B1NmbnQf.js";import"./IconExternal-tInDi0P-.js";import"./BasePill-DE27kQeI.js";import"./constants-KGHeBXa6.js";import"./MetadataEduResource-B85FCW6-.js";import"./rangeifyGrades-Bdhy67Lw.js";import"./IconEduTechnology-ByUpM5ld.js";import"./IconTime-C6u2m3BI.js";import"./CalendarChip-CeF14iu3.js";import"./MetadataEvent-Ko1XYU1i.js";import"./IconCalendar-Bx51005P.js";import"./IconLocation-T8ZmsHn3.js";import"./BlockLinkTile-CVekkFKE.js";import"./lookupContentType-C8Hcfy8B.js";const N={title:"Components/Cards/SearchResultGridItem",component:o,tags:["search","cards"],decorators:[()=>({template:'<div id="storyRoot" class="relative grid grid-cols-2 gap-3 lg:grid-cols-3"><story/></div>'})],parameters:{html:{root:"#storyRoot"}},excludeStories:/.*Data$/},e={page:{content_type:"",url:"/topics/placeholder-slug-1",type:"news",topic:"Moon",date:"May 22, 2018",title:"How engineers at NASA-JPL persevered to develop a ventilator",image:{src:{url:"https://picsum.photos/490/490",width:490,height:490},alt:"Alt text"}},headingLevel:"h2"},t={name:"Standard Result",args:{...e.page,pageContentType:e.page.content_type}},r={args:{...e.page,pageContentType:"news_news",headingLevel:"h2"}},a={args:{...e.page,pageContentType:"missions_mission",headingLevel:"h2"}},s={args:{...e.page,startTime:"00:00:00-08:00",startDate:"2021-11-11"}},f=["SearchResultGridCardData","BaseStory","NewsResult","MissionResult","Event"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Standard Result',
  args: {
    ...SearchResultGridCardData.page,
    pageContentType: SearchResultGridCardData.page.content_type
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    ...SearchResultGridCardData.page,
    pageContentType: 'news_news',
    headingLevel: 'h2'
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    ...SearchResultGridCardData.page,
    pageContentType: 'missions_mission',
    headingLevel: 'h2'
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    ...SearchResultGridCardData.page,
    startTime: '00:00:00-08:00',
    startDate: '2021-11-11'
  }
}`,...s.parameters?.docs?.source}}};export{t as BaseStory,s as Event,a as MissionResult,r as NewsResult,e as SearchResultGridCardData,f as __namedExportsOrder,N as default};
