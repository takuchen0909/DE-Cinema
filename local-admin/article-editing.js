// Keep selection offsets stable when adding or removing inline emphasis.
export function toggleBold(text,start,end){
 if(start===end)return null;
 const selected=text.slice(start,end);
 if(selected.startsWith('**')&&selected.endsWith('**')&&selected.length>4)return {text:text.slice(0,start)+selected.slice(2,-2)+text.slice(end),start,end:end-4};
 if(text.slice(Math.max(0,start-2),start)==='**'&&text.slice(end,end+2)==='**')return {text:text.slice(0,start-2)+selected+text.slice(end+2),start:start-2,end:end-2};
 return {text:text.slice(0,start)+'**'+selected+'**'+text.slice(end),start:start+2,end:end+2};
}
export function splitParagraph(text,offset,inserted){
 const before=text.slice(0,offset).trimEnd(),after=text.slice(offset).trimStart();
 return [...(before?[{type:'paragraph',text:before}]:[]),inserted,...(after?[{type:'paragraph',text:after}]:[])];
}
