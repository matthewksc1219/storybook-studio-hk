"use strict";
/* 影片故事書工坊 StoryBook Studio HK v1.0.0 — MIT, no ads, data stays on device */
const APP_VERSION = "1.0.0";

const I18N = {
"zh-Hant": {
appName:"影片故事書工坊",language:"語言",simpleMode:"一般模式",advMode:"進階模式",
navInput:"入文",navSettings:"設定",navPages:"分頁",navPreview:"預覽",navExport:"匯出",
inputTitle:"入劇本 / 小說 / 故事",inputLead:"貼上文字，或者載入檔案，程式會自動分頁做影片故事書。資料只留喺你部裝置，免註冊、冇廣告。",
loadSample:"一鍵試範例故事",loadFile:"載入檔案 (.txt / .docx)",pdfNote:"PDF 匯入排期中：請先喺 PDF 複製文字貼上，或者另存為 .txt / .docx 再載入。",
storyText:"故事文字",storyPh:"喺度貼上劇本、小說或者故事……用空行分段，用【場景：海邊】標記新場景，對白照寫就得。",
paginate:"自動分頁 →",episodesTitle:"長篇分集建議",pagesPerEp:"每集頁數上限",
copyrightNote:"版權提示：公開發布前只用原創、已授權或者公版作品；唔好用未核實授權嘅圖片同音樂。背景音樂只用你自己上載嘅檔案。",
settingsTitle:"設定",bookTitle:"標題",author:"作者",audience:"受眾",audKids:"小朋友",audFamily:"家庭",audTeens:"青少年",audAdults:"成年人",audElders:"長者",
ratio:"比例",charsPerPage:"每頁字數（約）",voiceLang:"旁白語言",cantonese:"廣東話",mandarin:"普通話",english:"英文",voiceRate:"語速",
motion:"推鏡效果",motionAuto:"自動輪換（推近/拉遠/左右移）",motionZoomIn:"推近",motionZoomOut:"拉遠",motionPan:"左右移動",motionOff:"關閉",
transition:"轉場",transFade:"淡入淡出",transFlip:"翻頁",transNone:"無",
applyFilter:"上載圖套用畫風本機濾鏡（可關）",parallax:"輕微視差／光影移動（可選）",
styleTitle:"畫風（全書統一）",styleNote:"無 AI Key 時，畫風會套用到版面配色、邊框、字體、程式繪製背景同本機濾鏡；真 AI 生成插圖要自備 Key（BYOK，第一版預留未接通）。每頁可以個別換畫風，但全書統一會一致啲。",
a11yTitle:"易用設定",bigText:"大字體",highContrast:"高對比",reduceMotion:"減少動畫（完全關閉推鏡同轉場動畫）",
charactersTitle:"角色設定表（保持一致）",charactersNote:"寫低每個角色嘅名、外貌、服裝，程式會生成一致性提示，俾你複製去 AI 繪圖工具用。",
addCharacter:"＋ 加角色",consistencyPrompt:"一致性提示（自動生成）",copy:"複製",
byokTitle:"AI 插圖 Key（BYOK，預留）",byokNote:"第一版預留介面，未接通真 AI 生成，唔會扮生成。建議先用免費唔綁卡嘅服務；Key 只存你部裝置，絕不上傳，匯出專案會剔除。無 Key 本機功能照用。",
saveKeys:"儲存 Key（只存裝置）",
pagesTitle:"逐頁編輯",pagesLead:"改文字、換圖、錄音、調次序。每頁冇圖會用程式繪製背景後備。",addPage:"＋ 加一頁",
previewTitle:"預覽播放",prev:"◀ 上一頁",play:"▶ 播放",stop:"■ 停止",next:"下一頁 ▶",ttsOn:"朗讀旁白（裝置語音）",
ttsNote:"廣東話聲線受裝置限制：程式會盡量揀 zh-HK 聲線，但唔保證真廣東話，請試聽確認。匯出影片嘅旁白聲嚟自你錄音／上載音檔，裝置朗讀聲錄唔入影片。",
bgmTitle:"背景音樂（只用你上載）",uploadBgm:"上載背景音樂",bgmNote:"旁白播放時音樂會自動細聲（ducking）。",
exportTitle:"匯出",exportVoiceNote:"匯出影片旁白聲嚟自逐頁錄音／上載音檔；未錄音嘅頁會靜音（可加背景音樂）。裝置朗讀聲無法錄入影片，程式唔會扮有聲。",
exportVideo:"匯出影片",exportPrint:"列印／PDF 故事書",exportCover:"封面圖 PNG",exportSrt:"字幕 .srt",exportScript:"旁白稿 .txt",exportJson:"專案 JSON",importJson:"匯入專案 JSON",
jsonMedia:"專案 JSON 包含圖片／錄音（檔案會大好多；Key 永遠剔除）",
draftTitle:"草稿（只存裝置）",saveDraft:"儲存草稿",clearDraft:"清除草稿",draftNote:"圖片同錄音太大時草稿可能存唔入，會出提示；建議同時匯出專案 JSON 備份。",
installNote:"可加到主畫面：iPhone Safari 撳分享 → 加入主畫面；Android Chrome 撳選單 → 安裝應用程式。首次開啟需要網絡，之後基本版面可離線。",
chars:"字",estPages:"預計頁數",estMins:"預計片長（分鐘）",page:"第 {n} 頁",cover:"封面",theEnd:"完",scene:"場景",
noPages:"未有頁面：先入文再自動分頁，或者加一頁。",paginated:"分頁完成：共 {n} 頁（連封面同結尾）",
sampleLoaded:"範例故事已載入，撳「自動分頁」試下。",fileLoaded:"檔案已載入。",fileError:"檔案讀唔到，請改用貼上文字。",docxError:"呢個 .docx 解析唔到，請另存 .txt 或者貼上文字。",
styleCommon:"常用",stylePrompt:"BYOK 生成提示詞範本（複製去 AI 繪圖）",copyPrompt:"複製提示詞",
transitionSuggest:"建議轉場",filterSuggest:"本機濾鏡",fontFeel:"字體感覺",borderFeel:"邊框",
pageStyle:"本頁畫風（預設跟全書）",followBook:"跟全書",uploadImage:"上載圖片",removeImage:"移除圖片",
record:"● 錄音",stopRecord:"■ 停錄音",uploadAudio:"上載音檔",playAudio:"▶ 聽錄音",noAudio:"未有錄音（匯出會靜音）",hasAudio:"已有錄音",
moveUp:"↑ 上移",moveDown:"↓ 下移",deletePage:"刪除頁",epBreak:"集界（由此頁起新一集）",
episode:"第 {n} 集",epRange:"第 {a}–{b} 頁",epWarn:"頁數超過每集上限，建議分集或者減少每頁字數。",
saved:"草稿已儲存（只存裝置）。",cleared:"草稿已清除。",quota:"草稿太大存唔入（圖片／錄音太多），請匯出專案 JSON 備份。",
exported:"已匯出。",exporting:"匯出影片中，請唔好離開此頁…… {p}%",exportDone:"影片匯出完成（{fmt}）。",
formatNote:"此瀏覽器支援 {fmt} 匯出。",noVoicePages:"有 {n} 頁未錄音，匯出會靜音。",
keysSaved:"Key 已儲存（只存裝置，未接通生成）。",copied:"已複製。",charName:"角色名",charLook:"外貌（髮型/眼睛/年齡）",charOutfit:"服裝/配色",provider:"服務名",apiKey:"API Key",
updateAvailable:"有新版本可用，方便時重新整理就得。",micError:"開唔到咪高峰，請檢查瀏覽器權限，或者上載音檔。",
importOk:"專案已匯入。",importError:"專案檔讀唔到。",defaultTitle:"我嘅故事",byAuthor:"作者：{a}",endText:"— 完 —",
voiceNotFound:"搵唔到合適聲線，會用裝置預設聲，請試聽。",recording:"錄音中……撳停錄音完成。",
styleLayoutNote:"此畫風目前係版面風格＋程式背景＋本機濾鏡；真 AI 插圖要 BYOK（預留未接通）。"
},
"zh-Hans": {
appName:"影片故事书工坊",language:"语言",simpleMode:"一般模式",advMode:"进阶模式",
navInput:"入文",navSettings:"设定",navPages:"分页",navPreview:"预览",navExport:"导出",
inputTitle:"入剧本 / 小说 / 故事",inputLead:"贴上文字，或者载入档案，程式会自动分页做影片故事书。资料只留在你的装置，免注册、没广告。",
loadSample:"一键试范例故事",loadFile:"载入档案 (.txt / .docx)",pdfNote:"PDF 汇入排期中：请先在 PDF 复制文字贴上，或者另存为 .txt / .docx 再载入。",
storyText:"故事文字",storyPh:"在这里贴上剧本、小说或者故事……用空行分段，用【场景：海边】标记新场景，对白照写就行。",
paginate:"自动分页 →",episodesTitle:"长篇分集建议",pagesPerEp:"每集页数上限",
copyrightNote:"版权提示：公开发布前只用原创、已授权或者公版作品；不要用未核实授权的图片和音乐。背景音乐只用你自己上载的档案。",
settingsTitle:"设定",bookTitle:"标题",author:"作者",audience:"受众",audKids:"小朋友",audFamily:"家庭",audTeens:"青少年",audAdults:"成年人",audElders:"长者",
ratio:"比例",charsPerPage:"每页字数（约）",voiceLang:"旁白语言",cantonese:"广东话",mandarin:"普通话",english:"英文",voiceRate:"语速",
motion:"推镜效果",motionAuto:"自动轮换（推近/拉远/左右移）",motionZoomIn:"推近",motionZoomOut:"拉远",motionPan:"左右移动",motionOff:"关闭",
transition:"转场",transFade:"淡入淡出",transFlip:"翻页",transNone:"无",
applyFilter:"上载图套用画风本机滤镜（可关）",parallax:"轻微视差／光影移动（可选）",
styleTitle:"画风（全书统一）",styleNote:"无 AI Key 时，画风会套用到版面配色、边框、字体、程式绘制背景和本机滤镜；真 AI 生成插图要自备 Key（BYOK，第一版预留未接通）。每页可以个别换画风，但全书统一会一致些。",
a11yTitle:"易用设定",bigText:"大字体",highContrast:"高对比",reduceMotion:"减少动画（完全关闭推镜和转场动画）",
charactersTitle:"角色设定表（保持一致）",charactersNote:"写下每个角色的名、外貌、服装，程式会生成一致性提示，给你复制去 AI 绘图工具用。",
addCharacter:"＋ 加角色",consistencyPrompt:"一致性提示（自动生成）",copy:"复制",
byokTitle:"AI 插图 Key（BYOK，预留）",byokNote:"第一版预留介面，未接通真 AI 生成，不会扮生成。建议先用免费不绑卡的服务；Key 只存你的装置，绝不上载，导出专案会剔除。无 Key 本机功能照用。",
saveKeys:"储存 Key（只存装置）",
pagesTitle:"逐页编辑",pagesLead:"改文字、换图、录音、调次序。每页没图会用程式绘制背景后备。",addPage:"＋ 加一页",
previewTitle:"预览播放",prev:"◀ 上一页",play:"▶ 播放",stop:"■ 停止",next:"下一页 ▶",ttsOn:"朗读旁白（装置语音）",
ttsNote:"广东话声线受装置限制：程式会尽量选 zh-HK 声线，但不保证真广东话，请试听确认。导出影片的旁白声来自你录音／上载音档，装置朗读声录不进影片。",
bgmTitle:"背景音乐（只用你上载）",uploadBgm:"上载背景音乐",bgmNote:"旁白播放时音乐会自动小声（ducking）。",
exportTitle:"导出",exportVoiceNote:"导出影片旁白声来自逐页录音／上载音档；未录音的页会静音（可加背景音乐）。装置朗读声无法录入影片，程式不会扮有声。",
exportVideo:"导出影片",exportPrint:"列印／PDF 故事书",exportCover:"封面图 PNG",exportSrt:"字幕 .srt",exportScript:"旁白稿 .txt",exportJson:"专案 JSON",importJson:"汇入专案 JSON",
jsonMedia:"专案 JSON 包含图片／录音（档案会大很多；Key 永远剔除）",
draftTitle:"草稿（只存装置）",saveDraft:"储存草稿",clearDraft:"清除草稿",draftNote:"图片和录音太大时草稿可能存不进，会出提示；建议同时导出专案 JSON 备份。",
installNote:"可加到主画面：iPhone Safari 按分享 → 加入主画面；Android Chrome 按选单 → 安装应用程式。首次开启需要网络，之后基本版面可离线。",
chars:"字",estPages:"预计页数",estMins:"预计片长（分钟）",page:"第 {n} 页",cover:"封面",theEnd:"完",scene:"场景",
noPages:"未有页面：先入文再自动分页，或者加一页。",paginated:"分页完成：共 {n} 页（连封面和结尾）",
sampleLoaded:"范例故事已载入，按「自动分页」试下。",fileLoaded:"档案已载入。",fileError:"档案读不到，请改用贴上文字。",docxError:"这个 .docx 解析不到，请另存 .txt 或者贴上文字。",
styleCommon:"常用",stylePrompt:"BYOK 生成提示词范本（复制去 AI 绘图）",copyPrompt:"复制提示词",
transitionSuggest:"建议转场",filterSuggest:"本机滤镜",fontFeel:"字体感觉",borderFeel:"边框",
pageStyle:"本页画风（预设跟全书）",followBook:"跟全书",uploadImage:"上载图片",removeImage:"移除图片",
record:"● 录音",stopRecord:"■ 停录音",uploadAudio:"上载音档",playAudio:"▶ 听录音",noAudio:"未有录音（导出会静音）",hasAudio:"已有录音",
moveUp:"↑ 上移",moveDown:"↓ 下移",deletePage:"删除页",epBreak:"集界（由此页起新一集）",
episode:"第 {n} 集",epRange:"第 {a}–{b} 页",epWarn:"页数超过每集上限，建议分集或者减少每页字数。",
saved:"草稿已储存（只存装置）。",cleared:"草稿已清除。",quota:"草稿太大存不进（图片／录音太多），请导出专案 JSON 备份。",
exported:"已导出。",exporting:"导出影片中，请不要离开此页…… {p}%",exportDone:"影片导出完成（{fmt}）。",
formatNote:"此浏览器支援 {fmt} 导出。",noVoicePages:"有 {n} 页未录音，导出会静音。",
keysSaved:"Key 已储存（只存装置，未接通生成）。",copied:"已复制。",charName:"角色名",charLook:"外貌（发型/眼睛/年龄）",charOutfit:"服装/配色",provider:"服务名",apiKey:"API Key",
updateAvailable:"有新版本可用，方便时重新整理就行。",micError:"开不到麦克风，请检查浏览器权限，或者上载音档。",
importOk:"专案已汇入。",importError:"专案档读不到。",defaultTitle:"我的故事",byAuthor:"作者：{a}",endText:"— 完 —",
voiceNotFound:"找不到合适声线，会用装置预设声，请试听。",recording:"录音中……按停录音完成。",
styleLayoutNote:"此画风目前是版面风格＋程式背景＋本机滤镜；真 AI 插图要 BYOK（预留未接通）。"
},
"en": {
appName:"StoryBook Studio",language:"Language",simpleMode:"Simple mode",advMode:"Advanced mode",
navInput:"Text",navSettings:"Settings",navPages:"Pages",navPreview:"Preview",navExport:"Export",
inputTitle:"Script / novel / story",inputLead:"Paste text or load a file; the app paginates it into a video storybook. Data stays on your device. No sign-up, no ads.",
loadSample:"Try the sample story",loadFile:"Load file (.txt / .docx)",pdfNote:"PDF import is planned: copy text from the PDF and paste it, or save as .txt / .docx first.",
storyText:"Story text",storyPh:"Paste your script, novel or story here… Blank lines separate paragraphs; mark scenes with [Scene: beach]. Dialogue is fine as-is.",
paginate:"Auto-paginate →",episodesTitle:"Long-form episode plan",pagesPerEp:"Max pages per episode",
copyrightNote:"Copyright: publish only original, licensed or public-domain work. Do not use unverified images or music. Background music: your uploads only.",
settingsTitle:"Settings",bookTitle:"Title",author:"Author",audience:"Audience",audKids:"Children",audFamily:"Family",audTeens:"Teens",audAdults:"Adults",audElders:"Seniors",
ratio:"Aspect ratio",charsPerPage:"Characters per page (approx.)",voiceLang:"Narration language",cantonese:"Cantonese",mandarin:"Mandarin",english:"English",voiceRate:"Speech rate",
motion:"Camera move (Ken Burns)",motionAuto:"Auto rotate (in/out/pan)",motionZoomIn:"Zoom in",motionZoomOut:"Zoom out",motionPan:"Pan sideways",motionOff:"Off",
transition:"Transition",transFade:"Fade",transFlip:"Page flip",transNone:"None",
applyFilter:"Apply style filter to uploaded images (can turn off)",parallax:"Gentle parallax / light drift (optional)",
styleTitle:"Art style (whole book)",styleNote:"Without an AI key, the style drives layout colours, borders, type, program-drawn backgrounds and local filters. Real AI illustration needs your own key (BYOK, reserved, not connected in v1). Pages may override, but one style keeps the book consistent.",
a11yTitle:"Accessibility",bigText:"Large text",highContrast:"High contrast",reduceMotion:"Reduce motion (fully disables camera moves and transitions)",
charactersTitle:"Character sheet (consistency)",charactersNote:"Record each character's name, look and outfit; the app builds a consistency prompt to paste into an AI image tool.",
addCharacter:"+ Add character",consistencyPrompt:"Consistency prompt (auto)",copy:"Copy",
byokTitle:"AI illustration keys (BYOK, reserved)",byokNote:"Reserved interface in v1; real AI generation is not connected and is never faked. Prefer free, no-card services. Keys stay on your device, are never uploaded, and are stripped from project exports. Everything local works without a key.",
saveKeys:"Save keys (device only)",
pagesTitle:"Edit pages",pagesLead:"Edit text, swap images, record narration, reorder. Pages without images use a program-drawn background.",addPage:"+ Add page",
previewTitle:"Preview",prev:"◀ Previous",play:"▶ Play",stop:"■ Stop",next:"Next ▶",ttsOn:"Read narration aloud (device voice)",
ttsNote:"Cantonese voices depend on your device: the app picks a zh-HK voice when available but cannot guarantee true Cantonese — please listen and check. Exported narration comes from your recordings/uploads; device read-aloud cannot be recorded into the video.",
bgmTitle:"Background music (your uploads only)",uploadBgm:"Upload background music",bgmNote:"Music ducks automatically under narration.",
exportTitle:"Export",exportVoiceNote:"Exported narration comes from per-page recordings/uploads; unrecorded pages are silent (background music can be added). Device read-aloud cannot be captured into video and is never faked.",
exportVideo:"Export video",exportPrint:"Print / PDF storybook",exportCover:"Cover PNG",exportSrt:"Subtitles .srt",exportScript:"Narration script .txt",exportJson:"Project JSON",importJson:"Import project JSON",
jsonMedia:"Include images/recordings in project JSON (much larger; keys always stripped)",
draftTitle:"Draft (device only)",saveDraft:"Save draft",clearDraft:"Clear draft",draftNote:"Large images/recordings may exceed draft storage; export a project JSON as backup.",
installNote:"Add to home screen: iPhone Safari Share → Add to Home Screen; Android Chrome menu → Install app. First open needs network; the basic layout then works offline.",
chars:"chars",estPages:"Est. pages",estMins:"Est. length (min)",page:"Page {n}",cover:"Cover",theEnd:"The End",scene:"Scene",
noPages:"No pages yet: add text and auto-paginate, or add a page.",paginated:"Done: {n} pages including cover and ending.",
sampleLoaded:"Sample loaded — tap Auto-paginate.",fileLoaded:"File loaded.",fileError:"Could not read that file; please paste the text instead.",docxError:"Could not parse that .docx; save as .txt or paste the text.",
styleCommon:"Common",stylePrompt:"BYOK prompt template (paste into an AI image tool)",copyPrompt:"Copy prompt",
transitionSuggest:"Suggested transition",filterSuggest:"Local filter",fontFeel:"Type feel",borderFeel:"Border",
pageStyle:"Page style (default: whole book)",followBook:"Follow book",uploadImage:"Upload image",removeImage:"Remove image",
record:"● Record",stopRecord:"■ Stop",uploadAudio:"Upload audio",playAudio:"▶ Play recording",noAudio:"No recording (silent on export)",hasAudio:"Recording ready",
moveUp:"↑ Up",moveDown:"↓ Down",deletePage:"Delete page",epBreak:"Episode break (new episode starts here)",
episode:"Episode {n}",epRange:"Pages {a}–{b}",epWarn:"Over the per-episode page limit; split into episodes or reduce characters per page.",
saved:"Draft saved (device only).",cleared:"Draft cleared.",quota:"Draft too large to store (too many images/recordings); export a project JSON instead.",
exported:"Exported.",exporting:"Exporting video, please stay on this page… {p}%",exportDone:"Video exported ({fmt}).",
formatNote:"This browser exports {fmt}.",noVoicePages:"{n} page(s) have no recording and will be silent.",
keysSaved:"Keys saved (device only; generation not connected).",copied:"Copied.",charName:"Name",charLook:"Look (hair/eyes/age)",charOutfit:"Outfit / colours",provider:"Service",apiKey:"API key",
updateAvailable:"A new version is available; refresh when convenient.",micError:"Microphone unavailable; check browser permission or upload audio.",
importOk:"Project imported.",importError:"Could not read that project file.",defaultTitle:"My Story",byAuthor:"By {a}",endText:"— The End —",
voiceNotFound:"No matching voice found; using the device default — please listen.",recording:"Recording… tap Stop to finish.",
styleLayoutNote:"Currently layout style + program background + local filter; real AI illustration needs BYOK (reserved, not connected)."
}};

