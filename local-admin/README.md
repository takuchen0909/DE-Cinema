# Local archive editor

Run `npm run dev` from the repository root and open the local website with `#admin`. The editor UI is served by Vite, with API requests proxied to the local CMS on port 5180.

Alternatively, run `npm run admin` to build the website and launch the standalone editor at `http://127.0.0.1:5180/#admin`.

Credentials and drafts are stored in `local-admin/.private/`. The new repository has its own local state. GitHub authorization uses `.local-tools/gh`, `GH_PATH`, or a token connected in the editor.

The editor UI is included in the GitHub Pages build. GitHub Pages does not execute its backend; the hosted editor directs you to localhost for saving and publishing. Never share or commit `.private/`.

## News articles

In NEWS, select an entry and choose **Add article / 添加文章** to enable the editorial layout. All writing uses the same article format; existing descriptions are converted into editable paragraphs. Add author, introduction, credits and comma-separated tags. Add and reorder paragraph, heading, quotation, image, video, Q&A and divider blocks. Older entries without an article keep their original layout.

Select text and click **B 加粗 / 取消加粗** to toggle bold. Use **+ Text** or **+ Image & caption** between any two blocks, or place the cursor inside a paragraph and click **Insert image here** to split the text around an image. Text supports `**bold**`, `*italic*` and `[label](https://example.com)`. Import UTF-8 `.txt` or `.md` (up to 100 KB) to append paragraphs, Markdown headings and quotations. This is a limited text importer, not a Word/PDF or full Markdown converter. Images (10 MB) and videos (25 MB, MP4/WebM) upload within their blocks; videos also accept YouTube watch/share URLs. Images have alternative text, captions and a wide-layout option.

**Save & preview article** saves the draft and opens its article page. **Publish changes** uses the existing publication flow, including all inline uploads. Complete or remove empty blocks before publishing. Up to 100 blocks and 200,000 serialized characters per article.
