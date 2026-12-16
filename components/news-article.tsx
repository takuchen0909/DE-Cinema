import {Fragment} from 'react';
import {assetSrc,type Entry} from '../lib/archive';
import {descriptionParts} from '../lib/description';
import {youtubeEmbed} from '../lib/article';
import {EventGallery} from './event-gallery';
function Inline({text}:{text:string}){
  return <>{descriptionParts(text).map((part,i)=>part.href?<a key={i} href={part.href} target="_blank" rel="noopener noreferrer">{part.text}</a>:<Fragment key={i}>{part.text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((text,j)=>text.startsWith('**')?<strong key={j}>{text.slice(2,-2)}</strong>:text.startsWith('*')&&text.endsWith('*')?<em key={j}>{text.slice(1,-1)}</em>:text)}</Fragment>)}</>;
}
function Paragraphs({text}:{text:string}){return <>{text.split(/\n\s*\n/).filter(Boolean).map((p,i)=><p key={i}><Inline text={p}/></p>)}</>;}
export function NewsArticle({entry}:{entry:Entry}){
  const article=entry.article!;
  return <div className="news-story">
    <header className="story-header"><p className="category">{entry.category||'Article'}</p><h1>{entry.title}</h1><div className="story-meta">{article.author&&<span>By {article.author}</span>}{entry.date&&<span>{entry.date}</span>}</div>{article.intro&&<p className="story-intro"><Inline text={article.intro}/></p>}</header>
    {(entry.image||entry.media?.length)?<div className="story-cover"><EventGallery entry={entry}/></div>:null}
    <div className="story-content">{entry.description&&<div className="story-block"><Paragraphs text={entry.description}/></div>}{article.blocks.map((block,i)=>{
      switch(block.type){
        case 'paragraph':return <div key={i} className="story-block"><Paragraphs text={block.text}/></div>;
        case 'heading':return <h2 className="story-block" key={i}><Inline text={block.text}/></h2>;
        case 'quote':return <blockquote className="story-block" key={i}><Paragraphs text={block.text}/>{block.credit&&<cite>{block.credit}</cite>}</blockquote>;
        case 'image':return block.src?<figure className={'story-block'+(block.wide?' story-wide':'')} key={i}><img src={assetSrc(block.src)} alt={block.alt} loading="lazy" decoding="async"/>{block.caption&&<figcaption>{block.caption}</figcaption>}</figure>:null;
        case 'video':{const embed=youtubeEmbed(block.src);return block.src?<figure className="story-block story-wide" key={i}>{embed?<iframe className="story-video" src={embed} title={block.caption||'Film trailer'} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>:<video className="story-video" src={assetSrc(block.src)} controls playsInline preload="metadata"/>}{block.caption&&<figcaption>{block.caption}</figcaption>}</figure>:null;}
        case 'qa':return <section className="story-block story-qa" key={i}><h2><Inline text={block.question}/></h2>{block.speaker&&<p className="story-speaker">{block.speaker}</p>}<Paragraphs text={block.answer}/></section>;
        case 'divider':return <hr className="story-block" key={i}/>;
      }
    })}</div>
    {(article.credits||article.tags)&&<footer className="story-footer">{article.credits&&<Paragraphs text={article.credits}/>}<div className="story-tags">{article.tags.split(/[,，]/).map(tag=>tag.trim()).filter(Boolean).map((tag,i)=><span key={i}>{tag}</span>)}</div></footer>}
  </div>;
}