/* 19 art styles. pattern = program-drawn background family (each distinct),
   filter = local Canvas filter for uploaded images, prompt = BYOK template. */
const STYLES = [
{id:"3d-film",common:true,pattern:"golden3d",filter:"saturate(1.25) contrast(1.08) brightness(1.05)",transition:"fade",
 names:{"zh-Hant":"3D 電影動畫風（靜態版）","zh-Hans":"3D 电影动画风（静态版）",en:"3D Animated-Film Style (still)"},
 palette:{bg:"#3a2413",bg2:"#8a5a24",ink:"#fff6e3",accent:"#f2b64f",panel:"rgba(43,26,12,.78)"},font:"poster",border:"gold",
 prompt:"original 3D animated-film style illustration, expressive character with large lively eyes, detailed hair and skin texture, warm cinematic golden lighting, soft depth of field, detailed fabric clothing, consistent character design, still image, no text"},
{id:"watercolor",common:true,pattern:"watercolor",filter:"saturate(1.15) brightness(1.06) contrast(.95)",transition:"fade",
 names:{"zh-Hant":"溫暖水彩繪本","zh-Hans":"温暖水彩绘本",en:"Warm Watercolour Picture Book"},
 palette:{bg:"#fdf3df",bg2:"#f7ddae",ink:"#5a3d22",accent:"#d98a4b",panel:"rgba(255,251,240,.88)"},font:"round",border:"soft",
 prompt:"warm watercolour picture-book illustration, soft washes, gentle light, original characters, consistent character design, still image, no text"},
{id:"crayon",common:false,pattern:"crayon",filter:"saturate(1.4) contrast(1.05)",transition:"flip",
 names:{"zh-Hant":"兒童蠟筆／粉彩","zh-Hans":"儿童蜡笔／粉彩",en:"Children's Crayon / Pastel"},
 palette:{bg:"#fffbe8",bg2:"#ffe9a8",ink:"#4a3b2a",accent:"#e2603f",panel:"rgba(255,255,250,.9)"},font:"round",border:"scribble",
 prompt:"children's crayon and pastel drawing, visible strokes, bright colours, original characters, consistent character design, still image, no text"},
{id:"q-cute",common:true,pattern:"qcute",filter:"saturate(1.35) brightness(1.08)",transition:"flip",
 names:{"zh-Hant":"Q版可愛","zh-Hans":"Q版可爱",en:"Chibi Cute"},
 palette:{bg:"#ffeef5",bg2:"#ffd6e7",ink:"#6b3350",accent:"#ef7aa8",panel:"rgba(255,250,252,.9)"},font:"round",border:"bubble",
 prompt:"cute chibi illustration, big head small body, pastel colours, original characters, consistent character design, still image, no text"},
{id:"anime",common:true,pattern:"anime",filter:"saturate(1.3) contrast(1.1)",transition:"fade",
 names:{"zh-Hant":"日系動漫插畫（靜態）","zh-Hans":"日系动漫插画（静态）",en:"Japanese Anime Illustration (still)"},
 palette:{bg:"#e8f3ff",bg2:"#bcd9ff",ink:"#26355c",accent:"#4a7fd4",panel:"rgba(248,251,255,.9)"},font:"sans",border:"clean",
 prompt:"Japanese anime illustration, clean line art, cel shading, original characters, consistent character design, still image, no text"},
{id:"hk-comic",common:false,pattern:"hkcomic",filter:"contrast(1.2) saturate(1.25)",transition:"flip",
 names:{"zh-Hant":"港式漫畫","zh-Hans":"港式漫画",en:"Hong Kong Comics"},
 palette:{bg:"#fff4d6",bg2:"#ffd23f",ink:"#222",accent:"#d63a2f",panel:"rgba(255,255,246,.92)"},font:"bold",border:"panel",
 prompt:"Hong Kong comic book illustration, bold ink outlines, halftone dots, dynamic composition, original characters, consistent character design, still image, no text"},
{id:"ink",common:true,pattern:"ink",filter:"grayscale(.55) contrast(1.12) brightness(1.05)",transition:"fade",
 names:{"zh-Hant":"中國水墨","zh-Hans":"中国水墨",en:"Chinese Ink Wash"},
 palette:{bg:"#f4f1e6",bg2:"#d9d4c0",ink:"#2b2b26",accent:"#8c3b2e",panel:"rgba(250,248,238,.9)"},font:"serif",border:"scroll",
 prompt:"Chinese ink wash painting, expressive brush strokes, misty mountains, lots of negative space, original scene, still image, no text"},
{id:"gongbi",common:false,pattern:"gongbi",filter:"sepia(.25) saturate(1.1) brightness(1.05)",transition:"fade",
 names:{"zh-Hant":"古裝工筆","zh-Hans":"古装工笔",en:"Gongbi Fine-Line (Period)"},
 palette:{bg:"#f7ecd4",bg2:"#e8d3a8",ink:"#54402a",accent:"#a03d2d",panel:"rgba(252,246,230,.9)"},font:"serif",border:"lattice",
 prompt:"Chinese gongbi fine-line painting, delicate outlines, mineral colours, period costumes, original characters, consistent character design, still image, no text"},
{id:"papercut",common:false,pattern:"papercut",filter:"contrast(1.15) saturate(1.2)",transition:"flip",
 names:{"zh-Hant":"剪紙藝術","zh-Hans":"剪纸艺术",en:"Paper-Cut Art"},
 palette:{bg:"#fdf6ec",bg2:"#f3dfC2",ink:"#7a2418",accent:"#c0392b",panel:"rgba(255,252,244,.92)"},font:"bold",border:"cut",
 prompt:"Chinese paper-cut art, layered red and cream cut shapes, folk patterns, original scene, still image, no text"},
{id:"clay",common:false,pattern:"clay",filter:"saturate(1.2) brightness(1.05)",transition:"flip",
 names:{"zh-Hant":"黏土／毛氈手工感","zh-Hans":"黏土／毛毡手工感",en:"Clay / Felt Handmade"},
 palette:{bg:"#fdeedd",bg2:"#f6cf9f",ink:"#5d4028",accent:"#c96f3b",panel:"rgba(255,250,240,.9)"},font:"round",border:"stitch",
 prompt:"handmade clay and felt craft scene, soft textures, stitched details, original characters, consistent character design, still image, no text"},
{id:"flat",common:false,pattern:"flat",filter:"saturate(1.15) contrast(1.05)",transition:"fade",
 names:{"zh-Hant":"極簡扁平插畫","zh-Hans":"极简扁平插画",en:"Minimal Flat Illustration"},
 palette:{bg:"#eef6f3",bg2:"#cfe8dd",ink:"#1f3d36",accent:"#1f8a70",panel:"rgba(250,255,252,.92)"},font:"sans",border:"clean",
 prompt:"minimal flat vector illustration, simple geometric shapes, limited palette, original characters, consistent character design, still image, no text"},
{id:"dreamy",common:false,pattern:"dreamy",filter:"brightness(1.1) saturate(1.1) contrast(.92)",transition:"fade",
 names:{"zh-Hant":"夢幻粉彩","zh-Hans":"梦幻粉彩",en:"Dreamy Pastel"},
 palette:{bg:"#f3eaff",bg2:"#ffd9ec",ink:"#4b3670",accent:"#9a6fd4",panel:"rgba(252,248,255,.88)"},font:"round",border:"soft",
 prompt:"dreamy pastel illustration, soft glow, bokeh, gentle gradient sky, original characters, consistent character design, still image, no text"},
{id:"retro-hk",common:false,pattern:"retro",filter:"sepia(.55) contrast(1.08) saturate(1.05)",transition:"flip",
 names:{"zh-Hant":"復古海報／舊香港","zh-Hans":"复古海报／旧香港",en:"Retro Poster / Old Hong Kong"},
 palette:{bg:"#f6e3c0",bg2:"#e8b877",ink:"#4d2f16",accent:"#b03a2e",panel:"rgba(252,242,220,.92)"},font:"poster",border:"poster",
 prompt:"retro Hong Kong poster illustration, old street signs and tram, warm print colours, original scene, still image, no text"},
{id:"cinematic",common:false,pattern:"cinematic",filter:"contrast(1.18) saturate(.92) brightness(.98)",transition:"fade",
 names:{"zh-Hant":"電影劇照感","zh-Hans":"电影剧照感",en:"Cinematic Still"},
 palette:{bg:"#141a22",bg2:"#2c3a4a",ink:"#f2f5f8",accent:"#d9a441",panel:"rgba(10,14,20,.78)"},font:"sans",border:"bars",
 prompt:"cinematic film still, dramatic lighting, shallow depth of field, original characters, consistent character design, still image, no text"},
{id:"photo",common:true,pattern:"photo",filter:"none",transition:"fade",
 names:{"zh-Hant":"真人相片","zh-Hans":"真人相片",en:"Real Photo"},
 palette:{bg:"#f2f2f0",bg2:"#dcdcd6",ink:"#26262a",accent:"#38618c",panel:"rgba(255,255,255,.92)"},font:"sans",border:"photo",
 prompt:"natural photograph, soft daylight, original scene, no text"},
{id:"lineart",common:false,pattern:"lineart",filter:"grayscale(1) contrast(1.25) brightness(1.08)",transition:"flip",
 names:{"zh-Hant":"黑白線描（可填色）","zh-Hans":"黑白线描（可填色）",en:"Black-and-White Line Art (colouring)"},
 palette:{bg:"#ffffff",bg2:"#f0f0f0",ink:"#1a1a1a",accent:"#1a1a1a",panel:"rgba(255,255,255,.94)"},font:"sans",border:"line",
 prompt:"black and white line art colouring page, clean outlines, no shading, original characters, consistent character design, still image, no text"},
{id:"oil",common:false,pattern:"oil",filter:"sepia(.3) contrast(1.12) saturate(1.15)",transition:"fade",
 names:{"zh-Hant":"古典油畫（聖經／歷史）","zh-Hans":"古典油画（圣经／历史）",en:"Classical Oil (Bible / History)"},
 palette:{bg:"#2e2118",bg2:"#5a4126",ink:"#f6ead2",accent:"#c9973f",panel:"rgba(38,28,18,.8)"},font:"serif",border:"gilt",
 prompt:"classical oil painting, chiaroscuro lighting, rich earth tones, historical scene, original composition, still image, no text"},
{id:"pixel",common:false,pattern:"pixel",filter:"saturate(1.35) contrast(1.12)",transition:"flip",
 names:{"zh-Hant":"像素遊戲風","zh-Hans":"像素游戏风",en:"Pixel Game"},
 palette:{bg:"#1b2a4a",bg2:"#2c4a7c",ink:"#eaf6ff",accent:"#ffd23f",panel:"rgba(12,22,44,.85)"},font:"mono",border:"pixel",
 prompt:"16-bit pixel art game scene, crisp pixels, limited palette, original characters, consistent character design, still image, no text"},
{id:"starry",common:true,pattern:"starry",filter:"brightness(1.05) saturate(1.2) contrast(1.05)",transition:"fade",
 names:{"zh-Hant":"星空童話","zh-Hans":"星空童话",en:"Starry Fairy Tale"},
 palette:{bg:"#141b3d",bg2:"#2c3a7a",ink:"#fdf6d8",accent:"#f2c94c",panel:"rgba(16,22,52,.8)"},font:"serif",border:"stars",
 prompt:"starry fairy-tale illustration, deep blue night sky, golden stars and moon, original characters, consistent character design, still image, no text"}
];
const COMMON_STYLE_IDS = STYLES.filter(s=>s.common).map(s=>s.id);

