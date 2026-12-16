import test from 'node:test';
import assert from 'node:assert/strict';
import {toggleBold,splitParagraph} from '../local-admin/article-editing.js';
test('toggles bold on selected text without changing surrounding paragraphs',()=>{
 const original='第一段\n\n这是一段文字。';const start=original.indexOf('一段文字'),end=start+4;
 const bold=toggleBold(original,start,end);assert.equal(bold.text,'第一段\n\n这是**一段文字**。');
 const plain=toggleBold(bold.text,bold.start,bold.end);assert.deepEqual(plain,{text:original,start,end});
 assert.deepEqual(toggleBold('前 **加粗** 后',2,8),{text:'前 加粗 后',start:2,end:4});
 assert.equal(toggleBold('Text',2,2),null);
});
test('inserts image between text without losing either side, including paragraph boundaries',()=>{
 const image={type:'image',src:'',alt:'',caption:'',wide:true};
 assert.deepEqual(splitParagraph('第一段\n\n第二段',5,image),[{type:'paragraph',text:'第一段'},image,{type:'paragraph',text:'第二段'}]);
 assert.deepEqual(splitParagraph('Text',0,image),[image,{type:'paragraph',text:'Text'}]);
 assert.deepEqual(splitParagraph('Text',4,image),[{type:'paragraph',text:'Text'},image]);
});
