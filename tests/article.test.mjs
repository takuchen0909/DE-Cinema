import test from 'node:test';
import assert from 'node:assert/strict';
import {validArticle,articleReady,uploadPaths} from '../local-admin/media.mjs';
const article={kind:'interview',author:'作者',intro:'导语',credits:'摄影',tags:'Cinema, 采访',blocks:[{type:'paragraph',text:'**电影** and [source](https://example.com)'},{type:'heading',text:'Conversation'},{type:'qa',question:'Why?',answer:'Because…',speaker:'Director'},{type:'quote',text:'Cinema connects us.',credit:'Director'},{type:'image',src:'/uploads/inline.jpg',alt:'Director on set',caption:'Production still',wide:true},{type:'video',src:'https://youtu.be/abcdefghijk',caption:'Trailer'},{type:'divider'}]};
test('validates editorial blocks, incomplete drafts and publishing readiness',()=>{
 assert.ok(validArticle({...article,kind:'article'}));assert.ok(validArticle({...article,kind:undefined}));assert.ok(validArticle(undefined));assert.ok(validArticle(article));assert.ok(articleReady(article));
 const draft={...article,blocks:[{type:'image',src:'',alt:'',caption:'',wide:false}]};assert.ok(validArticle(draft));assert.equal(articleReady(draft),false);
 for(const block of [{type:'qa',question:'Question',answer:' ',speaker:''},{type:'paragraph',text:' '}])assert.equal(articleReady({...article,blocks:[block]}),false);
});
test('rejects unsafe media, malformed blocks and excessive article content',()=>{
 for(const block of [null,{type:'html',text:'<script />'},{type:'image',src:'/uploads/../private.jpg',alt:'',caption:'',wide:true},{type:'video',src:'javascript:alert(1)',caption:''},{type:'video',src:'https://youtube.com.evil.test/watch?v=abcdefghijk',caption:''},{type:'video',src:'https://example.com/embed/abcdefghijk',caption:''},{type:'paragraph',text:4}])assert.equal(validArticle({...article,blocks:[block]}),false);
 assert.equal(validArticle({...article,blocks:Array(101).fill({type:'divider'})}),false);
 assert.equal(validArticle({...article,blocks:Array(10).fill({type:'paragraph',text:'x'.repeat(25000)})}),false);
});
test('collects inline attachments for publication, deduplicating with cover and gallery',()=>{
 assert.deepEqual(uploadPaths([{image:'/uploads/inline.jpg',media:[],article:{...article,blocks:[...article.blocks,{type:'video',src:'/uploads/trailer.mp4',caption:''}]}}]),['/uploads/inline.jpg','/uploads/trailer.mp4']);
});