/* ---------- pure logic (node-testable) ---------- */
function splitSentences(text){
  const clean = String(text||"").replace(/\s+/g," ").trim();
  if(!clean) return [];
  const parts = clean.match(/[^。！？!?…；;]+[。！？!?…；;]?[」』"']?/g) || [clean];
  return parts.map(s=>s.trim()).filter(Boolean);
}
function splitPages(text, charsPerPage){
  const limit = Math.max(20, charsPerPage||70);
  const raw = String(text||"").replace(/\r\n?/g,"\n");
  const blocks = [];
  let scene = "";
  for(const para of raw.split(/\n\s*\n|\n/)){
    let p = para.trim(); if(!p) continue;
    const m = p.match(/^(?:【|\[)(?:場景|场景|Scene)[:：]?\s*([^】\]]+)(?:】|\])\s*/i);
    if(m){ scene = m[1].trim(); p = p.slice(m[0].length).trim(); blocks.push({scene, text:"", force:true}); if(!p) continue; }
    blocks.push({scene, text:p});
  }
  const pages = [];
  let cur = "", curScene = "";
  const flush = ()=>{ if(cur.trim()) pages.push({scene:curScene, text:cur.trim()}); cur=""; };
  for(const b of blocks){
    if(b.force){ flush(); curScene = b.scene; continue; }
    if(b.scene !== curScene && cur.trim()){ flush(); }
    curScene = b.scene;
    for(const s of splitSentences(b.text)){
      if(s.length > limit){
        flush();
        for(let i=0;i<s.length;i+=limit) pages.push({scene:curScene, text:s.slice(i,i+limit)});
        continue;
      }
      if(cur && (cur.length + s.length) > limit) flush();
      cur += (cur && !/[「『]$/.test(cur) ? "" : "") + s;
    }
    /* paragraph break: flush if page already fairly full */
    if(cur.length >= limit*0.6) flush();
  }
  flush();
  return pages;
}
function estimateSeconds(text, rate){
  const n = String(text||"").replace(/\s/g,"").length;
  if(!n) return 2.5;
  return Math.max(2.5, n / (4.2 * (rate||0.95)));
}
function pageDuration(page, rate){
  if(page && page.audioDur && page.audioDur > 0) return page.audioDur + 0.4;
  if(page && page.kind) return 3;
  return estimateSeconds(page ? page.text : "", rate);
}
function srtTime(sec){
  sec = Math.max(0, sec);
  const h = Math.floor(sec/3600), m = Math.floor(sec%3600/60), s = Math.floor(sec%60), ms = Math.round((sec-Math.floor(sec))*1000);
  const p=(v,l)=>String(v).padStart(l,"0");
  return `${p(h,2)}:${p(m,2)}:${p(s,2)},${p(ms,3)}`;
}
function buildSRT(pages, rate){
  let t = 0; const out = [];
  pages.forEach((pg,i)=>{
    const d = pageDuration(pg, rate);
    const label = pg.kind==="cover" ? pg.text : pg.kind==="end" ? pg.text : pg.text;
    out.push(`${i+1}\n${srtTime(t)} --> ${srtTime(t+d)}\n${label}\n`);
    t += d;
  });
  return out.join("\n");
}
function suggestEpisodes(pages, perEp, breaks){
  const eps = []; let start = 0;
  const br = new Set(breaks||[]);
  for(let i=0;i<pages.length;i++){
    const isBreak = br.has(i) && i>start;
    const full = (i-start) >= perEp;
    if(isBreak || full){ eps.push({from:start, to:i-1}); start = i; }
  }
  if(pages.length) eps.push({from:start, to:pages.length-1});
  return eps;
}
function sanitizeProject(state, includeMedia){
  const clone = JSON.parse(JSON.stringify(state||{}));
  delete clone.keys; delete clone.apiKeys;
  if(clone.settings) { delete clone.settings.keys; }
  if(!includeMedia){
    delete clone.bgm;
    (clone.pages||[]).forEach(p=>{ delete p.image; delete p.audio; });
  }
  clone.app = "storybook-studio-hk"; clone.version = APP_VERSION;
  return clone;
}
function docxXmlToText(xml){
  return String(xml||"")
    .replace(/<w:tab[^>]*\/>/g,"\t")
    .replace(/<\/w:p>/g,"\n\n")
    .replace(/<w:br[^>]*\/>/g,"\n")
    .replace(/<[^>]+>/g,"")
    .replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,"&")
    .replace(/\n{3,}/g,"\n\n").trim();
}
function motionFor(mode, index, reduceMotion){
  if(reduceMotion || mode==="off") return "off";
  if(mode==="auto") return ["zoomIn","zoomOut","panL","panR"][index % 4];
  if(mode==="pan") return index % 2 ? "panR" : "panL";
  return mode;
}
function kenBurnsTransform(motion, progress){
  const p = Math.min(1, Math.max(0, progress||0));
  switch(motion){
    case "zoomIn": return {scale:1.02 + 0.12*p, dx:0, dy:0};
    case "zoomOut": return {scale:1.14 - 0.12*p, dx:0, dy:0};
    case "panL": return {scale:1.12, dx:0.035 - 0.07*p, dy:0};
    case "panR": return {scale:1.12, dx:-0.035 + 0.07*p, dy:0};
    default: return {scale:1, dx:0, dy:0};
  }
}
const SAMPLE = {
"zh-Hant":{title:"小燈塔同迷路嘅星星",author:"原創範例",text:"【場景：海邊小鎮】\n夜晚嘅海邊好靜，只有小燈塔一閃一閃，陪住返屋企嘅漁船。\n\n有一晚，一粒小星星唔小心跌咗落海邊嘅沙灘，佢細細聲喊：「我迷路喇，點算好？」\n\n小燈塔聽到，就將自己嘅光慢慢轉過去，溫柔咁講：「唔使驚，我陪你搵返屋企。」\n\n【場景：沙灘】\n小螃蟹、小海龜同海鷗都嚟幫手。大家一齊數星星，一齊搵小星星嘅家。\n\n「睇下！嗰度有個空位，就係我屋企！」小星星開心到跳起。\n\n小燈塔用最光嘅一閃，送小星星慢慢升返上天。從此之後，每晚小星星都會眨下眼，同小燈塔講聲多謝。"},
"zh-Hans":{title:"小灯塔和迷路的星星",author:"原创范例",text:"【场景：海边小镇】\n夜晚的海边很静，只有小灯塔一闪一闪，陪着回家的渔船。\n\n有一晚，一颗小星星不小心掉到海边的沙滩，它小声哭：「我迷路了，怎么办？」\n\n小灯塔听到，就把自己的光慢慢转过去，温柔地说：「不要怕，我陪你找回家。」\n\n【场景：沙滩】\n小螃蟹、小海龟和海鸥都来帮忙。大家一起数星星，一起找小星星的家。\n\n「看！那里有个空位，就是我家！」小星星开心地跳起来。\n\n小灯塔用最亮的一闪，送小星星慢慢升回天上。从此以后，每晚小星星都会眨眨眼，和小灯塔说声谢谢。"},
"en":{title:"The Little Lighthouse and the Lost Star",author:"Original sample",text:"[Scene: Seaside town]\nThe seaside was quiet at night. Only the little lighthouse blinked, guiding the fishing boats home.\n\nOne night, a little star tumbled onto the beach. \"I am lost,\" it whispered. \"What shall I do?\"\n\nThe lighthouse turned its light gently towards the star. \"Do not be afraid. I will help you find your way home.\"\n\n[Scene: The beach]\nThe crab, the turtle and the seagull all came to help. Together they counted the stars, looking for the little star's home.\n\n\"Look! There is an empty space — that is my home!\" cried the star happily.\n\nWith its brightest flash, the lighthouse sent the star rising slowly back into the sky. And every night after that, the star would twinkle a thank-you to the lighthouse."}
};
if(typeof module !== "undefined" && module.exports){
  module.exports = {I18N, STYLES, COMMON_STYLE_IDS, splitSentences, splitPages, estimateSeconds, pageDuration, buildSRT, srtTime, suggestEpisodes, sanitizeProject, docxXmlToText, motionFor, kenBurnsTransform, SAMPLE, APP_VERSION};
}

