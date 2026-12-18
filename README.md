# Somewhere, a Lighthouse

[**Try the open demo →**](https://jazzending.github.io/somewhere-lighthouse-open-demo/) · [完整中文说明](#中文说明) · [Visit the full experience](https://somewhere-lighthouse.web.app/)

Leave a thought, or leave the field blank. Meet a fictional lighthouse and save a postcard. The demo runs in your browser in English and Simplified Chinese, with no account or setup.

### Try it in three steps

1. Open the [demo](https://jazzending.github.io/somewhere-lighthouse-open-demo/). Select **中文** if you prefer Simplified Chinese.
2. Select **Find a lighthouse**. Writing something first is optional.
3. Select **Save postcard** to download a PNG.

| Experience | What you get |
| --- | --- |
| [Open demo](https://jazzending.github.io/somewhere-lighthouse-open-demo/) | A standalone MIT-licensed HTML/CSS/JavaScript demo. Fictional places and original placeholder art. |
| [Full experience](https://somewhere-lighthouse.web.app/) | The separate English-language website with real lighthouses. Its source, dataset and production illustrations are not in this repository. |

**Something unclear on your first visit?** [Report a problem or suggest an improvement](https://github.com/jazzending/somewhere-lighthouse-open-demo/issues/new). A note on switching languages, finding a lighthouse, or saving the postcard on your device is useful. Browser and device type help; please leave out anything you wrote in the demo or other personal information.

## Why I made this

I have always loved lighthouses. They stand quietly and steadily through changing weather, watching over passing ships and helping people who are lost find a way home.

During difficult periods in my life, people reached out, listened, and stayed with me. Their support helped me explore the life I wanted. They became lighthouses for me. This project grew from gratitude for that care and the hope that tired or uncertain people might find a small light of their own.

The lighthouse is not there to give instructions or promise that everything will be fixed. It is a quiet point of company and orientation—a reminder that light can remain visible, even when the way ahead is unclear.

Building the live website was my first end-to-end project made from scratch. It is still evolving. This public demo is a small step toward making part of the idea easier to inspect, run, adapt, and discuss.

## The experience

On the live website, a visitor can write a short thought or skip writing entirely, then meet a randomly selected real lighthouse. The encounter connects the metaphor to an actual place: the site presents available location details and links to public sources for lighthouse information. Visitors can save or share a digital postcard from the encounter.

The live project is currently in English. This open demo adds a small English and Simplified Chinese interface, with fictional lighthouse names and locations and original placeholder artwork.

## Design principles

- **An invitation, never a demand.** Writing is optional. The experience should still make sense if someone does not want to share a thought.
- **Companionship, not advice.** The site offers a brief moment of reflection and quiet company; it does not tell visitors what their experience means or what they should do.
- **Calm and deliberate design.** Visual details should help the experience feel natural, comfortable, and alive without adding noise or asking for attention for its own sake.
- **A real-world anchor.** The live project is built around hundreds of real lighthouses. I gathered and cross-checked public geographic information so an encounter can point to an actual place, not only an abstract symbol.
- **A small keepsake.** The postcard lets someone save or share the lighthouse they encountered, carrying a piece of the moment beyond the page.
- **Clear boundaries.** The project supports reflection and self-expression. It is not mental-health treatment and is not a substitute for professional care.

## What is in this repository

The demo includes:

- An optional short thought and a random lighthouse encounter.
- English and Simplified Chinese interface text.
- A simple lighthouse illustration drawn in SVG.
- Local postcard generation in the browser.
- No build step, framework, analytics, or external runtime dependency.

The demo's lighthouse records are fictional. Text entered into the demo stays in the current browser session: this code makes no network calls and does not send the text to a server.

The live website has its own source, research data, and production illustrations. They are not included here. The real-lighthouse research is based on publicly available geographic sources and is cross-checked. Its records and production artwork are kept separate from this demo; their source, reuse, and credit requirements need to be reviewed individually before any wider release.

## Project status

The live experience is online, and the project continues to evolve. The standalone open demo is also hosted on GitHub Pages for a one-click preview. Friends who have tried the live experience told me they found it interesting. I have not yet verified wider visitor or usage numbers, so I do not make quantitative adoption claims. This repository is a newly published demo, not a mature open-source release of the complete website.

## Run it locally

Open `index.html` in a browser. If your browser blocks local scripts, start a local server from this folder:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Contributing

Thoughtful, focused improvements are welcome. Useful areas include keyboard and screen-reader review, mobile layout, translations, and postcard export. Please open an issue before a larger change so the scope can be discussed.

Please keep example records clearly fictional unless a real data source and its reuse terms are documented. Do not add trackers, external requests, production illustrations, or private project data.

## License and project materials

The software code in this repository is released under the MIT License; see [LICENSE](LICENSE). That license does not cover the separately hosted live website's production source, real-lighthouse dataset, production illustrations, or project name and branding. Any third-party data or material added in the future must include its source and applicable license or attribution.

---

## 中文说明

[**打开开源示例 →**](https://jazzending.github.io/somewhere-lighthouse-open-demo/) · [完整体验（英文）](https://somewhere-lighthouse.web.app/)

这个仓库是一份可独立运行的双语示例，不是正式网站源码。打开后点 **中文**，可以不填任何文字，直接点 **寻找一座灯塔**，再点 **保存明信片** 下载 PNG。示例用的是虚构灯塔和原创占位插画。

如果切换语言、寻找灯塔或保存明信片时卡住了，欢迎[在 GitHub 留一条反馈](https://github.com/jazzending/somewhere-lighthouse-open-demo/issues/new)。告诉我你用的设备和浏览器就好，不需要分享你写下的话或任何私人资料。

### 项目起点

我一直喜欢灯塔。无论天气如何，它们都会安静、稳定地伫立着，守望来往的船只，也为迷路的人指引回家的方向。

在人生艰难的时期，有人主动联系我、倾听我，并陪在我身边。他们的支持帮助我继续探索自己想要的生活。他们成了我生命里的灯塔。这个项目源于我对这份支持的感激，也源于一个愿望：希望疲惫或迷茫的人也能找到属于自己的一点光。

灯塔不会替人指路，也不会承诺一切都会好起来。它只是安静地陪伴、提供一个方向感，提醒我们即使前路不清晰，光也仍然可以在那里。

### 体验与设计原则

- **邀请，而不是要求。** 写下想法完全自愿；不想写的人也能完整体验这个项目。
- **陪伴，而不是给建议。** 项目提供片刻的反思和安静陪伴，不替访客解释感受，也不告诉他们应该怎么做。
- **平静、克制、有意图。** 视觉和互动应该自然、舒服、有生命力，但不制造多余干扰，也不为了吸引注意力而堆叠效果。
- **让隐喻连接真实世界。** 正式网站围绕数百座真实灯塔展开。我整理并核对公开地理信息，让每次相遇都能指向一个真实地点。
- **留下一张小小的纪念。** 明信片可以保存或分享，让这次相遇不只停留在网页里。
- **说明项目边界。** 这是一个用于反思和自我表达的创意项目，不提供心理治疗，也不能替代专业帮助。

### 公开示例仓库的范围

这个仓库包含一个新公开的独立示例：可选的短句、随机遇见灯塔、英中双语界面、SVG 占位插画和本地明信片生成。示例灯塔均为虚构数据；输入内容只留在当前浏览器会话里，示例代码没有网络请求，也不会把文字发送到服务器。

正式网站的完整源码、真实灯塔资料和正式插画没有放在这个仓库中。真实灯塔资料来自公开地理信息并经过核对；在公开使用前，相关来源、再使用和署名要求需要逐项确认。

正式网站目前为英文。这个开源示例加入了简体中文界面，方便阅读和改编。朋友试用正式网站后告诉我他们觉得很有趣；我还没有核实更广泛的访问量或使用数据，因此不写未经核实的数字。运行方法、贡献方式和许可范围请见上文。
