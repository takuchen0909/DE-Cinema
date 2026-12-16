export type ArticleBlock =
  | {type:'paragraph'|'heading';text:string}
  | {type:'quote';text:string;credit:string}
  | {type:'image';src:string;alt:string;caption:string;wide:boolean}
  | {type:'video';src:string;caption:string}
  | {type:'qa';question:string;answer:string;speaker:string}
  | {type:'divider'};
export type NewsArticle = {kind?:'article'|'review'|'interview'|'report';author:string;intro:string;credits:string;tags:string;blocks:ArticleBlock[]};
export function youtubeEmbed(src:string){
  try{const u=new URL(src);if(u.protocol!=='https:')return null;const id=u.hostname==='youtu.be'?u.pathname.slice(1):['www.youtube.com','youtube.com'].includes(u.hostname)?u.pathname==='/watch'?u.searchParams.get('v'):u.pathname.startsWith('/embed/')?u.pathname.slice(7):null:null;return id&&/^[\w-]{11}$/.test(id)?`https://www.youtube-nocookie.com/embed/${id}`:null;}catch{return null;}
}
