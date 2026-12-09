import{S as o}from"./SearchResultGridItem-IXdTAYN-.js";import"./iframe-D1Ox32QS.js";import"./preload-helper-PPVm8Dsz.js";import"./theme-dxOcSNGa.js";import"./BaseLink-BfOpNIkS.js";import"./MixinAnimationCaret-CokuCMPt.js";import"./IconCaret-BDdM6HUq.js";import"./BaseImage-BIxAQreN.js";import"./BaseImagePlaceholder-DHJM8w6D.js";import"./BlockLinkCard-DCSycevp.js";import"./mixins-CRTkhkDh.js";import"./useApi-CUWMwLLw-DLzCOqQI.js";import"./IconArrow-C3mW6kdp.js";import"./IconExternal-CU-k1KbF.js";import"./BasePill-DiyVvDH8.js";import"./constants-KGHeBXa6.js";import"./MetadataEduResource-Cc04zawu.js";import"./rangeifyGrades-q4aSU2S6.js";import"./IconEduTechnology-DrBestsr.js";import"./IconTime-C7pPouUH.js";import"./CalendarChip-CnTvCiu5.js";import"./MetadataEvent-CMfFtq4T.js";import"./IconCalendar-BuaHGBZm.js";import"./IconLocation-DGJg7QY6.js";import"./BlockLinkTile-B_9tlGGy.js";import"./lookupContentType-C8Hcfy8B.js";const N={title:"Components/Cards/SearchResultGridItem",component:o,tags:["search","cards"],decorators:[()=>({template:'<div id="storyRoot" class="relative grid grid-cols-2 gap-3 lg:grid-cols-3"><story/></div>'})],parameters:{html:{root:"#storyRoot"}},excludeStories:/.*Data$/},e={page:{content_type:"",url:"/topics/placeholder-slug-1",type:"news",topic:"Moon",date:"May 22, 2018",title:"How engineers at NASA-JPL persevered to develop a ventilator",image:{src:{url:"https://picsum.photos/490/490",width:490,height:490},alt:"Alt text"}},headingLevel:"h2"},t={name:"Standard Result",args:{...e.page,pageContentType:e.page.content_type}},r={args:{...e.page,pageContentType:"news_news",headingLevel:"h2"}},a={args:{...e.page,pageContentType:"missions_mission",headingLevel:"h2"}},s={args:{...e.page,startTime:"00:00:00-08:00",startDate:"2021-11-11"}},f=["SearchResultGridCardData","BaseStory","NewsResult","MissionResult","Event"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