/* ---------- browser app ---------- */
if(typeof document !== "undefined"){
const $ = id => document.getElementById(id);
const store = {
  get(k,d){ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); return true; }catch(e){ return false; } }
};
let lang = store.get("sb_lang","zh-Hant");
let mode = store.get("sb_mode","simple");
const state = {
  settings:{title:"",author:"",audience:"family",styleId:"3d-film",ratio:"16:9",charsPerPage:70,voiceLang:"zh-HK",rate:0.95,motion:"auto",transition:"fade",applyFilter:true,parallax:false,pagesPerEp:16},
  rawText:"", pages:[], characters:[], bgm:null, bgmName:""
};
let a11y = store.get("sb_a11y",{big:false,contrast:false,reduceMotion:window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches});
let current = 0, playing=false, playTimer=null, currentAudio=null, rafId=null, previewStart=performance.now();
const imgCache = new Map();
function t(key,vars){ let s=(I18N[lang]&&I18N[lang][key])||I18N["zh-Hant"][key]||key; if(vars) for(const k in vars) s=s.replace("{"+k+"}",vars[k]); return s; }
function styleById(id){ return STYLES.find(s=>s.id===id)||STYLES[0]; }
function pageStyle(pg){ return styleById(pg.styleId||state.settings.styleId); }
function toast(msg){ const el=$("toast"); el.textContent=msg; el.hidden=false; clearTimeout(el._h); el._h=setTimeout(()=>el.hidden=true,3400); }
function esc(s){ return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function uid(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,7); }
function ratioSize(r){ return r==="9:16"?[720,1280]:r==="1:1"?[960,960]:[1280,720]; }

