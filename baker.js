"use strict";

/* PDF Baker — images to PDF, entirely in the browser.
   No uploads, no external libraries: JPEG pages are embedded
   directly into a hand-built PDF (DCTDecode). */

const I18N = {
  ko: {
    eyebrow: "업로드 없음 · 횟수 제한 없음 · 로그인 없음",
    headline: "사진을 PDF로,\n그 자리에서.",
    sub: "파일은 서버에 올라가지 않아요. 전부 이 브라우저 안에서 처리됩니다.",
    dropTitle: "사진 고르기",
    dropSub: "눌러서 선택하거나, 여기로 끌어다 놓으세요 · JPG·PNG·WEBP·HEIC",
    clear: "전부 지우기", pageSize: "용지", a4: "A4", letter: "레터",
    imageSize: "이미지 크기 그대로", margin: "여백", marginNormal: "보통",
    marginNone: "없음", marginWide: "넓게", quality: "화질",
    qualityGood: "좋게 (권장)", qualityHigh: "최고", qualitySmall: "작게",
    convert: "PDF 만들기", download: "PDF 저장", share: "공유하기",
    point1Title: "서버 업로드 없음", point1: "신분증·계약서 사진도 안심하고 변환하세요.",
    point2Title: "아이폰 사진 그대로", point2: "HEIC와 스크린샷(PNG)도 바로 PDF가 됩니다.",
    point3Title: "순서 바꾸기", point3: "위·아래 버튼으로 페이지 순서를 정하세요.",
    about: "소개", guide: "사용법", privacy: "개인정보",
    count: n => `사진 ${n}장`, converting: (i, n) => `변환 중… ${i}/${n}`,
    done: (n, kb) => `완성했어요. ${n}페이지 · ${kb}. 아래에서 저장하세요.`,
    notImage: "이미지 파일이 아니에요. 사진 파일을 골라 주세요.",
    decodeFail: name => `「${name}」을(를) 열 수 없었어요. HEIC는 아이폰·맥 사파리에서 열립니다.`,
    up: "위로", down: "아래로", remove: "빼기",
    title: "PDF Baker — 이미지 PDF 변환 | 무료·업로드 없음"
  },
  ja: {
    eyebrow: "アップロードなし · 回数制限なし · ログインなし",
    headline: "写真をPDFに、\nその場で。",
    sub: "ファイルはサーバーに上がりません。すべてこのブラウザの中で処理されます。",
    dropTitle: "写真を選ぶ",
    dropSub: "タップして選択、またはここにドラッグ · JPG·PNG·WEBP·HEIC",
    clear: "すべて消す", pageSize: "用紙", a4: "A4", letter: "レター",
    imageSize: "画像サイズのまま", margin: "余白", marginNormal: "普通",
    marginNone: "なし", marginWide: "広め", quality: "画質",
    qualityGood: "良い（推奨）", qualityHigh: "最高", qualitySmall: "小さく",
    convert: "PDFを作る", download: "PDFを保存", share: "共有する",
    point1Title: "サーバーへ送らない", point1: "身分証や契約書の写真も安心して変換できます。",
    point2Title: "iPhone写真そのまま", point2: "HEICもスクリーンショット（PNG）もそのままPDFに。",
    point3Title: "順番を変える", point3: "上下ボタンでページ順を決められます。",
    about: "概要", guide: "使い方", privacy: "プライバシー",
    count: n => `写真 ${n}枚`, converting: (i, n) => `変換中… ${i}/${n}`,
    done: (n, kb) => `できました。${n}ページ · ${kb}。下から保存してください。`,
    notImage: "画像ファイルではありません。写真を選んでください。",
    decodeFail: name => `「${name}」を開けませんでした。HEICはiPhone・MacのSafariで開けます。`,
    up: "上へ", down: "下へ", remove: "外す",
    title: "PDF Baker — 画像をPDFに変換 | 無料・アップロードなし"
  },
  en: {
    eyebrow: "No uploads · No limits · No sign-in",
    headline: "Photos to PDF,\nright here.",
    sub: "Files never leave your device. Everything happens in this browser.",
    dropTitle: "Choose photos",
    dropSub: "Tap to select, or drag them here · JPG · PNG · WEBP · HEIC",
    clear: "Clear all", pageSize: "Page", a4: "A4", letter: "Letter",
    imageSize: "Same as image", margin: "Margin", marginNormal: "Normal",
    marginNone: "None", marginWide: "Wide", quality: "Quality",
    qualityGood: "Good (recommended)", qualityHigh: "Highest", qualitySmall: "Smaller",
    convert: "Make PDF", download: "Save PDF", share: "Share",
    point1Title: "Nothing is uploaded", point1: "Safe for ID cards and contracts.",
    point2Title: "iPhone photos as-is", point2: "HEIC and screenshots (PNG) just work.",
    point3Title: "Reorder pages", point3: "Use the up and down buttons to set the order.",
    about: "About", guide: "Guide", privacy: "Privacy",
    count: n => `${n} photo${n === 1 ? "" : "s"}`, converting: (i, n) => `Converting… ${i}/${n}`,
    done: (n, kb) => `Done. ${n} page${n === 1 ? "" : "s"} · ${kb}. Save it below.`,
    notImage: "That is not an image file. Please choose photos.",
    decodeFail: name => `Could not open “${name}”. HEIC opens in Safari on iPhone and Mac.`,
    up: "Move up", down: "Move down", remove: "Remove",
    title: "PDF Baker — Images to PDF | Free, no uploads"
  },
  zh: {
    eyebrow: "不上传 · 不限次数 · 无需登录",
    headline: "照片转 PDF，\n就在这里。",
    sub: "文件不会离开您的设备，全部在本浏览器内处理。",
    dropTitle: "选择照片",
    dropSub: "点按选择，或拖到这里 · JPG·PNG·WEBP·HEIC",
    clear: "全部清除", pageSize: "纸张", a4: "A4", letter: "Letter",
    imageSize: "与图片相同", margin: "边距", marginNormal: "普通",
    marginNone: "无", marginWide: "宽", quality: "画质",
    qualityGood: "好（推荐）", qualityHigh: "最高", qualitySmall: "更小",
    convert: "生成 PDF", download: "保存 PDF", share: "分享",
    point1Title: "不上传服务器", point1: "证件、合同照片也能放心转换。",
    point2Title: "iPhone 照片直接用", point2: "HEIC 和截图（PNG）都能直接转。",
    point3Title: "调整顺序", point3: "用上下按钮决定页面顺序。",
    about: "关于", guide: "使用方法", privacy: "隐私",
    count: n => `${n} 张照片`, converting: (i, n) => `转换中… ${i}/${n}`,
    done: (n, kb) => `完成。${n} 页 · ${kb}。请在下方保存。`,
    notImage: "这不是图片文件，请选择照片。",
    decodeFail: name => `无法打开「${name}」。HEIC 可在 iPhone 和 Mac 的 Safari 中打开。`,
    up: "上移", down: "下移", remove: "移除",
    title: "PDF Baker — 图片转 PDF | 免费·不上传"
  }
};

