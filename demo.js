(() => {
  const lighthouses = [
    { names: { en: "Quiet Bay Light", zh: "静湾灯塔" }, place: { en: "An imaginary coast", zh: "虚构海岸" } },
    { names: { en: "Little North Light", zh: "小北灯塔" }, place: { en: "An imaginary island", zh: "虚构小岛" } },
    { names: { en: "Evening Point Light", zh: "暮光角灯塔" }, place: { en: "An imaginary shore", zh: "虚构海滨" } },
    { names: { en: "Cloud Harbour Light", zh: "云港灯塔" }, place: { en: "An imaginary harbour", zh: "虚构港湾" } },
    { names: { en: "Stillwater Light", zh: "静水灯塔" }, place: { en: "An imaginary inlet", zh: "虚构海湾" } }
  ];

  const copy = {
    en: {
      intro: "Leave a thought, or simply take a breath. Discover a lighthouse and save a postcard.",
      note: "This demo uses fictional lighthouses and original placeholder artwork. Your thought stays in this browser.",
      label: "Your thought (optional)", placeholder: "A few words, or none at all",
      find: "Find a lighthouse", again: "Find another", save: "Save postcard",
      empty: "A little light for this moment.", language: "中文"
    },
    zh: {
      intro: "写下一句话，或者什么都不写。遇见一座灯塔，保存一张明信片。",
      note: "本示例使用虚构灯塔和原创占位插画。你写下的话只留在当前浏览器里。",
      label: "想说的话（可不填）", placeholder: "写几个字，或者什么都不写",
      find: "寻找一座灯塔", again: "再找一座", save: "保存明信片",
      empty: "愿此刻有一盏小小的灯。", language: "English"
    }
  };

  let locale = "en";
  let selected = null;
  let previousIndex = -1;
  const $ = (selector) => document.querySelector(selector);

  function chooseLighthouse() {
    if (lighthouses.length < 2) return lighthouses[0];
    let index = Math.floor(Math.random() * lighthouses.length);
    while (index === previousIndex) index = Math.floor(Math.random() * lighthouses.length);
    previousIndex = index;
    return lighthouses[index];
  }

  function render() {
    const text = copy[locale];
    document.documentElement.lang = locale === "en" ? "en" : "zh-CN";
    $("#intro").textContent = text.intro;
    $("#note").textContent = text.note;
    $("#thought-label").textContent = text.label;
    $("#thought").placeholder = text.placeholder;
    $("#discover").textContent = selected ? text.again : text.find;
    $("#language").textContent = text.language;
    $("#save").textContent = text.save;

    if (selected) {
      $("#name").textContent = LighthouseNames.resolve(selected.names, locale);
      $("#location").textContent = selected.place[locale];
      $("#message").textContent = $("#thought").value.trim() || text.empty;
    }
  }

  function wrapCanvasText(context, value, maxWidth) {
    const words = value.trim().split(/\s+/);
    const lines = [];
    let line = "";

    for (const word of words) {
      const characters = Array.from(word);
      const pieces = characters.length > 1 && context.measureText(word).width > maxWidth
        ? characters
        : [word];
      for (const piece of pieces) {
        const candidate = line ? `${line}${pieces === characters ? "" : " "}${piece}` : piece;
        if (line && context.measureText(candidate).width > maxWidth) {
          lines.push(line);
          line = piece;
        } else {
          line = candidate;
        }
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  async function savePostcard() {
    if (!selected) return;

    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 1200;
    const context = canvas.getContext("2d");
    if (!context) return;

    context.fillStyle = "#fffdf6";
    context.fillRect(0, 0, canvas.width, canvas.height);
    const sky = context.createLinearGradient(0, 70, 0, 670);
    sky.addColorStop(0, "#cddfdf");
    sky.addColorStop(1, "#f5e5ce");
    context.fillStyle = sky;
    context.fillRect(54, 54, 792, 600);

    const svg = new XMLSerializer().serializeToString($("#lighthouse-art"));
    const svgImage = new Image();
    const svgUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
    try {
      await new Promise((resolve, reject) => {
        svgImage.onload = resolve;
        svgImage.onerror = reject;
        svgImage.src = svgUrl;
      });
      context.drawImage(svgImage, 335, 170, 230, 300);
    } finally {
      URL.revokeObjectURL(svgUrl);
    }

    context.textAlign = "center";
    context.fillStyle = "#315f5b";
    context.font = "bold 50px Georgia, serif";
    context.fillText($("#name").textContent, 450, 755, 780);
    context.fillStyle = "#586b68";
    context.font = "28px system-ui, sans-serif";
    context.fillText($("#location").textContent, 450, 805, 780);

    context.fillStyle = "#385755";
    context.font = "27px Georgia, serif";
    const lines = wrapCanvasText(context, $("#message").textContent, 700).slice(0, 5);
    lines.forEach((line, index) => context.fillText(line, 450, 900 + index * 44));
    context.fillStyle = "#77918b";
    context.font = "18px system-ui, sans-serif";
    context.fillText("A fictional lighthouse · Open demo", 450, 1135);

    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (!blob) return;
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = "somewhere-lighthouse-postcard.png";
    link.click();
    URL.revokeObjectURL(downloadUrl);
  }

  $("#discover").addEventListener("click", () => {
    selected = chooseLighthouse();
    $("#result").hidden = false;
    render();
  });
  $("#language").addEventListener("click", () => {
    locale = locale === "en" ? "zh" : "en";
    render();
  });
  $("#thought").addEventListener("input", render);
  $("#save").addEventListener("click", savePostcard);

  render();
})();