function applyLang(){
  document.documentElement.lang = lang==="en"?"en":lang==="zh-Hans"?"zh-Hans":"zh-Hant-HK";
  document.querySelectorAll("[data-i18n]").forEach(el=>{ el.textContent=t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{ el.placeholder=t(el.dataset.i18nPh); });
  $("langSel").value=lang;
  updateModeBtn(); renderStyleGrid(); renderStyleDetail(); renderPages(); renderCharacters(); renderKeys(); updateStats(); drawPreview(0);
}
function updateModeBtn(){ $("modeBtn").textContent = mode==="simple"?t("simpleMode"):t("advMode"); $("modeBtn").setAttribute("aria-pressed", mode==="advanced"); document.body.classList.toggle("simple",mode==="simple"); }
function applyA11y(){
  document.body.classList.toggle("big",!!a11y.big);
  document.body.classList.toggle("contrast",!!a11y.contrast);
  document.body.classList.toggle("reduce-motion",!!a11y.reduceMotion);
  $("a11yBig").checked=!!a11y.big; $("a11yContrast").checked=!!a11y.contrast; $("a11yMotion").checked=!!a11y.reduceMotion;
  store.set("sb_a11y",a11y);
}
function syncSettingsUI(){
  const s=state.settings;
  $("setTitle").value=s.title; $("setAuthor").value=s.author; $("setAudience").value=s.audience;
  $("setRatio").value=s.ratio; $("setChars").value=s.charsPerPage; $("setVoiceLang").value=s.voiceLang;
  $("setRate").value=s.rate; $("rateOut").textContent=Number(s.rate).toFixed(2)+"×";
  $("setMotion").value=s.motion; $("setTransition").value=s.transition;
  $("setFilter").checked=!!s.applyFilter; $("setParallax").checked=!!s.parallax; $("pagesPerEp").value=s.pagesPerEp;
  $("rawText").value=state.rawText;
}
function readSettings(){
  const s=state.settings;
  s.title=$("setTitle").value.trim(); s.author=$("setAuthor").value.trim(); s.audience=$("setAudience").value;
  s.ratio=$("setRatio").value; s.charsPerPage=Math.min(300,Math.max(20,+$("setChars").value||70));
  s.voiceLang=$("setVoiceLang").value; s.rate=+$("setRate").value||0.95;
  s.motion=$("setMotion").value; s.transition=$("setTransition").value;
  s.applyFilter=$("setFilter").checked; s.parallax=$("setParallax").checked;
  s.pagesPerEp=Math.min(60,Math.max(4,+$("pagesPerEp").value||16));
  $("rateOut").textContent=s.rate.toFixed(2)+"×";
}
function updateStats(){
  const text=$("rawText").value; state.rawText=text;
  const chars=text.replace(/\s/g,"").length;
  const est=splitPages(text,state.settings.charsPerPage).length;
  const mins=state.pages.length? state.pages.reduce((a,p)=>a+pageDuration(p,state.settings.rate),0)/60 : estimateSeconds(text,state.settings.rate)/60;
  $("inputStats").innerHTML=`<span>${chars} ${t("chars")}</span><span>${t("estPages")}: ${est+2}</span><span>${t("estMins")}: ${mins.toFixed(1)}</span>`;
  renderEpisodes();
}
function renderEpisodes(){
  const el=$("episodeList"); if(!el) return;
  const content=state.pages.filter(p=>!p.kind);
  if(!content.length){ el.textContent="—"; return; }
  const breaks=content.map((p,i)=>p.epBreak?i:-1).filter(i=>i>=0);
  const eps=suggestEpisodes(content,state.settings.pagesPerEp,breaks);
  el.innerHTML=eps.map((e,i)=>`<div>${t("episode",{n:i+1})}：${t("epRange",{a:e.from+1,b:e.to+1})}${(e.to-e.from+1)>state.settings.pagesPerEp?" ⚠ "+t("epWarn"):""}</div>`).join("");
}
function paginate(){
  readSettings(); state.rawText=$("rawText").value;
  const body=splitPages(state.rawText,state.settings.charsPerPage);
  const title=state.settings.title||t("defaultTitle");
  state.pages=[{id:uid(),kind:"cover",text:title,scene:"",image:null,audio:null,audioDur:0},
    ...body.map(p=>({id:uid(),kind:"",text:p.text,scene:p.scene||"",image:null,audio:null,audioDur:0})),
    {id:uid(),kind:"end",text:t("endText"),scene:"",image:null,audio:null,audioDur:0}];
  current=0; renderPages(); updateStats(); drawPreview(0);
  toast(t("paginated",{n:state.pages.length}));
  switchTab("pages");
}
function renderStyleGrid(){
  const grid=$("styleGrid"); if(!grid) return;
  const list = mode==="simple" ? STYLES.filter(s=>s.common) : STYLES;
  grid.innerHTML="";
  list.forEach(s=>{
    const b=document.createElement("button"); b.type="button"; b.className="style-card";
    b.setAttribute("role","radio"); b.setAttribute("aria-checked", state.settings.styleId===s.id);
    b.innerHTML=`<canvas width="320" height="200" aria-hidden="true"></canvas><span class="sname">${esc(s.names[lang])}</span><span class="stag">${s.common?t("styleCommon")+" · ":""}${esc(s.filter==="none"?"—":s.filter.split(" ")[0])}</span>`;
    b.onclick=()=>{ state.settings.styleId=s.id; state.settings.transition=s.transition; $("setTransition").value=s.transition; renderStyleGrid(); renderStyleDetail(); renderPages(); drawPreview(0); };
    grid.appendChild(b);
    drawThumb(b.querySelector("canvas"),s);
  });
}
function renderStyleDetail(){
  const s=styleById(state.settings.styleId); const el=$("styleDetail"); if(!el) return;
  el.innerHTML=`<h2>${esc(s.names[lang])}</h2>
  <p class="note">${t("styleLayoutNote")}</p>
  <p class="note">${t("transitionSuggest")}：${t(s.transition==="flip"?"transFlip":"transFade")} · ${t("filterSuggest")}：${esc(s.filter)} · ${t("fontFeel")}：${esc(s.font)} · ${t("borderFeel")}：${esc(s.border)}</p>
  <label class="field"><span>${t("stylePrompt")}</span><textarea rows="3" readonly id="stylePromptText">${esc(s.prompt+charPromptSuffix())}</textarea></label>
  <button type="button" class="btn" id="copyStylePrompt">${t("copyPrompt")}</button>`;
  $("copyStylePrompt").onclick=()=>copyText($("stylePromptText").value);
}
function charPromptSuffix(){
  const cs=state.characters.filter(c=>c.name);
  if(!cs.length) return "";
  return "; characters: "+cs.map(c=>[c.name,c.look,c.outfit].filter(Boolean).join(", ")).join("; ")+"; same hairstyle, outfit and colours on every page";
}
function copyText(txt){
  if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(()=>toast(t("copied")));
  else toast(txt.slice(0,80));
}
function renderCharacters(){
  const wrap=$("charList"); if(!wrap) return; wrap.innerHTML="";
  state.characters.forEach((c,i)=>{
    const row=document.createElement("div"); row.className="char-row";
    row.innerHTML=`<input type="text" placeholder="${t("charName")}" value="${esc(c.name)}" data-f="name">
      <input type="text" placeholder="${t("charLook")}" value="${esc(c.look)}" data-f="look">
      <input type="text" placeholder="${t("charOutfit")}" value="${esc(c.outfit)}" data-f="outfit">
      <button type="button" class="btn danger" aria-label="delete">✕</button>`;
    row.querySelectorAll("input").forEach(inp=>inp.oninput=()=>{ c[inp.dataset.f]=inp.value; updateCharPrompt(); renderStyleDetail(); });
    row.querySelector("button").onclick=()=>{ state.characters.splice(i,1); renderCharacters(); renderStyleDetail(); };
    wrap.appendChild(row);
  });
  updateCharPrompt();
}
function updateCharPrompt(){
  const el=$("charPrompt"); if(!el) return;
  const s=styleById(state.settings.styleId);
  el.value=s.prompt+charPromptSuffix();
}
function renderKeys(){
  const wrap=$("keyList"); if(!wrap) return;
  const keys=store.get("sb_keys",[]);
  wrap.innerHTML="";
  for(let i=0;i<5;i++){
    const k=keys[i]||{provider:"",key:""};
    const row=document.createElement("div"); row.className="key-row";
    row.innerHTML=`<input type="text" placeholder="${t("provider")} ${i+1}" value="${esc(k.provider)}" data-k="provider">
      <input type="password" placeholder="${t("apiKey")}" value="${esc(k.key)}" data-k="key" autocomplete="off">`;
    wrap.appendChild(row);
  }
}
function renderPages(){
  const wrap=$("pagesList"); if(!wrap) return; wrap.innerHTML="";
  if(!state.pages.length){ wrap.innerHTML=`<p class="note">${t("noPages")}</p>`; return; }
  state.pages.forEach((pg,i)=>{
    const card=document.createElement("article"); card.className="page-card";
    const label=pg.kind==="cover"?t("cover"):pg.kind==="end"?t("theEnd"):t("page",{n:i});
    card.innerHTML=`<div class="page-head"><strong>${label}</strong>${pg.scene?`<span class="scene-tag">${t("scene")}：${esc(pg.scene)}</span>`:""}
      <span class="note">${pg.audio?t("hasAudio"):t("noAudio")}</span></div>
      <canvas class="page-thumb" width="640" height="360"></canvas>
      <label class="field"><span>${t("storyText")}</span><textarea rows="3">${esc(pg.text)}</textarea></label>
      <label class="field"><span>${t("pageStyle")}</span><select class="pg-style">
        <option value="">${t("followBook")}</option>
        ${STYLES.map(s=>`<option value="${s.id}" ${pg.styleId===s.id?"selected":""}>${esc(s.names[lang])}</option>`).join("")}
      </select></label>
      <div class="page-tools">
        <label class="btn filebtn">${t("uploadImage")}<input type="file" accept="image/*" hidden data-act="image"></label>
        ${pg.image?`<button type="button" class="btn" data-act="rmimage">${t("removeImage")}</button>`:""}
        <button type="button" class="btn" data-act="record">${t("record")}</button>
        <label class="btn filebtn">${t("uploadAudio")}<input type="file" accept="audio/*" hidden data-act="audio"></label>
        ${pg.audio?`<button type="button" class="btn" data-act="playaudio">${t("playAudio")}</button>`:""}
        <button type="button" class="btn" data-act="up">${t("moveUp")}</button>
        <button type="button" class="btn" data-act="down">${t("moveDown")}</button>
        <button type="button" class="btn danger" data-act="del">${t("deletePage")}</button>
      </div>
      ${mode==="advanced"&&!pg.kind?`<label class="check"><input type="checkbox" data-act="epbreak" ${pg.epBreak?"checked":""}><span>${t("epBreak")}</span></label>`:""}`;
    const thumb=card.querySelector(".page-thumb");
    const [rw,rh]=ratioSize(state.settings.ratio); thumb.width=640; thumb.height=Math.round(640*rh/rw);
    drawPage(thumb.getContext("2d"),thumb.width,thumb.height,pg,i,0);
    card.querySelector("textarea").oninput=e=>{ pg.text=e.target.value; drawPage(thumb.getContext("2d"),thumb.width,thumb.height,pg,i,0); if(i===current) drawPreview(0); updateStats(); };
    card.querySelector(".pg-style").onchange=e=>{ pg.styleId=e.target.value||undefined; drawPage(thumb.getContext("2d"),thumb.width,thumb.height,pg,i,0); if(i===current) drawPreview(0); };
    card.querySelectorAll("[data-act]").forEach(el=>{
      const act=el.dataset.act;
      if(el.tagName==="INPUT"&&el.type==="file") el.onchange=()=>handlePageFile(pg,act,el.files[0]);
      else if(act==="epbreak") el.onchange=()=>{ pg.epBreak=el.checked; renderEpisodes(); };
      else el.onclick=()=>pageAction(pg,i,act,el);
    });
    wrap.appendChild(card);
  });
  renderEpisodes();
}
function pageAction(pg,i,act,el){
  if(act==="up"&&i>0){ [state.pages[i-1],state.pages[i]]=[state.pages[i],state.pages[i-1]]; }
  else if(act==="down"&&i<state.pages.length-1){ [state.pages[i+1],state.pages[i]]=[state.pages[i],state.pages[i+1]]; }
  else if(act==="del"){ state.pages.splice(i,1); current=Math.min(current,Math.max(0,state.pages.length-1)); }
  else if(act==="rmimage"){ pg.image=null; }
  else if(act==="playaudio"){ new Audio(pg.audio).play().catch(()=>{}); return; }
  else if(act==="record"){ toggleRecord(pg,el); return; }
  else return;
  renderPages(); drawPreview(0);
}
function fileToDataURL(file){ return new Promise((res,rej)=>{ const r=new FileReader(); r.onload=()=>res(r.result); r.onerror=rej; r.readAsDataURL(file); }); }
function audioDuration(src){ return new Promise(res=>{ const a=new Audio(); a.preload="metadata"; a.onloadedmetadata=()=>res(isFinite(a.duration)?a.duration:0); a.onerror=()=>res(0); a.src=src; }); }
async function handlePageFile(pg,act,file){
  if(!file) return;
  try{
    const url=await fileToDataURL(file);
    if(act==="image"){ pg.image=url; imgCache.delete(url); }
    else { pg.audio=url; pg.audioDur=await audioDuration(url); }
    renderPages(); drawPreview(0);
  }catch(e){ toast(t("fileError")); }
}
let recorder=null, recordChunks=[], recordingPage=null, recordBtn=null;
async function toggleRecord(pg,btn){
  if(recorder&&recorder.state==="recording"){ recorder.stop(); return; }
  try{
    const stream=await navigator.mediaDevices.getUserMedia({audio:true});
    recordChunks=[]; recordingPage=pg; recordBtn=btn;
    recorder=new MediaRecorder(stream);
    recorder.ondataavailable=e=>{ if(e.data.size) recordChunks.push(e.data); };
    recorder.onstop=async()=>{
      stream.getTracks().forEach(tr=>tr.stop());
      const blob=new Blob(recordChunks,{type:recorder.mimeType||"audio/webm"});
      pg.audio=await fileToDataURL(blob); pg.audioDur=await audioDuration(pg.audio);
      recorder=null; renderPages(); toast(t("hasAudio"));
    };
    recorder.start(); btn.textContent=t("stopRecord"); toast(t("recording"));
  }catch(e){ toast(t("micError")); }
}

/* ----- canvas scene drawing: 19 distinct program-drawn backgrounds ----- */
function seeded(seed){ let x=(seed*2654435761)>>>0||1; return ()=>{ x^=x<<13; x^=x>>>17; x^=x<<5; x>>>=0; return x/4294967296; }; }
function fontFor(style,size,weight){
  const fam={round:'"PingFang HK","Microsoft JhengHei",sans-serif',serif:'"Songti TC","PMingLiU",serif',poster:'"PingFang HK","Microsoft JhengHei",sans-serif',bold:'"PingFang HK","Microsoft JhengHei",sans-serif',mono:'"Courier New",monospace',sans:'"PingFang HK","Microsoft JhengHei",sans-serif'}[style.font]||"sans-serif";
  return `${weight||700} ${size}px ${fam}`;
}
function getImage(src){
  if(!src) return null;
  if(imgCache.has(src)) return imgCache.get(src);
  const img=new Image(); img.onload=()=>{ drawPreview(0); }; img.src=src; imgCache.set(src,img); return img;
}
function drawBackground(ctx,w,h,style,index){
  const p=style.palette, rnd=seeded(index*97+style.id.length*131+7);
  const g=ctx.createLinearGradient(0,0,0,h); g.addColorStop(0,p.bg2); g.addColorStop(1,p.bg);
  ctx.fillStyle=g; ctx.fillRect(-w*0.2,-h*0.2,w*1.4,h*1.4);
  const cx=w/2, horizon=h*0.72;
  const circle=(x,y,r,c)=>{ ctx.fillStyle=c; ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fill(); };
  const hills=(c1,c2)=>{ ctx.fillStyle=c1; ctx.beginPath(); ctx.moveTo(-w*.2,horizon); ctx.quadraticCurveTo(w*.25,horizon-h*.22,w*.55,horizon-h*.05); ctx.quadraticCurveTo(w*.85,horizon+h*.08,w*1.2,horizon-h*.12); ctx.lineTo(w*1.2,h*1.2); ctx.lineTo(-w*.2,h*1.2); ctx.fill();
    ctx.fillStyle=c2; ctx.beginPath(); ctx.moveTo(-w*.2,horizon+h*.14); ctx.quadraticCurveTo(w*.4,horizon-h*.02,w*1.2,horizon+h*.1); ctx.lineTo(w*1.2,h*1.2); ctx.lineTo(-w*.2,h*1.2); ctx.fill(); };
  switch(style.pattern){
    case "golden3d": { /* original: warm golden light, rounded forms, bokeh depth */
      const rg=ctx.createRadialGradient(cx,h*.34,10,cx,h*.34,w*.75); rg.addColorStop(0,"rgba(255,214,130,.95)"); rg.addColorStop(.45,"rgba(242,182,79,.45)"); rg.addColorStop(1,"rgba(58,36,19,0)");
      ctx.fillStyle=rg; ctx.fillRect(-w*.2,-h*.2,w*1.4,h*1.4);
      circle(w*.78,h*.24,h*.085,"#ffe9b0");
      for(let i=0;i<26;i++) circle(rnd()*w,rnd()*h*.8,4+rnd()*26,`rgba(255,220,150,${.08+rnd()*.22})`);
      hills("#6b4423","#4a2c14");
      /* rounded original character silhouette (no copied IP) */
      ctx.fillStyle="#8a5a34"; ctx.beginPath(); ctx.moveTo(cx-w*.045,horizon+h*.06); ctx.quadraticCurveTo(cx,horizon-h*.14,cx+w*.045,horizon+h*.06); ctx.closePath(); ctx.fill();
      ctx.fillStyle="#f2e3c8"; ctx.beginPath(); ctx.moveTo(cx-w*.02,horizon+h*.06); ctx.quadraticCurveTo(cx,horizon-h*.1,cx+w*.02,horizon+h*.06); ctx.closePath(); ctx.fill();
      circle(cx,horizon-h*.2,h*.095,"#e8b48a");
      ctx.fillStyle="#4a2c14"; ctx.beginPath(); ctx.arc(cx,horizon-h*.235,h*.098,Math.PI,0); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx-w*.075,horizon-h*.16,w*.02,h*.07,.25,0,7); ctx.ellipse(cx+w*.075,horizon-h*.16,w*.02,h*.07,-.25,0,7); ctx.fill();
      circle(cx-w*.032,horizon-h*.195,h*.016,"#2b1a0c"); circle(cx+w*.032,horizon-h*.195,h*.016,"#2b1a0c");
      circle(cx-w*.055,horizon-h*.165,h*.018,"rgba(232,130,110,.55)"); circle(cx+w*.055,horizon-h*.165,h*.018,"rgba(232,130,110,.55)");
      ctx.strokeStyle="#2b1a0c"; ctx.lineWidth=Math.max(2,h*.004); ctx.beginPath(); ctx.arc(cx,horizon-h*.175,h*.034,.25,Math.PI-.25); ctx.stroke();
      break; }
    case "watercolor":
      for(let i=0;i<34;i++){ ctx.globalAlpha=.10+rnd()*.16; circle(rnd()*w,rnd()*h*.75,20+rnd()*90,["#f2b880","#a8c8a0","#f6d8a8","#e8a0a0"][i%4]); }
      ctx.globalAlpha=1; circle(w*.8,h*.2,h*.09,"#f7c873"); hills("#b5c99a","#8fae7c"); break;
    case "crayon":
      ctx.lineCap="round";
      for(let i=0;i<70;i++){ ctx.strokeStyle=["#e2603f","#f2b64f","#4a9e6b","#4a7fd4","#ef7aa8"][i%5]; ctx.globalAlpha=.35; ctx.lineWidth=3+rnd()*5;
        ctx.beginPath(); const x=rnd()*w,y=rnd()*h*.8; ctx.moveTo(x,y); ctx.lineTo(x+40-rnd()*80,y+24-rnd()*48); ctx.stroke(); }
      ctx.globalAlpha=1; circle(w*.82,h*.18,h*.1,"#ffd23f"); hills("#9ed08a","#6fb35e"); break;
    case "qcute":
      for(let i=0;i<12;i++){ const x=rnd()*w,y=rnd()*h*.5; ctx.fillStyle="rgba(255,255,255,.9)";
        ctx.beginPath(); ctx.ellipse(x,y,44,24,0,0,7); ctx.ellipse(x+34,y+6,32,18,0,0,7); ctx.fill(); }
      for(let i=0;i<14;i++){ ctx.fillStyle="#ef7aa8"; const x=rnd()*w,y=h*.15+rnd()*h*.5,s=7+rnd()*9;
        ctx.beginPath(); ctx.moveTo(x,y+s); ctx.bezierCurveTo(x-s*1.4,y-s*.4,x-s*.4,y-s*1.3,x,y-s*.3); ctx.bezierCurveTo(x+s*.4,y-s*1.3,x+s*1.4,y-s*.4,x,y+s); ctx.fill(); }
      hills("#ffc7da","#ff9fc2"); break;
    case "anime":
      ctx.strokeStyle="rgba(255,255,255,.55)"; ctx.lineWidth=3;
      for(let i=0;i<26;i++){ ctx.beginPath(); ctx.moveTo(rnd()*w,rnd()*h*.6); ctx.lineTo(rnd()*w,rnd()*h*.6); ctx.stroke(); }
      for(let i=0;i<30;i++){ ctx.fillStyle="rgba(255,183,205,.85)"; ctx.beginPath(); ctx.ellipse(rnd()*w,rnd()*h*.7,9,5,rnd()*3,0,7); ctx.fill(); }
      circle(w*.18,h*.18,h*.08,"#fff3b0"); hills("#7fb069","#4e937a"); break;
    case "hkcomic":
      ctx.fillStyle="rgba(34,34,34,.16)";
      for(let x=0;x<w;x+=26) for(let y=0;y<h*.7;y+=26){ ctx.beginPath(); ctx.arc(x+((y/26)%2)*13,y,4,0,7); ctx.fill(); }
      ctx.strokeStyle="#222"; ctx.lineWidth=6; ctx.strokeRect(w*.06,h*.08,w*.4,h*.42); ctx.strokeRect(w*.52,h*.14,w*.4,h*.36);
      ctx.fillStyle="#d63a2f"; ctx.beginPath(); ctx.moveTo(cx,h*.1); ctx.lineTo(cx+w*.16,h*.3); ctx.lineTo(cx+w*.05,h*.3); ctx.lineTo(cx+w*.13,h*.52); ctx.lineTo(cx-w*.1,h*.34); ctx.lineTo(cx-w*.02,h*.34); ctx.closePath(); ctx.fill();
      hills("#f2b64f","#e2603f"); break;
    case "ink":
      ctx.strokeStyle="rgba(43,43,38,.75)"; ctx.lineCap="round";
      for(let layer=0;layer<3;layer++){ ctx.lineWidth=5-layer; ctx.beginPath();
        ctx.moveTo(-w*.1,horizon-layer*h*.13);
        for(let x=0;x<=w*1.1;x+=w/8) ctx.lineTo(x,horizon-layer*h*.13-Math.abs(Math.sin(x*.004+layer*2+index))*h*.2);
        ctx.stroke(); }
      circle(w*.8,h*.2,h*.055,"#b03a2e");
      ctx.fillStyle="rgba(43,43,38,.8)";
      for(let i=0;i<5;i++){ const x=w*(.15+rnd()*.5),y=h*(.14+rnd()*.2); ctx.beginPath(); ctx.moveTo(x,y); ctx.quadraticCurveTo(x+14,y-9,x+28,y); ctx.quadraticCurveTo(x+14,y-3,x,y); ctx.fill(); }
      break;
    case "gongbi":
      ctx.strokeStyle="rgba(160,61,45,.35)"; ctx.lineWidth=2;
      for(let x=0;x<w;x+=64){ ctx.strokeRect(x,h*.06,64,h*.5); }
      for(let i=0;i<16;i++){ const x=rnd()*w,y=h*.12+rnd()*h*.45; ctx.fillStyle=["#d98a9e","#e8b4c4","#c96f7b"][i%3];
        for(let k=0;k<5;k++){ ctx.beginPath(); ctx.ellipse(x+Math.cos(k*1.26)*13,y+Math.sin(k*1.26)*13,11,7,k*1.26,0,7); ctx.fill(); }
        circle(x,y,5,"#f2c94c"); }
      hills("#c9b18a","#a98f5f"); break;
    case "papercut":
      ctx.fillStyle="#c0392b";
      for(let i=0;i<9;i++){ const x=w*(i/8),y=h*.16+((i%2)*h*.05);
        ctx.beginPath(); ctx.arc(x,y,h*.07,0,7); ctx.fill();
        ctx.fillStyle="#fdf6ec"; ctx.beginPath(); ctx.arc(x,y,h*.04,0,7); ctx.fill(); ctx.fillStyle="#c0392b"; }
      ctx.beginPath(); ctx.moveTo(0,horizon); for(let x=0;x<=w;x+=40) ctx.lineTo(x,horizon-((x/40)%2?34:0)); ctx.lineTo(w,h); ctx.lineTo(0,h); ctx.fill();
      break;
    case "clay":
      for(let i=0;i<22;i++){ ctx.globalAlpha=.5; circle(rnd()*w,rnd()*h*.65,16+rnd()*46,["#e8a87c","#c9d6a3","#f2d0a9","#d98a9e"][i%4]); }
      ctx.globalAlpha=1; ctx.strokeStyle="#8a5a34"; ctx.setLineDash([8,7]); ctx.lineWidth=3;
      ctx.beginPath(); ctx.moveTo(0,horizon); ctx.quadraticCurveTo(cx,horizon-h*.16,w,horizon); ctx.stroke(); ctx.setLineDash([]);
      hills("#d9b380","#b98a56"); break;
    case "flat":
      circle(w*.78,h*.22,h*.11,"#f2c94c");
      ctx.fillStyle="#1f8a70"; ctx.beginPath(); ctx.moveTo(0,horizon); ctx.lineTo(w*.35,horizon-h*.3); ctx.lineTo(w*.6,horizon); ctx.closePath(); ctx.fill();
      ctx.fillStyle="#14665a"; ctx.beginPath(); ctx.moveTo(w*.4,horizon); ctx.lineTo(w*.72,horizon-h*.24); ctx.lineTo(w,horizon); ctx.closePath(); ctx.fill();
      ctx.fillStyle="#0f4a40"; ctx.fillRect(-w*.2,horizon,w*1.4,h*.5); break;
    case "dreamy":
      for(let i=0;i<40;i++) circle(rnd()*w,rnd()*h*.8,3+rnd()*30,`rgba(255,255,255,${.12+rnd()*.3})`);
      circle(w*.8,h*.2,h*.09,"rgba(255,240,200,.95)"); hills("#c4a8e8","#9a7fd4"); break;
    case "retro":
      ctx.save(); ctx.translate(cx,h*.62);
      for(let i=0;i<24;i++){ ctx.rotate(Math.PI/12); ctx.fillStyle=i%2?"rgba(176,58,46,.18)":"rgba(242,182,79,.22)";
        ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(w,-w*.09); ctx.lineTo(w,w*.09); ctx.closePath(); ctx.fill(); }
      ctx.restore();
      ctx.fillStyle="#7a4a21";
      [0.08,0.2,0.34,0.62,0.76,0.88].forEach((fx,i)=>{ const bw=w*.09,bh=h*(.24+((i*37)%20)/100); ctx.fillRect(w*fx,horizon-bh,bw,bh); });
      ctx.fillStyle="#4d2f16"; ctx.fillRect(-w*.2,horizon,w*1.4,h*.5); break;
    case "cinematic":
      for(let i=0;i<18;i++) circle(rnd()*w,rnd()*h*.6,2+rnd()*8,"rgba(255,220,160,.5)");
      const vg=ctx.createRadialGradient(cx,h/2,w*.2,cx,h/2,w*.72); vg.addColorStop(0,"rgba(0,0,0,0)"); vg.addColorStop(1,"rgba(0,0,0,.62)");
      ctx.fillStyle=vg; ctx.fillRect(-w*.2,-h*.2,w*1.4,h*1.4); hills("#22303f","#141c26"); break;
    case "photo":
      ctx.strokeStyle="rgba(38,38,42,.18)"; ctx.lineWidth=2;
      ctx.strokeRect(w*.08,h*.1,w*.84,h*.52);
      circle(cx,h*.36,h*.1,"rgba(56,97,140,.25)");
      ctx.fillStyle="rgba(38,38,42,.35)"; ctx.font=fontFor(style,Math.round(h*.045),600); ctx.textAlign="center";
      ctx.fillText("PHOTO",cx,h*.56); break;
    case "lineart":
      ctx.strokeStyle="#1a1a1a"; ctx.lineWidth=3.5; ctx.lineCap="round";
      circle(w*.8,h*.2,h*.09,"rgba(0,0,0,0)"); ctx.beginPath(); ctx.arc(w*.8,h*.2,h*.09,0,7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0,horizon); ctx.quadraticCurveTo(w*.3,horizon-h*.24,w*.55,horizon-h*.05); ctx.quadraticCurveTo(w*.8,horizon+h*.06,w,horizon-h*.1); ctx.stroke();
      for(let i=0;i<7;i++){ const x=w*(.1+rnd()*.75),y=horizon-h*(.02+rnd()*.08);
        ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x,y-h*.09); ctx.stroke();
        ctx.beginPath(); ctx.arc(x,y-h*.12,h*.035,0,7); ctx.stroke(); }
      break;
    case "oil":
      for(let i=0;i<50;i++){ ctx.globalAlpha=.12; ctx.strokeStyle=["#c9973f","#8a5a24","#5a4126","#e8d3a8"][i%4]; ctx.lineWidth=6+rnd()*14;
        ctx.beginPath(); const x=rnd()*w,y=rnd()*h*.75; ctx.moveTo(x,y); ctx.lineTo(x+60-rnd()*120,y+16-rnd()*32); ctx.stroke(); }
      ctx.globalAlpha=1;
      ctx.strokeStyle="rgba(246,234,210,.5)"; ctx.lineWidth=5;
      ctx.beginPath(); ctx.arc(cx,horizon,h*.42,Math.PI,0); ctx.stroke();
      circle(cx,h*.3,h*.07,"rgba(255,226,160,.9)"); hills("#4a3520","#2e2118"); break;
    case "pixel":
      ctx.imageSmoothingEnabled=false;
      const px=Math.max(10,Math.round(w/64));
      for(let i=0;i<60;i++){ ctx.fillStyle=["#ffd23f","#7fd4ff","#ff8fa3","#9ed08a"][i%4];
        ctx.fillRect(Math.floor(rnd()*64)*px,Math.floor(rnd()*30)*px,px,px); }
      ctx.fillStyle="#ffd23f"; ctx.fillRect(w*.76,h*.12,px*5,px*5);
      ctx.fillStyle="#2e7d4f";
      for(let x=0;x<w;x+=px){ const hh=horizon+Math.sin(x*.01+index)*px*2; ctx.fillRect(x,hh,px,h-hh); }
      break;
    case "starry": default:
      for(let i=0;i<130;i++) circle(rnd()*w,rnd()*h*.78,1+rnd()*2.6,`rgba(255,246,200,${.4+rnd()*.6})`);
      circle(w*.8,h*.2,h*.085,"#fdf6d8"); circle(w*.83,h*.17,h*.075,p.bg2);
      hills("#232f63","#161f47"); break;
  }
}
function drawBorder(ctx,w,h,style){
  const p=style.palette; ctx.strokeStyle=p.accent; ctx.fillStyle=p.accent;
  const m=Math.round(Math.min(w,h)*0.025);
  if(style.border==="bars"){ ctx.fillStyle="#000"; ctx.fillRect(0,0,w,h*.07); ctx.fillRect(0,h*.93,w,h*.07); return; }
  if(style.border==="pixel"){ const s=Math.max(8,m); for(let x=0;x<w;x+=s*2){ ctx.fillRect(x,0,s,s); ctx.fillRect(x,h-s,s,s);} for(let y=0;y<h;y+=s*2){ ctx.fillRect(0,y,s,s); ctx.fillRect(w-s,y,s,s);} return; }
  ctx.lineWidth=style.border==="gold"||style.border==="gilt"?Math.max(4,m*.5):Math.max(2.5,m*.32);
  if(style.border==="stitch"||style.border==="scribble") ctx.setLineDash([12,9]);
  ctx.strokeRect(m,m,w-2*m,h-2*m); ctx.setLineDash([]);
  if(style.border==="bubble"||style.border==="stars"){
    for(let i=0;i<14;i++){ const x=m+ (w-2*m)*i/13; ctx.beginPath(); ctx.arc(x,m,4.5,0,7); ctx.arc(x,h-m,4.5,0,7); ctx.fill(); }
  }
}
function wrapLines(ctx,text,maxW){
  const lines=[]; let line="";
  for(const ch of String(text||"")){
    if(ch==="\n"){ lines.push(line); line=""; continue; }
    if(ctx.measureText(line+ch).width>maxW && line && !"，。！？；：、」』）".includes(ch)){ lines.push(line); line=ch; }
    else line+=ch;
  }
  if(line) lines.push(line);
  return lines;
}
function drawPage(ctx,w,h,pg,index,progress,opts){
  opts=opts||{};
  const style=pageStyle(pg), p=style.palette;
  const motion=motionFor(state.settings.motion,index,a11y.reduceMotion);
  const kb=kenBurnsTransform(motion,progress||0);
  ctx.save(); ctx.clearRect(0,0,w,h);
  ctx.translate(w/2+kb.dx*w,h/2+kb.dy*h); ctx.scale(kb.scale,kb.scale); ctx.translate(-w/2,-h/2);
  if(state.settings.parallax && !a11y.reduceMotion){
    const lg=ctx.createLinearGradient((progress||0)*w,0,(progress||0)*w+w*.4,h);
    lg.addColorStop(0,"rgba(255,240,200,0)"); lg.addColorStop(.5,"rgba(255,240,200,.14)"); lg.addColorStop(1,"rgba(255,240,200,0)");
    drawBackground(ctx,w,h,style,index); ctx.fillStyle=lg; ctx.fillRect(-w*.2,-h*.2,w*1.4,h*1.4);
  } else drawBackground(ctx,w,h,style,index);
  const img=pg.image?getImage(pg.image):null;
  if(img&&img.complete&&img.naturalWidth){
    ctx.save();
    try{ ctx.filter=(state.settings.applyFilter&&style.filter!=="none")?style.filter:"none"; }catch(e){}
    const scale=Math.max(w/img.naturalWidth,h/img.naturalHeight);
    const dw=img.naturalWidth*scale, dh=img.naturalHeight*scale;
    ctx.drawImage(img,(w-dw)/2,(h-dh)/2,dw,dh);
    ctx.restore();
  }
  ctx.restore();
  drawBorder(ctx,w,h,style);
  ctx.textAlign="center"; ctx.fillStyle=p.ink;
  if(pg.kind==="cover"){
    ctx.font=fontFor(style,Math.round(h*0.085),800);
    const lines=wrapLines(ctx,pg.text||t("defaultTitle"),w*.8);
    lines.forEach((ln,i)=>ctx.fillText(ln,w/2,h*.4+i*h*.105));
    if(state.settings.author){ ctx.font=fontFor(style,Math.round(h*0.042),600); ctx.fillText(t("byAuthor",{a:state.settings.author}),w/2,h*.4+lines.length*h*.105+h*.05); }
    return;
  }
  if(pg.kind==="end"){
    ctx.font=fontFor(style,Math.round(h*0.08),800); ctx.fillText(pg.text||t("endText"),w/2,h*.5); return;
  }
  if(pg.scene){ ctx.font=fontFor(style,Math.round(h*0.036),700); ctx.globalAlpha=.85; ctx.fillText(pg.scene,w/2,h*.09); ctx.globalAlpha=1; }
  const panelH=h*0.3, panelY=h-panelH-h*0.045;
  ctx.fillStyle=p.panel;
  ctx.beginPath(); ctx.roundRect(w*.055,panelY,w*.89,panelH,Math.round(h*.03)); ctx.fill();
  ctx.fillStyle=p.ink;
  let size=Math.round(h*0.047);
  ctx.font=fontFor(style,size,700);
  let lines=wrapLines(ctx,pg.text,w*.8);
  while(lines.length>4&&size>18){ size-=3; ctx.font=fontFor(style,size,700); lines=wrapLines(ctx,pg.text,w*.8); }
  const lh=size*1.45, startY=panelY+(panelH-lines.length*lh)/2+size*.85;
  lines.slice(0,5).forEach((ln,i)=>ctx.fillText(ln,w/2,startY+i*lh));
  ctx.font=fontFor(style,Math.round(h*0.032),600); ctx.globalAlpha=.75;
  ctx.fillText(String(index),w*.93,h*.075); ctx.globalAlpha=1;
}
function drawThumb(canvas,style){
  const ctx=canvas.getContext("2d");
  const keep=state.settings.styleId;
  drawBackground(ctx,canvas.width,canvas.height,style,3);
  drawBorder(ctx,canvas.width,canvas.height,style);
  ctx.fillStyle=style.palette.ink; ctx.textAlign="center";
  ctx.font=fontFor(style,30,800); ctx.fillText("Aa 故事",canvas.width/2,canvas.height*.62);
  state.settings.styleId=keep;
}