/* ---- Pure PDF builder (testable outside the browser) ---- */
/* pages: [{ jpeg:Uint8Array, imgW, imgH, pageW, pageH, x, y, w, h }] in points */
function buildPdf(pages) {
  const enc = new TextEncoder();
  const chunks = [];
  const offsets = [0];
  let length = 0;
  const push = data => {
    const bytes = typeof data === "string" ? enc.encode(data) : data;
    chunks.push(bytes);
    length += bytes.length;
  };
  const obj = (num, body) => {
    offsets[num] = length;
    push(`${num} 0 obj\n`);
    if (typeof body === "function") body(); else push(body);
    push("\nendobj\n");
  };

  push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  const pageNums = pages.map((_, i) => 3 + i * 3);
  obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
  obj(2, `<< /Type /Pages /Kids [${pageNums.map(n => `${n} 0 R`).join(" ")}] /Count ${pages.length} >>`);

  pages.forEach((p, i) => {
    const pageNum = 3 + i * 3, imgNum = pageNum + 1, contentNum = pageNum + 2;
    const f = n => Math.round(n * 100) / 100;
    obj(pageNum,
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${f(p.pageW)} ${f(p.pageH)}] ` +
      `/Resources << /XObject << /Im${i} ${imgNum} 0 R >> >> /Contents ${contentNum} 0 R >>`);
    obj(imgNum, () => {
      push(`<< /Type /XObject /Subtype /Image /Width ${p.imgW} /Height ${p.imgH} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>\nstream\n`);
      push(p.jpeg);
      push("\nendstream");
    });
    const content = `q ${f(p.w)} 0 0 ${f(p.h)} ${f(p.x)} ${f(p.y)} cm /Im${i} Do Q`;
    obj(contentNum, `<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
  });

  const total = 3 + pages.length * 3;
  const xrefAt = length;
  let xref = `xref\n0 ${total}\n0000000000 65535 f \n`;
  for (let n = 1; n < total; n++) {
    xref += `${String(offsets[n]).padStart(10, "0")} 00000 n \n`;
  }
  push(xref);
  push(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xrefAt}\n%%EOF\n`);

  const out = new Uint8Array(length);
  let pos = 0;
  for (const c of chunks) { out.set(c, pos); pos += c.length; }
  return out;
}

function layoutPage(imgW, imgH, pageSize, marginMm) {
  const mm = 72 / 25.4;
  if (pageSize === "image") {
    const scale = Math.min(1, 1200 / Math.max(imgW, imgH));
    const w = imgW * scale, h = imgH * scale;
    return { pageW: w, pageH: h, x: 0, y: 0, w, h };
  }
  const [pw, ph] = pageSize === "letter" ? [612, 792] : [595.28, 841.89];
  const portrait = imgH >= imgW;
  const pageW = portrait ? pw : ph, pageH = portrait ? ph : pw;
  const m = marginMm * mm;
  const scale = Math.min((pageW - 2 * m) / imgW, (pageH - 2 * m) / imgH);
  const w = imgW * scale, h = imgH * scale;
  return { pageW, pageH, x: (pageW - w) / 2, y: (pageH - h) / 2, w, h };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { buildPdf, layoutPage };
}

/* ---- Browser app ---- */
if (typeof document !== "undefined") {
  const $ = id => document.getElementById(id);
  const input = $("file-input"), drop = $("drop-zone"), list = $("file-list");
  const fileArea = $("file-area"), status = $("status"), convertBtn = $("convert-btn");
  const resultActions = $("result-actions"), downloadLink = $("download-link"), shareBtn = $("share-btn");
  let lang = "ko", items = [], resultBlob = null, resultName = "pdf-baker.pdf", resultUrl = null;
  const t = () => I18N[lang];
  const MAX_SIDE = 2480;

  function setStatus(text, kind) {
    status.textContent = text || "";
    status.className = "status" + (kind ? " " + kind : "");
  }
  function isImage(file) {
    return file.type.startsWith("image/") || /\.(heic|heif)$/i.test(file.name);
  }
  function fmtSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  }

  async function decode(file) {
    if (window.createImageBitmap) {
      try { return await createImageBitmap(file, { imageOrientation: "from-image" }); }
      catch (e) { /* fall through */ }
    }
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      return img;
    } finally {
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }
  }

  async function addFiles(files) {
    const images = [...files].filter(isImage);
    if (!images.length) { setStatus(t().notImage, "error"); return; }
    for (const file of images) {
      try {
        const bitmap = await decode(file);
        const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
        const w = Math.round(bitmap.width * scale), h = Math.round(bitmap.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(bitmap, 0, 0, w, h);
        if (bitmap.close) bitmap.close();
        items.push({ name: file.name, size: file.size, canvas, thumb: canvas.toDataURL("image/jpeg", 0.6) });
      } catch (e) {
        setStatus(t().decodeFail(file.name), "error");
      }
    }
    render();
  }

  function render() {
    fileArea.hidden = items.length === 0;
    $("file-count").textContent = t().count(items.length);
    list.innerHTML = "";
    items.forEach((item, i) => {
      const li = document.createElement("li");
      li.className = "file-item";
      const img = document.createElement("img");
      img.src = item.thumb; img.alt = "";
      const meta = document.createElement("div");
      meta.className = "file-meta";
      const name = document.createElement("strong");
      name.textContent = item.name;
      const small = document.createElement("small");
      small.textContent = `${item.canvas.width}×${item.canvas.height} · ${fmtSize(item.size)}`;
      meta.append(name, small);
      const actions = document.createElement("div");
      actions.className = "file-actions";
      const mk = (label, glyph, fn, disabled, cls) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "icon-btn" + (cls ? " " + cls : "");
        b.textContent = glyph; b.title = label; b.setAttribute("aria-label", label);
        b.disabled = !!disabled;
        b.addEventListener("click", fn);
        return b;
      };
      actions.append(
        mk(t().up, "↑", () => { [items[i - 1], items[i]] = [items[i], items[i - 1]]; render(); }, i === 0),
        mk(t().down, "↓", () => { [items[i + 1], items[i]] = [items[i], items[i + 1]]; render(); }, i === items.length - 1),
        mk(t().remove, "×", () => { items.splice(i, 1); render(); }, false, "remove")
      );
      li.append(img, meta, actions);
      list.appendChild(li);
    });
    if (items.length) setStatus("");
    resultActions.hidden = true;
    resultBlob = null;
  }

  function canvasJpeg(canvas, quality) {
    return new Promise((resolve, reject) =>
      canvas.toBlob(b => b ? b.arrayBuffer().then(ab => resolve(new Uint8Array(ab)), reject) : reject(new Error("encode")),
        "image/jpeg", quality));
  }

  async function convert() {
    if (!items.length) return;
    convertBtn.disabled = true;
    try {
      const quality = parseFloat($("quality").value);
      const pageSize = $("page-size").value;
      const margin = parseFloat($("margin").value);
      const pages = [];
      for (let i = 0; i < items.length; i++) {
        setStatus(t().converting(i + 1, items.length));
        const { canvas } = items[i];
        const jpeg = await canvasJpeg(canvas, quality);
        pages.push({ jpeg, imgW: canvas.width, imgH: canvas.height,
          ...layoutPage(canvas.width, canvas.height, pageSize, margin) });
      }
      const pdf = buildPdf(pages);
      resultBlob = new Blob([pdf], { type: "application/pdf" });
      const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
      resultName = `pdf-baker-${stamp}.pdf`;
      if (resultUrl) URL.revokeObjectURL(resultUrl);
      resultUrl = URL.createObjectURL(resultBlob);
      downloadLink.href = resultUrl;
      downloadLink.download = resultName;
      shareBtn.hidden = !(navigator.share && navigator.canShare &&
        navigator.canShare({ files: [new File([resultBlob], resultName, { type: "application/pdf" })] }));
      resultActions.hidden = false;
      setStatus(t().done(pages.length, fmtSize(resultBlob.size)), "success");
      resultActions.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } catch (e) {
      setStatus(String(e && e.message || e), "error");
    } finally {
      convertBtn.disabled = false;
    }
  }

  input.addEventListener("change", () => { addFiles(input.files); input.value = ""; });
  ["dragover", "dragenter"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add("dragover"); }));
  ["dragleave", "drop"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove("dragover"); }));
  drop.addEventListener("drop", e => addFiles(e.dataTransfer.files));
  $("clear-btn").addEventListener("click", () => { items = []; render(); setStatus(""); });
  convertBtn.addEventListener("click", convert);
  shareBtn.addEventListener("click", async () => {
    if (!resultBlob) return;
    try {
      await navigator.share({ files: [new File([resultBlob], resultName, { type: "application/pdf" })], title: resultName });
    } catch (e) { /* user cancelled */ }
  });

  function setLanguage(next) {
    if (!I18N[next]) return;
    lang = next;
    document.documentElement.lang = next === "zh" ? "zh-Hans" : next;
    document.title = t().title;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const v = t()[el.dataset.i18n];
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll(".lang button").forEach(b =>
      b.classList.toggle("active", b.dataset.lang === next));
    render();
    try { localStorage.setItem("pdf-baker-lang", next); } catch (e) { /* ignore */ }
  }
  document.querySelectorAll(".lang button").forEach(b =>
    b.addEventListener("click", () => setLanguage(b.dataset.lang)));
  $("year").textContent = new Date().getFullYear();

  let saved = null;
  try { saved = localStorage.getItem("pdf-baker-lang"); } catch (e) { /* ignore */ }
  const browser = (navigator.language || "ko").split("-")[0];
  setLanguage(saved || (I18N[browser] ? browser : "ko"));
}