/* ----- preview & playback ----- */
function drawPreview(progress){
  const stage=$("stage"); if(!stage) return;
  const [w,h]=ratioSize(state.settings.ratio);
  if(stage.width!==w||stage.height!==h){ stage.width=w; stage.height=h; }
  const ctx=stage.getContext("2d");
  if(!state.pages.length){
    const demo={kind:"cover",text:state.settings.title||t("defaultTitle")};
    drawPage(ctx,w,h,demo,0,progress||0);
    $("subtitle").textContent=t("noPages"); $("pageIndicator").textContent=""; return;
  }
  current=Math.min(Math.max(0,current),state.pages.length-1);
  const pg=state.pages[current];
  drawPage(ctx,w,h,pg,current,progress||0);
  const sents=splitSentences(pg.text);
  $("subtitle").textContent=pg.kind?pg.text:(sents[0]||pg.text);
  $("pageIndicator").textContent=`${current+1} / ${state.pages.length}`;
  $("playProgress").value=state.pages.length?Math.round((current+ (progress||0))/state.pages.length*100):0;
}
function animatePreview(){
  cancelAnimationFrame(rafId);
  if(a11y.reduceMotion||state.settings.motion==="off"){ drawPreview(0); return; }
  const loop=()=>{
    const p=((performance.now()-previewStart)/8000)%1;
    drawPreview(p);
    rafId=requestAnimationFrame(loop);
  };
  rafId=requestAnimationFrame(loop);
}
function gotoPage(n,animate){
  if(!state.pages.length) return;
  current=Math.min(Math.max(0,n),state.pages.length-1);
  previewStart=performance.now();
  const stage=$("stage");
  if(animate&&!a11y.reduceMotion&&state.settings.transition==="flip"){
    stage.classList.remove("flip"); void stage.offsetWidth; stage.classList.add("flip");
  }
  drawPreview(0);
}
function pickVoice(langCode){
  const voices=speechSynthesis.getVoices();
  return voices.find(v=>v.lang&&v.lang.toLowerCase()===langCode.toLowerCase())
      || voices.find(v=>v.lang&&v.lang.toLowerCase().startsWith(langCode.slice(0,2).toLowerCase())&&(langCode!=="zh-HK"||/hk|yue|canton/i.test(v.lang+" "+v.name)))
      || null;
}
function speakPage(pg,done){
  if(!$("ttsToggle").checked||!window.speechSynthesis||pg.kind){ done&&done(); return; }
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(pg.text);
  u.lang=state.settings.voiceLang; u.rate=state.settings.rate;
  const v=pickVoice(state.settings.voiceLang);
  if(v) u.voice=v; else toast(t("voiceNotFound"));
  const sents=splitSentences(pg.text); let si=0;
  u.onboundary=e=>{ if(sents.length>1){ si=Math.min(sents.length-1,Math.floor((e.charIndex||0)/Math.max(1,pg.text.length)*sents.length)); $("subtitle").textContent=sents[si]; } };
  u.onend=()=>done&&done(); u.onerror=()=>done&&done();
  speechSynthesis.speak(u);
}
let bgmAudio=null;
function playBgm(duck){
  if(!state.bgm) return;
  if(!bgmAudio){ bgmAudio=new Audio(state.bgm); bgmAudio.loop=true; }
  bgmAudio.volume=duck?0.06:0.22;
  bgmAudio.play().catch(()=>{});
}
function stopPlayback(){
  playing=false; clearTimeout(playTimer);
  if(window.speechSynthesis) speechSynthesis.cancel();
  if(currentAudio){ currentAudio.pause(); currentAudio=null; }
  if(bgmAudio) bgmAudio.pause();
  $("playBtn").textContent=t("play");
}
function playFromHere(){
  if(playing){ stopPlayback(); return; }
  if(!state.pages.length){ toast(t("noPages")); return; }
  playing=true; $("playBtn").textContent=t("stop");
  const step=()=>{
    if(!playing) return;
    if(current>=state.pages.length){ stopPlayback(); gotoPage(state.pages.length-1); return; }
    gotoPage(current,true);
    const pg=state.pages[current];
    playBgm(!!(pg.audio||$("ttsToggle").checked));
    const advance=()=>{ if(!playing) return; current++; playTimer=setTimeout(step,350); };
    if(pg.audio){
      currentAudio=new Audio(pg.audio);
      currentAudio.onended=advance; currentAudio.onerror=advance;
      currentAudio.play().catch(advance);
    } else if($("ttsToggle").checked&&window.speechSynthesis&&!pg.kind){
      let done=false; const guard=setTimeout(()=>{ if(!done){done=true;advance();} },pageDuration(pg,state.settings.rate)*1000+4000);
      speakPage(pg,()=>{ if(!done){done=true;clearTimeout(guard);advance();} });
    } else {
      playTimer=setTimeout(advance,pageDuration(pg,state.settings.rate)*1000);
    }
  };
  step();
}

/* ----- export ----- */
function download(blob,name){
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name;
  document.body.appendChild(a); a.click();
  setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },4000);
}
function pickMime(){
  /* H.264/AAC MP4 first (Safari-friendly); WebM/Opus next; plain mp4 last
     because some Chrome builds mux VP9/Opus into MP4 and drop the audio. */
  const cands=["video/mp4;codecs=avc1.640028,mp4a.40.2","video/mp4;codecs=avc1,mp4a.40.2",
    "video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm","video/mp4"];
  for(const c of cands) if(window.MediaRecorder&&MediaRecorder.isTypeSupported(c)) return c;
  return "";
}
async function exportVideo(opts){
  opts=opts||{};
  if(!state.pages.length){ toast(t("noPages")); return null; }
  readSettings();
  const pages=opts.maxPages?state.pages.slice(0,opts.maxPages):state.pages;
  const [w,h]=ratioSize(state.settings.ratio);
  const canvas=document.createElement("canvas"); canvas.width=w; canvas.height=h;
  const ctx=canvas.getContext("2d");
  const stream=canvas.captureStream(30);
  const AC=window.AudioContext||window.webkitAudioContext;
  let actx=null, dest=null, bgmGain=null, bgmSrc=null;
  if(AC){
    actx=new AC(); dest=actx.createMediaStreamDestination();
    dest.stream.getAudioTracks().forEach(tr=>stream.addTrack(tr));
    try{ await actx.resume(); }catch(e){}
    /* silent keepalive so the audio track always carries samples
       (unrecorded pages are honestly silent, but the track must exist) */
    const keep=actx.createOscillator(), keepGain=actx.createGain();
    keepGain.gain.value=0; keep.connect(keepGain).connect(dest); keep.start();
    opts._keep=keep;
    if(state.bgm){
      try{
        const buf=await actx.decodeAudioData(await (await fetch(state.bgm)).arrayBuffer());
        bgmSrc=actx.createBufferSource(); bgmSrc.buffer=buf; bgmSrc.loop=true;
        bgmGain=actx.createGain(); bgmGain.gain.value=0.2;
        bgmSrc.connect(bgmGain).connect(dest); bgmSrc.start();
      }catch(e){}
    }
  }
  const mime=pickMime();
  const rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:6000000}:undefined);
  const chunks=[]; rec.ondataavailable=e=>{ if(e.data.size) chunks.push(e.data); };
  const stopped=new Promise(r=>rec.onstop=r);
  const durations=pages.map(pg=>opts.capSeconds?Math.min(opts.capSeconds,pageDuration(pg,state.settings.rate)):pageDuration(pg,state.settings.rate));
  const total=durations.reduce((a,b)=>a+b,0);
  $("exportStatus").textContent=t("formatNote",{fmt:mime||"WebM"});
  rec.start(250);
  let elapsed=0;
  for(let i=0;i<pages.length;i++){
    const pg=pages[i], dur=durations[i];
    let src=null;
    if(actx&&pg.audio){
      try{
        const buf=await actx.decodeAudioData(await (await fetch(pg.audio)).arrayBuffer());
        src=actx.createBufferSource(); src.buffer=buf; src.connect(dest); src.start();
        if(bgmGain) bgmGain.gain.setTargetAtTime(0.05,actx.currentTime,0.2);
      }catch(e){}
    } else if(bgmGain) bgmGain.gain.setTargetAtTime(0.2,actx.currentTime,0.2);
    const t0=performance.now();
    await new Promise(resolve=>{
      const frame=()=>{
        const p=Math.min(1,(performance.now()-t0)/(dur*1000));
        if(state.settings.transition==="fade"&&!a11y.reduceMotion&&i>0&&p<0.12){
          drawPage(ctx,w,h,pages[i-1],i-1,1);
          ctx.save(); ctx.globalAlpha=p/0.12; drawPage(ctx,w,h,pg,i,p); ctx.restore();
        } else if(state.settings.transition==="flip"&&!a11y.reduceMotion&&p<0.12){
          ctx.save(); ctx.translate(w/2,0); ctx.scale(Math.max(0.05,p/0.12),1); ctx.translate(-w/2,0);
          drawPage(ctx,w,h,pg,i,p); ctx.restore();
        } else drawPage(ctx,w,h,pg,i,p);
        $("exportStatus").textContent=t("exporting",{p:Math.round((elapsed+p*dur)/total*100)});
        if(p>=1) resolve(); else requestAnimationFrame(frame);
      };
      frame();
    });
    elapsed+=dur;
  }
  if(bgmSrc) try{bgmSrc.stop();}catch(e){}
  rec.stop(); await stopped;
  if(actx) actx.close().catch(()=>{});
  const type=rec.mimeType||mime||"video/webm";
  const ext=type.includes("mp4")?"mp4":"webm";
  const blob=new Blob(chunks,{type});
  $("exportStatus").textContent=t("exportDone",{fmt:ext.toUpperCase()});
  if(!opts.noDownload) download(blob,(state.settings.title||"storybook")+"."+ext);
  return {blob,ext,mime:type};
}
function exportPrint(){
  const area=$("printArea"); area.hidden=false; area.innerHTML="";
  const [w,h]=ratioSize(state.settings.ratio);
  state.pages.forEach((pg,i)=>{
    const c=document.createElement("canvas"); c.width=w; c.height=h;
    drawPage(c.getContext("2d"),w,h,pg,i,0.5);
    const div=document.createElement("div"); div.className="print-page";
    div.innerHTML=`<img alt="" src="${c.toDataURL("image/png")}"><p>${esc(pg.text)}</p>`;
    area.appendChild(div);
  });
  setTimeout(()=>window.print(),150);
}
function exportCover(){
  const [w,h]=ratioSize(state.settings.ratio);
  const c=document.createElement("canvas"); c.width=w; c.height=h;
  const cover=state.pages.find(p=>p.kind==="cover")||{kind:"cover",text:state.settings.title||t("defaultTitle")};
  drawPage(c.getContext("2d"),w,h,cover,0,0.5);
  c.toBlob(b=>{ download(b,"cover.png"); toast(t("exported")); },"image/png");
}

/* ----- file import (.txt/.docx local) ----- */
async function readDocx(file){
  const buf=new Uint8Array(await file.arrayBuffer());
  const dv=new DataView(buf.buffer);
  let eocd=-1;
  for(let i=buf.length-22;i>=0;i--){ if(dv.getUint32(i,true)===0x06054b50){ eocd=i; break; } }
  if(eocd<0) throw new Error("zip");
  let off=dv.getUint32(eocd+16,true);
  const dec=new TextDecoder();
  while(off<buf.length-4&&dv.getUint32(off,true)===0x02014b50){
    const method=dv.getUint16(off+10,true), csize=dv.getUint32(off+20,true);
    const nlen=dv.getUint16(off+28,true), elen=dv.getUint16(off+30,true), clen=dv.getUint16(off+32,true);
    const lho=dv.getUint32(off+42,true);
    const name=dec.decode(buf.slice(off+46,off+46+nlen));
    if(name==="word/document.xml"){
      const lnlen=dv.getUint16(lho+26,true), lelen=dv.getUint16(lho+28,true);
      const start=lho+30+lnlen+lelen;
      const comp=buf.slice(start,start+csize);
      let xmlBytes;
      if(method===0) xmlBytes=comp;
      else if(method===8&&window.DecompressionStream){
        const ds=new DecompressionStream("deflate-raw");
        xmlBytes=new Uint8Array(await new Response(new Blob([comp]).stream().pipeThrough(ds)).arrayBuffer());
      } else throw new Error("method");
      return docxXmlToText(dec.decode(xmlBytes));
    }
    off+=46+nlen+elen+clen;
  }
  throw new Error("nodoc");
}

/* ----- draft / project ----- */
function collectState(){ readSettings(); state.rawText=$("rawText").value; return state; }
function applyState(s){
  if(!s||typeof s!=="object") throw new Error("bad");
  Object.assign(state.settings,s.settings||{});
  state.rawText=s.rawText||""; state.pages=Array.isArray(s.pages)?s.pages:[];
  state.characters=Array.isArray(s.characters)?s.characters:[];
  state.bgm=s.bgm||null; state.bgmName=s.bgmName||"";
  current=0; syncSettingsUI(); renderStyleGrid(); renderStyleDetail(); renderCharacters(); renderPages(); updateStats(); drawPreview(0);
}
function saveDraft(){
  const ok=store.set("sb_draft",sanitizeProject(collectState(),true));
  toast(ok?t("saved"):t("quota"));
}

/* ----- tabs & events ----- */
function switchTab(name){
  document.querySelectorAll(".tabpage").forEach(el=>el.hidden=el.id!=="tab-"+name);
  document.querySelectorAll(".bottomnav button").forEach(b=>b.classList.toggle("active",b.dataset.tab===name));
  if(name==="preview"){ previewStart=performance.now(); drawPreview(0); animatePreview(); }
  else cancelAnimationFrame(rafId);
  window.scrollTo({top:0});
}
function init(){
  document.body.classList.toggle("simple",mode==="simple");
  const draft=store.get("sb_draft",null);
  if(draft){ try{ applyState(draft); }catch(e){} }
  syncSettingsUI(); applyA11y(); applyLang();
  document.querySelectorAll(".bottomnav button").forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
  $("langSel").onchange=e=>{ lang=e.target.value; store.set("sb_lang",lang); applyLang(); };
  $("modeBtn").onclick=()=>{ mode=mode==="simple"?"advanced":"simple"; store.set("sb_mode",mode); updateModeBtn(); renderStyleGrid(); renderPages(); };
  $("sampleBtn").onclick=()=>{
    const s=SAMPLE[lang]||SAMPLE["zh-Hant"];
    state.settings.title=s.title; state.settings.author=s.author;
    $("rawText").value=s.text; syncSettingsUI(); $("rawText").value=s.text; updateStats(); toast(t("sampleLoaded"));
  };
  $("fileInput").onchange=async e=>{
    const f=e.target.files[0]; if(!f) return;
    try{
      const text=/\.docx$/i.test(f.name)?await readDocx(f):await f.text();
      if(!text.trim()) throw new Error("empty");
      $("rawText").value=text; updateStats(); toast(t("fileLoaded"));
    }catch(err){ toast(/\.docx$/i.test(f.name)?t("docxError"):t("fileError")); }
    e.target.value="";
  };
  $("rawText").oninput=updateStats;
  $("paginateBtn").onclick=paginate;
  ["setTitle","setAuthor","setAudience","setRatio","setChars","setVoiceLang","setRate","setMotion","setTransition","setFilter","setParallax","pagesPerEp"]
    .forEach(id=>$(id).addEventListener("change",()=>{ readSettings(); updateStats(); renderPages(); drawPreview(0); }));
  $("a11yBig").onchange=e=>{ a11y.big=e.target.checked; applyA11y(); };
  $("a11yContrast").onchange=e=>{ a11y.contrast=e.target.checked; applyA11y(); };
  $("a11yMotion").onchange=e=>{ a11y.reduceMotion=e.target.checked; applyA11y(); drawPreview(0); };
  $("addCharBtn").onclick=()=>{ state.characters.push({name:"",look:"",outfit:""}); renderCharacters(); };
  $("copyCharPrompt").onclick=()=>copyText($("charPrompt").value);
  $("saveKeysBtn").onclick=()=>{
    const rows=[...$("keyList").querySelectorAll(".key-row")].map(r=>({
      provider:r.querySelector('[data-k="provider"]').value.trim(),
      key:r.querySelector('[data-k="key"]').value.trim()}));
    store.set("sb_keys",rows); toast(t("keysSaved"));
  };
  $("addPageBtn").onclick=()=>{
    const endIdx=state.pages.findIndex(p=>p.kind==="end");
    const pg={id:uid(),kind:"",text:"",scene:"",image:null,audio:null,audioDur:0};
    if(endIdx>=0) state.pages.splice(endIdx,0,pg); else state.pages.push(pg);
    renderPages();
  };
  $("prevBtn").onclick=()=>gotoPage(current-1,true);
  $("nextBtn").onclick=()=>gotoPage(current+1,true);
  $("playBtn").onclick=playFromHere;
  $("stopBtn").onclick=stopPlayback;
  $("bgmInput").onchange=async e=>{
    const f=e.target.files[0]; if(!f) return;
    state.bgm=await fileToDataURL(f); state.bgmName=f.name; $("bgmName").textContent=f.name; bgmAudio=null;
  };
  $("exportVideoBtn").onclick=async()=>{
    const noVoice=state.pages.filter(p=>!p.kind&&!p.audio).length;
    if(noVoice) toast(t("noVoicePages",{n:noVoice}));
    $("exportVideoBtn").disabled=true;
    try{ await exportVideo(); }finally{ $("exportVideoBtn").disabled=false; }
  };
  $("exportPrintBtn").onclick=exportPrint;
  $("exportCoverBtn").onclick=exportCover;
  $("exportSrtBtn").onclick=()=>{ download(new Blob([buildSRT(state.pages,state.settings.rate)],{type:"text/plain;charset=utf-8"}),"storybook.srt"); toast(t("exported")); };
  $("exportScriptBtn").onclick=()=>{
    const txt=state.pages.map((p,i)=>`[${p.kind==="cover"?t("cover"):p.kind==="end"?t("theEnd"):t("page",{n:i})}${p.scene?" · "+p.scene:""}]\n${p.text}`).join("\n\n");
    download(new Blob([txt],{type:"text/plain;charset=utf-8"}),"narration.txt"); toast(t("exported"));
  };
  $("exportJsonBtn").onclick=()=>{
    const proj=sanitizeProject(collectState(),$("jsonIncludeMedia").checked);
    download(new Blob([JSON.stringify(proj,null,2)],{type:"application/json"}),"storybook-project.json"); toast(t("exported"));
  };
  $("importJsonInput").onchange=async e=>{
    const f=e.target.files[0]; if(!f) return;
    try{ applyState(JSON.parse(await f.text())); toast(t("importOk")); }
    catch(err){ toast(t("importError")); }
    e.target.value="";
  };
  $("saveDraftBtn").onclick=saveDraft;
  $("clearDraftBtn").onclick=()=>{ localStorage.removeItem("sb_draft"); toast(t("cleared")); };
  if(window.speechSynthesis) speechSynthesis.getVoices();
  /* gentle update check: at most weekly, never nagging */
  const lastCheck=store.get("sb_update_check",0);
  if(Date.now()-lastCheck>7*864e5){
    store.set("sb_update_check",Date.now());
    fetch("version.json",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(v=>{
      if(v&&v.version&&v.version!==APP_VERSION){ const b=$("updateBanner"); b.textContent=t("updateAvailable"); b.hidden=false; }
    }).catch(()=>{});
  }
  if("serviceWorker" in navigator&&location.protocol.startsWith("http")){
    navigator.serviceWorker.register("sw.js").catch(()=>{});
  }
  window.__SB={state,exportVideo,paginate,drawPage,gotoPage,switchTab,STYLES,splitPages,buildSRT,sanitizeProject,motionFor,readDocx};
  maybeAutotest();
}
async function maybeAutotest(){
  const q=new URLSearchParams(location.search);
  if(!q.has("autotest")) return;
  const out={steps:[]};
  try{
    $("sampleBtn").click(); out.steps.push("sample");
    paginate(); out.pages=state.pages.length; out.steps.push("paginate");
    switchTab("preview"); gotoPage(1,true); out.steps.push("preview");
    /* inject a real uploaded-style narration tone on page 1 (test fixture) */
    const tone=await (await fetch("tests/sample-tone.wav")).blob();
    state.pages[1].audio=await fileToDataURL(tone);
    state.pages[1].audioDur=await audioDuration(state.pages[1].audio);
    out.toneDur=state.pages[1].audioDur;
    const res=await exportVideo({maxPages:3,capSeconds:1.4,noDownload:true});
    out.ext=res.ext; out.mime=res.mime; out.bytes=res.blob.size; out.steps.push("export");
    await fetch("/__test_upload?name=test-export."+res.ext,{method:"POST",body:res.blob});
    out.uploaded=true;
  }catch(e){ out.error=String(e&&e.message||e); }
  const div=document.createElement("div"); div.id="autotest-result"; div.textContent=JSON.stringify(out);
  document.body.appendChild(div);
  document.title="AUTOTEST-DONE";
}
document.addEventListener("DOMContentLoaded",init);
}
