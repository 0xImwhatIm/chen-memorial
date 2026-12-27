# 始終美好的母親－陳淑英

這是陳淑英女士的追思網站。親友可以翻閱照片與故事，也能查看龍巖電子訃聞、各場次時間、地址及交通資訊。尚未確認的行程會標為「暫定」，實際安排以家屬通知為準。

## 網站入口

- [故事版｜看照片與故事](https://0ximwhatim.github.io/chen-memorial/?view=story)
- [追思版｜查看行程與交通](https://0ximwhatim.github.io/chen-memorial/?view=editorial)

兩個入口共用一個網站，訪客可在頁首切換版型。相簿支援按年份瀏覽和點圖放大，頁首也可開關音樂。瀏覽器若限制有聲自動播放，點一下頁面或按「播放音樂」即可開始播放。

## 留言與紙蓮花

- **照片留言**免登入。填寫想說的話並按「留下留言」即可送出，暱稱可留白。家屬審核通過後，留言會顯示在對應照片的留言表單下方。
- **紙蓮花**免登入，可重複贈送。每次成功送出會增加全站總數。網路逾時後重試同一筆送出時只計一次。
- 為防止大量洗版，後端以網路 IP 為單位，在每個 60 秒區間接受最多 6 則留言、每個 10 秒區間接受最多 12 朵紙蓮花。
- [留言管理](https://chen-memorial-guestbook.mr-slowcore.chatgpt.site/admin) 需以有管理權限的 ChatGPT 帳號登入，可查看待審核、已公開或已隱藏的留言。
- 舊版留下的留言仍可在原瀏覽器查看。舊版紙蓮花紀錄分散於各瀏覽器，全站計數自啟用共享功能起累加。

網站由 GitHub Pages 發布，留言服務運行於 Sites，資料儲存在 D1。公開端點只提供已核准的留言及紙蓮花總數。留言審核與管理權限由伺服器驗證。

## 維護與部署

- `index.html` 包含頁面、相簿索引、行程與互動程式。
- `assets/album/` 存放相簿的 WebP 照片，配樂位於 `assets/reverie.mp3`。
- `.nojekyll` 讓 GitHub Pages 直接提供靜態檔案。
- 在 repo 根目錄執行 `python3 -m http.server 8000`，開啟本機的 `http://localhost:8000/` 預覽。
- GitHub Pages 從 `main` 分支根目錄發布。更新照片說明或行程後，確認部署成功並檢查兩個公開入口。Google Drive 檔名及說明的變更需要同步到網站內容後才會顯示。

## 更新紀錄

### 2026-12-27｜12 月 28 日故事〈門柱旁的一家人〉

- 發布《門柱旁的一家人》1982 年白門柱紅字「樓」與小麻雀一家五口互動線稿（`assets/rest-scene/pillar-sparrow.html`），綁定照片 `1982-cc90dfb344c2-5`（透過 `story-animations.js?v=48` 傳入 `pairedRatio: 851 / 1177`），隨台灣時間 12 月 28 日的一般每日故事出現（同日另一則為〈窗邊的媽媽〉），故事說明維持「媽媽與孩子們站在門柱旁，柱上的紅字仍清楚可見。一張小小的合照，也留下當時經過的門口。」
- 畫面依 1982 年原照 50% 疊圖校準左側寫著紅字「樓」的白水泥門柱、中央紅磚矮台、後方石砌護牆與右側草叢、右上方帶紅回紋邊框的「飲冰／小酌／便當／房」懷舊老招牌與紅鐵柱，以及左側捲馬尾穿白襯衫與米色長褲的媽媽、並排坐在紅磚台上的兄弟倆（左側抬手指著「樓」字的弟弟與右側穿黃袖吊帶褲的哥哥）、右側穿深色背心並把手輕搭紅磚台上的外曾祖母（媽媽的阿嬤），以及前排穿黃色拉鍊外套與紅白雙線運動褲的姊姊；常態下微風輕拂媽媽的捲馬尾、襯衫下襬與石牆草叢，兄弟倆懸空的涼鞋小腳一前一後輕輕晃動；點一下畫面（或按 Enter／Space），弟弟開心地抬手指向「樓」字，一隻小麻雀聞聲飛來停在白門柱右緣「樓」字旁輕跳、歪頭啾啾鳴叫並浮起音符，紅字「樓」泛起柔和暖光，哥哥晃腳揮手大笑，媽媽、外曾祖母與姊姊也全都露出彎彎笑眼，約 5.5 秒後自動復原，夜間模式點亮右上方懷舊老招牌的溫暖黃光與門柱「樓」字微光。
- 本機預覽與正式站皆已驗證 12 月 28 日排程（含與同頁〈窗邊的媽媽〉並列）、桌機 1:1 比例與頂部齊平（照片 `347.0×480.0`／動畫 `347.0×479.9`，寬度與頂部及上下兩則左右中軸偏差皆 `0.0px`、高度差 `0.1px`、全透明浮於底紙、故事文案跟隨靜態照片側）、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、微風暫停、模擬手機觸控無水平溢出、日夜同步及減少動態模式，正式站零主控台錯誤；並比對正式站 `index.html`、`story-animations.js` 與 `pillar-sparrow.html` 的 SHA-256，均與發布提交相符。
- [12 月 28 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1982-cc90dfb344c2-5&preview=1#story-chapters) · [發布提交 c2fd909](https://github.com/0xImwhatIm/chen-memorial/commit/c2fd909c28a49e8f4060b151596e7317c1c58a22) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/52118599115)

### 2026-12-26｜12 月 26 日故事〈山景裡的合照〉

- 發布《山景裡的合照》1985 年山間牽手盪鞦韆互動線稿（`assets/rest-scene/mountain-swing.html`），綁定照片 `1985-4`（透過 `story-animations.js?v=47` 傳入 `pairedRatio: 775 / 1175`），隨台灣時間 12 月 26 日的一般每日故事出現（同日另一則為〈桌邊的小手〉），故事說明維持「家人在樹色深的地方站在一起，孩子在大人中間。這張山間的照片，留下了彼此靠近的樣子。」
- 畫面依 1985 年原照 50% 疊圖校準上方交錯山林枝幹與層疊樹冠（頂端自然透出底紙紋理）、左右與中景向陽綠叢，以及左側戴金屬框眼鏡穿滾邊口袋白襯衫與淺卡其西裝褲的爸爸、右側微捲及肩髮戴細金項鍊穿珊瑚粉 V 領上衣與白百褶長裙並夾著條紋手拿包的媽媽，和中間穿淺藍小狗長袖上衣被爸媽緊緊牽著雙手的小弟弟；常態下山風輕拂林間樹冠、綠叢與媽媽的髮梢和裙襬，點一下畫面（或按 Enter／Space），爸爸與媽媽雙臂連動牽著弟弟輕輕盪起小鞦韆（雙手接點全程鎖定不脫節），原本認真看著鏡頭的弟弟立刻驚喜張開彎彎笑眼開懷搖晃，爸媽也溫柔低頭相視笑彎了眼，8 片向陽綠葉隨山風飄落，約 5.6 秒後自動復原，夜間模式於濃密山林間亮起彎月星光與 14 盞飄舞的金色螢火微光。
- 本機預覽與正式站皆已驗證 12 月 26 日排程與 12 月 25 日回看切換、桌機 1:1 比例與頂部齊平（照片 `316.6×480.0`／動畫 `317.0×480.6`，頂部與上下兩則左右中軸偏差皆 `0.0px`、全透明浮於底紙、故事文案跟隨靜態照片側）、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、山風暫停、模擬手機觸控無水平溢出、日夜同步及減少動態模式，正式站零主控台錯誤；並比對正式站 `index.html`、`story-animations.js` 與 `mountain-swing.html` 的 SHA-256，均與發布提交相符。
- [12 月 26 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1985-4&preview=1#story-chapters) · [發布提交 56c583a](https://github.com/0xImwhatIm/chen-memorial/commit/56c583ab7e4d392be99e155bcd612231c0390c59) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/51870468263)

### 2026-12-24｜12 月 25 日故事〈陽光下的一家人〉

- 發布《陽光下的一家人》1981 年大榕樹步道一家四口互動線稿（`assets/rest-scene/banyan-sunlight.html`），綁定照片 `1981-e1e45c6ca0ee-2`（透過 `story-animations.js?v=46` 傳入 `pairedRatio: 1172 / 836`），隨台灣時間 12 月 25 日的一般每日故事出現（同日另一則為〈站在開闊的風景前〉），故事說明維持「幾個人站在戶外小路上，旁邊是長滿葉子的植物。這張老照片亮得像那天正好有陽光。」
- 畫面依 1981 年原照 50% 疊圖校準左側大榕樹、垂落氣根、嫩葉枝條與弧形石長椅、後方淡雅古磚城牆與綠叢、右側金黃與赤紅交織的變葉木叢及前景暗紅大葉，以及微笑穿淺灰洋裝背條紋肩包的媽媽、抱著小寶寶的爸爸與前方抬手比敬禮的哥哥；常態下微風輕拂氣根、變葉木、媽媽的肩包與裙襬，步道浮動柔和陽光光斑；點一下畫面（或按 Enter／Space），哥哥開心敬禮搖手、爸爸輕輕舉高小寶寶逗得他手舞足蹈、媽媽笑著側頭靠向家人，同時五隻彩蝶從變葉木叢翩翩飛過步道，約 5.5 秒後自動復原，夜間模式在樹冠間點亮彎月星光與 14 盞飄浮於榕樹氣根和花叢間的柔和金色螢火微光。
- 本機預覽與正式站皆已驗證 12 月 25 日排程與 12 月 24 日回看切換、桌機 1:1 比例與頂部齊平（照片 `451.2×321.8`／動畫 `451.0×321.7`，頂部與上下兩則左右中軸偏差皆 `0.0px`、全透明浮於底紙、故事文案跟隨靜態照片側）、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、微風暫停、模擬手機觸控無水平溢出、日夜同步及減少動態模式，正式站零主控台錯誤；並比對正式站 `index.html`、`story-animations.js` 與 `banyan-sunlight.html` 的 SHA-256，均與發布提交相符。
- [12 月 25 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1981-e1e45c6ca0ee-2&preview=1#story-chapters) · [發布提交 a1a9411](https://github.com/0xImwhatIm/chen-memorial/commit/a1a94112cd9b62c19175fd4e24189f64a18ccf88) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/51615462491)

### 2026-12-23｜12 月 24 日故事〈岩石邊的三個人〉

- 發布《岩石邊的三個人》1984 年海岸礁石親子合照互動線稿（`assets/rest-scene/coastal-rocks.html`），綁定照片 `1984-3`（透過 `story-animations.js?v=45` 傳入 `pairedRatio: 1176 / 848`），隨台灣時間 12 月 24 日的一般每日故事出現（同日另一則為〈穿學士服的一天〉），故事說明維持「媽媽和孩子在岩石前停下來。天空把背景照得很亮，三個人的身影在照片中央聚成一團。」
- 畫面依 1984 年原照 50% 疊圖校準左側卵石石砌矮牆、前景鵝卵石地面、右側海蝕火山礁石、海岸低矮灌木、右緣石柱、波光粼粼的海面與緩緩漂移的遠方小船，以及穿白襯衫與深色裙、綁低馬尾並將雙手輕搭在兩位孩子肩上的媽媽、穿胸前燈塔徽章淺灰長袖的哥哥與穿胸前小狗淺藍長袖的弟弟；常態下海風輕拂媽媽的馬尾、衣襬、裙襬與海邊草叢，點一下畫面（或按 Enter／Space），媽媽輕拍並攬近兩個孩子、三人頭微微靠攏展露彎彎笑眼，同時礁石旁濺起白色浪花與水霧、四隻海鷗乘著海風掠過天際，約 5.3 秒後自動復原，夜間模式點亮柔和彎月、星光、遠方海面漁火與小船燈火的水面倒影。
- 本機預覽與正式站皆已驗證 12 月 24 日排程與 12 月 23 日回看切換、桌機 1:1 比例與頂部齊平（照片 `451.2×325.3`／動畫 `451.0×325.2`，頂部與上下兩則左右中軸偏差皆 `0.0px`、全透明浮於底紙、故事文案跟隨靜態照片側）、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、海風暫停、模擬手機觸控無水平溢出、日夜同步及減少動態模式，正式站零主控台錯誤；並比對正式站 `index.html`、`story-animations.js` 與 `coastal-rocks.html` 的 SHA-256，均與發布提交相符。
- [12 月 24 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1984-3&preview=1#story-chapters) · [發布提交 bf529f3](https://github.com/0xImwhatIm/chen-memorial/commit/bf529f36ccb90a4bd4de338e3421403735b20a63) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/51361416718)

### 2026-12-22｜12 月 23 日故事〈在家抱著孩子〉

- 發布《在家抱著孩子》1981 年客廳疊疊樂「機器人合體」互動線稿（`assets/rest-scene/family-mecha.html`），綁定照片 `1981-e1e45c6ca0ee-1`（透過 `story-animations.js?v=44` 傳入 `pairedRatio: 832 / 1177`），隨台灣時間 12 月 23 日的一般每日故事出現（同日另一則為〈水邊走過〉），故事說明維持「孩子在大人臂彎裡，旁邊還有家人靠近。從一張直幅的照片，能看見那一刻幾個人貼得很近。」
- 畫面依 1981 年原照 50% 疊圖校準復古幾何壁紙、左上角風景畫框、右上角蝴蝶月曆、左下角圓藤桌與奶瓶、右後方緩緩旋轉的復古電風扇與藤椅，以及穿白背心高舉雙手的爸爸、騎在肩上穿紅外套的哥哥、最上方被高高抱起的小寶寶與戴粉紅髮帶笑著抱起寶寶的媽媽；點一下畫面中的家人（或按 Enter／Space），背後亮起金青色合體光束與星芒，全家頭上俐落戴上專屬配色的復古超級機器人頭盔、發光青色面罩與呼吸孔面甲，亮相後頭盔面罩緩緩消失，接著全家人露臉瞇起笑眼笑呵呵、爸爸雙臂輕快晃動，約 6.8 秒後自動復原，夜間模式搭配柔和客廳暖燈光暈與發光面罩。
- 本機預覽與正式站皆已驗證 12 月 23 日排程與 12 月 22 日回看切換、桌機 1:1 比例與頂部齊平（照片 `339.3×480.0`／動畫 `339.0×479.6`，頂部與上下兩則左右中軸偏差皆 `0.0px`、全透明浮於底紙、故事文案跟隨靜態照片側）、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、微風暫停、模擬手機觸控無水平溢出、日夜同步及減少動態模式，正式站零主控台錯誤；並比對正式站 `index.html`、`story-animations.js` 與 `family-mecha.html` 的 SHA-256，均與發布提交相符。
- [12 月 23 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1981-e1e45c6ca0ee-1&preview=1#story-chapters) · [發布提交 26adafe](https://github.com/0xImwhatIm/chen-memorial/commit/26adafec9c0c0c07aa5172618cc42b5646839b7d) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/51067184472)

### 2026-12-21｜12 月 22 日故事〈大樹旁的合影〉

- 發布《大樹旁的合影》1982 年阿里山「永結同心」古木森林與木精靈互動線稿（`assets/rest-scene/alishan-spirits.html`），綁定照片 `1982-3`（透過 `story-animations.js?v=43` 傳入 `pairedRatio: 1180 / 829`），隨台灣時間 12 月 22 日的一般每日故事出現（同日另一則為〈門邊探出的身影〉），故事說明維持「樹根和枝幹在家人背後交錯，幾個身影擠在樹旁。這棵樹也成了相簿裡容易認出的一處背景。」
- 畫面依 1982 年原照 50% 疊圖校準阿里山「永結同心」天然愛心古木樹幹、盤結樹根、「永結同心 / FOREVER UNITED IN LOVE」解說木牌、左右綠意草叢與圓木長椅，以及坐在木椅上的哥哥、弟弟（待機時保留轉頭看爸爸的眼神）、戴眼鏡的爸爸與笑著站在正後方的媽媽；點一下後面的大樹樹幹（或按 Enter／Space），會陸續跑出 6 隻微光歪頭的《魔法公主》木精靈、4 隻飛舞唱歌冒音符的小鳥、2 隻抱著橡果搖大尾巴的松鼠，以及 3 隻從左右草叢探出頭抖耳朵的小兔子，冒出頭時一家四口全都轉回正面瞇眼哈哈大笑，約 6.55 秒後自動復原，夜間模式搭配林間彎月、微亮螢火蟲與發光木精靈。
- 本機預覽與正式站皆已驗證 12 月 22 日排程與 12 月 21 日回看切換、桌機 1:1 比例與頂部齊平（照片 `451.2×317.0`／動畫 `451.0×316.8`，頂部與上下兩則左右中軸偏差皆 `0.0px`、全透明浮於底紙、故事文案跟隨靜態照片側）、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、林風暫停、模擬手機觸控無水平溢出、日夜同步及減少動態模式，正式站零主控台錯誤；並比對正式站 `index.html`、`story-animations.js` 與 `alishan-spirits.html` 的 SHA-256，均與發布提交相符。
- [12 月 22 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1982-3&preview=1#story-chapters) · [發布提交 09d6039](https://github.com/0xImwhatIm/chen-memorial/commit/09d60397699d9d1fa72f6677e362054ba4891861) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/50818452018)

### 2026-12-21｜12 月 21 日故事〈同一片海岸〉

- 發布《同一片海岸》1987 年海邊礁石與海龍王互動線稿（`assets/rest-scene/coast-dragon.html`），綁定照片 `1987-1c7bb0c9470c-3`（透過 `story-animations.js?v=42` 傳入 `pairedRatio: 1180 / 824`），隨台灣時間 12 月 21 日的一般每日故事出現（同日另一則為〈花園小徑〉），故事說明維持「孩子站到前排，大人靠在礁石邊。這張和同冊的海邊照一樣有藍色的海，留下的站位各自不同。」
- 畫面依 1987 年原照 50% 疊圖校準藍綠色海岸線、左右砂岩礁石與草叢、左邊戴眼鏡穿灰白 `Wolsey` 上衣與白褲坐在礁石上的爸爸、右邊穿淡黃襯衫抱著小朋友的媽媽，以及穿藍白格紋衣與牛仔褲、右手往後舉在爸爸左肩後方比 ✌️（保留連貫藍白格紋右袖）且左手也比 ✌️ 的小男孩；點一下後面的海洋（或按 Enter／Space），浪花濺起並冒出頭戴金冠、長著龍角與飄逸金鬚、托著發光龍珠的海龍王，爸爸、媽媽與小朋友三個人一起回頭觀看，海龍王潛回海浪後三人轉回正面瞇眼哈哈大笑，雙手 ✌️ 跟著開心搖擺，約 6.75 秒後自動復原，夜間模式搭配彎月、星光、海面金波與發光龍珠。
- 本機預覽與正式站皆已驗證 12 月 21 日排程與 12 月 20 日回看切換、桌機 1:1 比例與頂部齊平（照片 `451.2×315.1`／動畫 `451.0×314.9`，頂部與上下兩則左右中軸偏差皆 `0.0px`、全透明浮於底紙、故事文案跟隨靜態照片側）、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、海風暫停、模擬手機觸控無水平溢出、日夜同步及減少動態模式，正式站零主控台錯誤；並比對正式站 `index.html`、`story-animations.js` 與 `coast-dragon.html` 的 SHA-256，均與發布提交相符。
- [12 月 21 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1987-1c7bb0c9470c-3&preview=1#story-chapters) · [發布提交 82b97d9](https://github.com/0xImwhatIm/chen-memorial/commit/82b97d92064b170bbed8c805001edcca3ca2f2c9) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/50634129371)

### 2026-12-19｜12 月 20 日故事〈房間的一角〉

- 發布《房間的一角》1979 年室內衣櫃與漂亮洋裝互動線稿（`assets/rest-scene/room-dresses.html`），綁定照片 `1979-1`（透過 `story-animations.js?v=41` 傳入 `pairedRatio: 1176 / 837`），隨台灣時間 12 月 20 日的一般每日故事出現（同日另一則為〈桌邊的兩個人〉），並將故事說明更新為「木紋衣櫃與深色櫃門前掛滿漂亮的洋裝與上衣，年輕的媽媽手扶著白色手提包坐在房裡微笑。這張 1979 年的室內照留下了她，也留下了那時日常裡溫柔的一小角。」
- 畫面依 1979 年原照 50% 疊圖校準復古木紋雙門衣櫃、深色大衣櫃與前景桌邊，以及穿著白色格紋無袖 V 領洋裝、配戴細金墜鍊並手扶米白手提包的年輕媽媽，並在左右櫃門與衣架上掛滿 8 件碎花、淡紫、水藍、奶油百褶與粉紅印花洋裝；點一下掛著的衣服（或按 Enter／Space），柔和微風吹起讓 8 件漂亮衣服輕柔飄來飄去，媽媽也會轉頭看著飄動的洋裝瞇眼笑呵呵，約 6.2 秒後自動復原，夜間模式則呈現柔和臥室暖燈光暈。
- 本機預覽與正式站皆已驗證 12 月 20 日排程與 12 月 19 日回看切換、桌機 1:1 比例與頂部齊平（照片 `451.2×321.1`／動畫 `451.0×321.0`，頂部與上下兩則左右中軸偏差皆 `0.0px`、全透明浮於底紙、故事文案跟隨靜態照片側）、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、微風暫停、模擬手機觸控無水平溢出、日夜同步及減少動態模式，正式站零錯誤；並比對正式站 `index.html`、`story-animations.js` 與 `room-dresses.html` 的 SHA-256，均與發布提交相符。
- [12 月 20 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1979-1&preview=1#story-chapters) · [發布提交 7edd3e8](https://github.com/0xImwhatIm/chen-memorial/commit/7edd3e83e81c1bedea0cada668861524f9f52138) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/50503588739)

### 2026-12-19｜12 月 19 日故事〈棚下看水〉

- 發布《棚下看水》1982 年湖畔遊船互動線稿（`assets/rest-scene/lake-carp.html`），綁定照片 `1982-cc90dfb344c2-4`（透過 `story-animations.js?v=40` 傳入 `pairedRatio: 830 / 1179`），隨台灣時間 12 月 19 日的一般每日故事出現（同日另一則為〈門前的兩個人〉），並將故事說明更新為「遊船橘色遮陽棚下，媽媽戴著墨鏡愜意倚在欄杆邊，兩個小朋友並肩站在甲板前方看著波光粼粼的湖面與遠山，把那趟湖畔出遊的自在笑聲一併留了下來。」
- 畫面依 1982 年原照 50% 疊圖校準橘色波浪遊船遮陽棚、船柱與繫船樁、不鏽鋼與白色甲板欄杆、隨微風擺動的酒紅色摺疊傘、湖面波紋與遠處山峰，以及戴圓墨鏡穿條紋洋裝倚坐欄杆的媽媽，和站在前方的哥哥與弟弟；點一下後面的湖水（或按 Enter／Space），湖面會濺起水花與漣漪並躍出一隻帶著金色皇冠背鰭與長鬚的大鯉魚王在空中翻躍落水，兩個小朋友連忙轉頭回頭觀看，接著媽媽與兩位小朋友三個人一起開心瞇眼哈哈大笑，約 6.2 秒後自動復原，夜間模式亦搭配彎月、星光與湖面金波。
- 本機預覽與正式站皆已驗證 12 月 19 日排程與 12 月 18 日回看切換、桌機 1:1 比例與頂部齊平（照片 `337.9×480.0`／動畫 `338.0×480.1`，頂部與上下兩則左右中軸偏差皆 `0.0px`、全透明浮於底紙、故事文案跟隨靜態照片側）、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、微風暫停、模擬手機觸控無水平溢出、日夜同步及減少動態模式，正式站零錯誤；並比對正式站 `index.html`、`story-animations.js` 與 `lake-carp.html` 的 SHA-256，均與發布提交相符。
- [12 月 19 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1982-cc90dfb344c2-4&preview=1#story-chapters) · [發布提交 b0c91d4](https://github.com/0xImwhatIm/chen-memorial/commit/b0c91d4cba49855f95d2943aa30be4d161e90de2) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/50500754864)

### 2026-12-17｜12 月 18 日故事〈靠近一點拍張照〉

- 發布《靠近一點拍張照》1984 年生日蛋糕夫妻合照互動線稿（`assets/rest-scene/birthday-cake.html`），綁定照片 `1984-444ad54aadac-1`（透過 `story-animations.js?v=39` 傳入 `pairedRatio: 1179 / 795`），隨台灣時間 12 月 18 日的一般每日故事出現（同日另一則為〈熱鬧的室內合照〉），並將原說明誤判的「桌面映出一塊亮光」更正為「家裡的藤椅與復古壁紙前，爸爸和媽媽頭靠著頭，在插滿蠟燭的白色奶油生日蛋糕後方留下甜蜜合影；左邊牆上還貼著小朋友的蠟筆畫，把那年的日常與祝福都收進了畫面裡。」
- 畫面依 1984 年原照 50% 疊圖校準家裡復古幾何壁紙、木質編織藤椅、前景玻璃藤桌與左牆四張小朋友手繪蠟筆畫，以及頭靠著頭的媽媽（已依審閱柔化頭頸銜接與連續蓬鬆捲髮輪廓，附細金墜鍊）與爸爸、前方插滿十支彩色蠟燭的白色奶油蛋糕；共包含三項獨立點擊互動：（1）點蠟燭讓十支火苗依序點燃並維持暖光搖曳、（2）點蛋糕讓兩人前傾一起吹熄蠟燭飄出輕煙，接著開心地瞇眼微笑並在頭肩周圍飄起 9 顆愛心、（3）點左後方牆上的兒童蠟筆畫會亮起金光並平滑放大展示。
- 本機預覽與正式站皆已驗證 12 月 18 日排程與 12 月 17 日回看切換、桌機 1:1 比例與頂部齊平（照片 `451.2×304.2`／動畫 `451.0×304.1`，頂部與上下兩則左右中軸偏差皆 `0.0px`、全透明浮於底紙、故事文案跟隨靜態照片側）、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、微動暫停、模擬手機觸控無水平溢出、日夜同步及減少動態模式，正式站零錯誤；並比對正式站 `index.html`、`story-animations.js` 與 `birthday-cake.html` 的 SHA-256，均與發布提交相符。
- [12 月 18 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1984-444ad54aadac-1&preview=1#story-chapters) · [發布提交 20b9f8c](https://github.com/0xImwhatIm/chen-memorial/commit/20b9f8c31d9fd787ea06c9cf331966f3c87ccd5d) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/50063677221)

### 2026-12-16｜12 月 17 日故事〈倫敦橋上的兩人〉

- 發布《倫敦橋上的兩人》倫敦橋與泰晤士河互動線稿（`assets/rest-scene/london-couple.html`），綁定照片 `1993-87562d34659e-7`（透過 `story-animations.js?v=38` 傳入 `pairedRatio: 1172 / 794`），隨台灣時間 12 月 17 日的一般每日故事出現（同日另一則為〈那年的家族合影〉），並依家屬確認將標題與說明自原「兩人站在欄杆邊」更新為「倫敦橋上的兩人」與「倫敦橋與泰晤士河畔，媽媽穿著桃紅外套，和爸爸並肩站在藍白雕花欄杆前。遠處的河岸建築與水波，把那趟英國旅途的風景一併留住。」
- 畫面依 1993 年原照 50% 疊圖校準倫敦橋藍白哥德式雕花欄杆、紅色拱門徽章、右側白色吊橋柱與泰晤士河波光、左側 Tower Thistle Hotel（含招牌與夜間暖黃窗燈）、河畔綠樹、三支飄動旗桿，以及戴白框墨鏡穿桃紅連帽外套與粉紅百褶裙的媽媽和戴眼鏡穿深色針織開襟外套的爸爸；點一下兩人（或按 Enter／Space），背後會冒出 11 面隨風飄揚的英國小國旗與柔和星芒，同時爸爸與媽媽轉頭相視而笑，約 6.2 秒後自動復原。
- 本機預覽與正式站皆已驗證 12 月 17 日排程與 12 月 16 日回看切換、桌機 1:1 比例與頂部齊平（照片 `451.2×305.7`／動畫 `451.0×305.5`，頂部與上下兩則左右中軸偏差皆 `0.0px`、全透明浮於底紙、故事文案跟隨靜態照片側）、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、微風暫停、模擬手機觸控無水平溢出、日夜同步及減少動態模式，正式站零應用程式錯誤；並比對正式站 `index.html`、`story-animations.js` 與 `london-couple.html` 的 SHA-256，均與發布提交相符。
- [12 月 17 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1993-87562d34659e-7&preview=1#story-chapters) · [發布提交 a05e628](https://github.com/0xImwhatIm/chen-memorial/commit/a05e628a90dc3b326ff8d4b7a6d972a02864e8f4) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/49809149994)

### 2026-12-15｜12 月 16 日故事〈屋簷下歇一會兒〉

- 發布《屋簷下歇一會兒》關子嶺屋簷下互動線稿（`assets/rest-scene/eaves-blessing.html`），綁定照片 `1977-47993fd58e71-4`（透過 `story-animations.js?v=37` 傳入 `pairedRatio: 850 / 1181`），隨台灣時間 12 月 16 日的一般每日故事出現（同日另一則為〈瀑布旁的身影〉；12/11–12/16 生日季期間可從生日頁切回一般故事或以 `birthday=off` 觀看），並依家屬回饋微調故事說明為「關子嶺屋簷下，媽媽倚在門旁，爸爸抱著小嬰兒坐在藤椅上。門柱、牆面和藤椅圍出一角空間，留下了相簿裡這張安靜溫暖的合照。」
- 畫面依 1977 年原照 50% 疊圖校準石磚門柱、深木屋簷、懸垂竹葉、白木門框、高背旋轉藤椅與地板雙人拖鞋，以及倚在門旁微笑的媽媽、坐在藤椅上懷抱小嬰兒的爸爸、前景竹竿、開花植株與層疊蕨葉；點一下爸爸懷裡的小嬰兒，小嬰兒會先開心地咯咯笑、手舞足蹈，接著四位可愛小天使與四隻小鳥飛來繞行祝賀這個新生命，爸爸與媽媽也跟著開心地笑呵呵，約 6.5 秒後自動復原，夜間模式亦搭配柔光廊燈、彎月與星空。
- 本機預覽與正式站皆已驗證 12 月 16 日排程與 12 月 15 日回看切換、桌機 1:1 比例與頂部齊平（照片 `345.5×480.0`／動畫 `345.0×479.3`，頂部與上下兩則左右中軸偏差皆 `0.0px`、全透明浮於底紙、故事文案跟隨靜態照片側）、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、微風暫停、模擬手機觸控無水平溢出、日夜同步及減少動態模式，正式站零主控台錯誤；並比對正式站 `index.html`、`story-animations.js` 與 `eaves-blessing.html` 的 SHA-256，均與發布提交相符。
- [12 月 16 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1977-47993fd58e71-4&preview=1&birthday=off#story-chapters) · [發布提交 a669fd3](https://github.com/0xImwhatIm/chen-memorial/commit/a669fd3ea21d9c4dedbe763f9c572a75cae02e01) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/49559241572)

### 2026-12-14｜12 月 15 日故事〈石板屋前的淺藍洋裝〉

- 發布《石板屋前的淺藍洋裝》原住民石板屋互動線稿（`assets/rest-scene/totem-house.html`），綁定照片 `1986-f7e82cd819a3-2`（透過 `story-animations.js?v=36` 傳入 `pairedRatio: 1168 / 820`），隨台灣時間 12 月 15 日的一般每日故事出現（同日另一則為〈把海放在身後〉；12/11–12/16 生日季期間可從生日頁切回一般故事或以 `birthday=off` 觀看），並依原照實景將標題與說明自原「水邊的一身淺藍」更正為「石板屋前的淺藍洋裝」與石板屋、茅草屋簷及原住民圖騰敘述。
- 畫面依 1986 年原照 50% 疊圖校準茅草屋簷、圓木柱、矮灌木、層疊石板柱、石板地面與穿淺藍蕾絲邊短袖洋裝坐著的媽媽（含白玉手鐲、手錶、垂掛墨鏡及依原照局部放大修畫的自然舒展左手手掌），並將原本在暗處不易辨識的牆面雕紋以清晰象牙白、淡金與赤陶線條重繪為橫向百步蛇菱紋飾帶、太陽紋、雙百步蛇紋、四眼木雕與百步蛇陶壺圖騰；點一下畫面後，後方原住民圖騰會柔和亮起並飄出金色微光，媽媽也會露出溫柔微笑，約 5.7 秒後自動復原（依審閱移除地上斑紋，維持乾淨石板地）。
- 本機預覽與正式站皆已驗證 12 月 15 日排程與 12 月 14 日回看切換、桌機 1:1 比例與頂部齊平（照片 `451.2×316.8`／動畫 `451.0×316.6`，上下兩則左右中軸偏差 `0.0px`、全透明浮於底紙、故事文案跟隨靜態照片側）、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、微風暫停、模擬手機觸控無水平溢出、日夜同步及減少動態模式，正式站零主控台錯誤；並比對正式站 `index.html`、`story-animations.js` 與 `totem-house.html` 的 SHA-256，均與發布提交相符。
- [12 月 15 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1986-f7e82cd819a3-2&preview=1&birthday=off#story-chapters) · [發布提交 4e28a06](https://github.com/0xImwhatIm/chen-memorial/commit/4e28a06b0053c5bb92cdfa724035719efb857ccf) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/49303089048)

### 2026-12-14｜「塔位與牌位」專區加入淡金色藤紋畫框線稿動畫與去背淡化骨灰罈背景

- 依家屬需求升級「查看塔位與牌位」（`#memorial-locations`）專區視覺呈現：
  1. **淡金色藤紋畫框線稿動畫**（`assets/rest-scene/memorial-vine-frame.js?v=1`）：沿著媽媽橢圓肖像照邊框以手繪線稿動態長出淡金色雙主藤、交織副藤、細捲藤鬚、對稱嫩葉與五瓣櫻花，於點入或直達 `#memorial-locations` 頁面後自動啟動繪製（重開時重新生長；啟用「減少動態效果」時立即顯示完整金色藤框），日／夜模式自動切換典雅香檳金與微光柔金。
  2. **去背骨灰罈淡化背景**（`assets/locations/urn-cutout.webp`，`544×750`）：從塔位實景照單獨精準去背切出黑花崗骨灰罈（移除原 `columbarium-niche.webp`），以柔邊漸淡遮罩搭配日間 `multiply`、夜間 `screen` 混合模式融入頁面背景，同時完整保留原本的紙質底紋，不干擾前景塔位文字與媽媽肖像。
- 本機預覽與正式站皆已驗證桌機（`1280×900`）與模擬手機（`390×844`）日／夜模式、紙紋底圖保留、進頁自動繪製觸發、減少動態模式、`#memorial-locations` 直達連結、置中對齊、無水平溢出及點圖放大回焦正常，正式站零主控台錯誤；並比對正式站 `index.html`、`memorial-vine-frame.js`、`urn-cutout.webp` 與 `urn-portrait.webp` 的 SHA-256，均與發布提交相符。
- [塔位與牌位專區](https://0ximwhatim.github.io/chen-memorial/?view=story&birthday=off#memorial-locations) · [發布提交 efc44bd](https://github.com/0xImwhatIm/chen-memorial/commit/efc44bd1042c344e29e0bc1e2676374db7540242) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/49124164756)

### 2026-12-13｜於「塔位與牌位」專區補上媽媽肖像與塔位照片

- 於「查看塔位與牌位」（`#memorial-locations`）專區新增兩張實拍照片，皆以 WebP 優化（去除 EXIF）並直接浮於網站日／夜紙紋底圖上方，無色塊或卡片外框：
  1. `assets/locations/urn-portrait.webp`（`920×1094`）：將骨灰罐上的媽媽橢圓肖像照精準去背為透明背景橢圓，陰影沿橢圓輪廓自然浮於紙面。
  2. `assets/locations/columbarium-niche.webp`（`1110×1474`）：富貴南山五樓愛區塔位與黑花崗骨灰罐實景照。
- 桌機版兩張照片等高並排置中於塔位／牌位文字下方（`h = 324px`、頂底齊平），手機版（`390×844`）垂直置中堆疊且無水平溢出；兩張照片皆可點按或以鍵盤開啟既有 `#photo-viewer` 放大檢視，關閉後焦點回到原按鈕且維持專區開啟。
- 本機預覽與正式站皆已驗證日／夜模式、特大字級、直達連結（`#memorial-locations`）、手機與桌機置中／等高對齊、透明底紙浮出效果及放大檢視互動，正式站零主控台錯誤；亦比對正式站 `index.html`、`urn-portrait.webp` 與 `columbarium-niche.webp` 的 SHA-256，均與發布提交相符。
- [塔位與牌位專區](https://0ximwhatim.github.io/chen-memorial/?view=story&birthday=off#memorial-locations) · [發布提交 a106b1b](https://github.com/0xImwhatIm/chen-memorial/commit/a106b1b5a462339fdfd8b0cbea1ad58c34f3206c) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/49122703494)

### 2026-12-13｜移除晉塔後已結束的「佛堂暫厝」欄位

- 12 月 6 日晉塔儀式已圓滿完成，依家屬確認自「重要日期與交通」區塊移除原「佛堂暫厝」（龍巖民權會館佛堂）欄位；既有四場歷史行程卡片（含「12/6 晉塔（已完成）」）與頁首「查看塔位與牌位」彈窗維持保留。
- 本機預覽與正式站皆已驗證故事版與追思版的桌機與模擬手機版（`390×844`）、日／夜切換、四場行程展開與「查看塔位與牌位」彈窗操作正常、無水平溢出且頁面不再出現「佛堂暫厝」字樣；亦比對正式站 `index.html` 的 SHA-256（`baad274e...`），與發布提交相符。
- [追思版行程區](https://0ximwhatim.github.io/chen-memorial/?view=editorial#dates) · [故事版](https://0ximwhatim.github.io/chen-memorial/?view=story&birthday=off#dates) · [發布提交 25eb6e5](https://github.com/0xImwhatIm/chen-memorial/commit/25eb6e54f6b521755fb7f5004969d7d69fd09c43) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/49121494011)

### 2026-12-13｜統一配對故事頁上下兩則的跨欄視覺平衡

- 凡 `#story-book` 包含配對動畫章節（2026-12-12 起的新版互動故事），桌機版上下兩則 `.chapter` 皆改以對稱雙欄（`minmax(0, 1fr) minmax(0, 1fr)` 與相同欄距 `clamp(1.5rem, 4.5vw, 4rem)`）排版，並透過 `.story-book:has(> .chapter > .chapter-animation)` 與 `story-animations.js?v=35` 同步維護的 `data-has-paired`（供 `@supports not selector(:has(*))` 降級）套用至整頁；未配對的另一則故事文字欄同步置中對齊於同欄（`min(100%, 22rem)`），使上則與下則的照片、動畫與文字共用同一組左右視覺中軸線（`cx = 225.6px`／`734.4px`），不影響 12/11 以前未配對頁面的既有版面。
- 本機預覽與正式站皆已驗證 12/12〈花束的顏色〉、12/13〈窗邊的親子時光〉與 12/14〈關子嶺別墅前的合照〉的上下欄中軸對齊（左右偏差均在 `0.2px` 內，照片與動畫高度誤差在 `0.5px` 內）、12/11 非配對頁無回歸、桌機日／夜模式與模擬手機單欄無溢出，並重測滑鼠、鍵盤、觸控與減少動態模式；亦比對正式站 `index.html` 與 `story-animations.js` 的 SHA-256，均與發布提交相符。此項跨欄視覺平衡規範已同步補入專案 `SKILL.md`、`AGENTS.md` 與私人備份庫。
- [12 月 12 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=grad-2&preview=1&birthday=off#story-chapters) · [12 月 13 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1977-47993fd58e71-1&preview=1&birthday=off#story-chapters) · [12 月 14 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1977-47993fd58e71-3&preview=1&birthday=off#story-chapters) · [發布提交 ee358f1](https://github.com/0xImwhatIm/chen-memorial/commit/ee358f1deeb657e89b693a7c9f2dc0e6486038cc) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/49119248212)

### 2026-12-13｜12 月 14 日故事〈關子嶺別墅前的合照〉

- 發布《關子嶺別墅前的合照》山間別墅庭園互動線稿，綁定照片 `1977-47993fd58e71-3`，隨台灣時間 12 月 14 日的一般每日故事出現（同日另一則為〈廣場上的雕像〉；12/11–12/16 生日季期間可從生日頁切回一般故事或以 `birthday=off` 觀看），並依家屬確認將故事標題與說明更新為「關子嶺別墅前的合照」與爸爸、媽媽、孩子同框的敘述。畫面重現關子嶺斜屋頂別墅、石板小徑、豐富盛開的花草庭園與後方層疊遠山；點一下媽媽懷裡的小嬰兒，他會開心地高舉雙手揮動、笑成彎眼，爸爸和媽媽隨即轉頭相視一笑，身旁飄起微光與花瓣，約 5.6 秒後自動復原。
- 製作過程依原照放大疊圖與家屬區網實機審閱補齊媽媽身下的石墩與翹腳坐姿、修正爸爸頭頸接點與收窄左肩比例，並將配對排版三原則（照片與動畫 `pairedRatio` 等高對齊、透明浮於網頁底紙無色塊、故事文字跟隨靜態照片側）寫入 `line-art-animation` 技能檔與專案指令並同步至私人備份庫。本機預覽與正式站皆已驗證 12 月 14 日排程與 12 月 13 日回看切換、桌機比例對齊（照片 `350×480`／動畫 `350×481`、全透明底紙）、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、微風暫停、模擬手機觸控、日夜同步（含夜間暖窗與山頭彎月）及減少動態模式；並比對正式站首頁、掛載程式與動畫檔的 SHA-256，均與發布提交相符。
- [12 月 14 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1977-47993fd58e71-3&preview=1&birthday=off#story-chapters) · [發布提交 68d9350](https://github.com/0xImwhatIm/chen-memorial/commit/68d935056a2cd7783fb7d1fc409450fd02196235) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/49117080205)

### 2026-12-13｜調整 12 月 12 日與 12 月 13 日故事動畫排版比例與底紙透明呈現

- 依家屬審閱確立每日故事配對版面原則並套用至 12 月 12 日〈花束的顏色〉（`grad-2`）與 12 月 13 日〈窗邊的親子時光〉（`1977-47993fd58e71-1`）：
  1. **照片與動畫等比例平衡**：透過 `story-animations.js`（`?v=33`）傳入 `pairedRatio` 並在 `index.html` 以 CSS Grid 與 `:has()`（附 `@supports not selector(:has(*))` 降級）鎖定兩側高度與頂部齊平，使照片與動畫呈現 1:1 視覺比例（桌機實測 12/12 皆為 `315×480`、12/13 皆為 `347×480`）。
  2. **漂浮於網頁底紙上方**：移除 `grad-bouquet.html?v=2` 與 `rocking-chair.html?v=2` 在嵌入模式下的 `figure`／`figcaption`／`#scene` 色塊底背景，日間模式同步透出網頁底紙紋理，夜間模式則維持夜空與柔光字色。
  3. **故事敘述跟隨靜態照片側**：年份、標題、說明文字與「到相簿看這張照片」連結改排於靜態照片下方同側，動畫與互動提示獨立成側並維持雙則左右交錯節奏。
- 本機預覽與正式站皆已驗證 12/12 與 12/13 的桌機日／夜版面、雙向排程回看、滑鼠／鍵盤／手機觸控互動、無水平溢出及減少動態模式，並比對正式站首頁、掛載程式與兩支動畫檔的 SHA-256，均與發布提交相符。
- [12 月 12 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=grad-2&preview=1&birthday=off#story-chapters) · [12 月 13 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1977-47993fd58e71-1&preview=1&birthday=off#story-chapters) · [發布提交 e5fb027](https://github.com/0xImwhatIm/chen-memorial/commit/e5fb027a33488b9249218545dc08c57fea8a2bf2) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/48994075598)

### 2026-12-12｜12 月 13 日故事〈窗邊的親子時光〉

- 發布《窗邊的親子時光》木搖椅哄睡與生日祝福互動線稿，綁定照片 `1977-47993fd58e71-1`，隨台灣時間 12 月 13 日（媽媽生日當天）的一般每日故事出現（同日另一則為〈沿著木欄遠望〉；12/11–12/16 生日季期間可從生日頁切回一般故事或以 `birthday=off` 觀看）。木頭搖椅連同媽媽與懷裡的小哥哥輕柔搖晃，復古花布窗簾微動，窗邊飄出三顆搖籃曲音符；點一下小嬰兒後他會咯咯咯地開心大笑、晃動手腳，媽媽跟著露出溫柔微笑，窗邊亮處隨即浮現「生日快樂」四個字與金色星芒（夜間模式窗外換為彎月星空），約 6.4 秒後自動回到搖晃哄睡。
- 製作過程先以原照座標網格與 50% 疊圖校準整體構圖，並依家屬區網實機審閱修正媽媽的頭頸與領口接點（改為頸心純旋轉、修順下顎與髮緣）、補齊搖椅完整四支車枳椅腳、橫撐與前後雙搖木結構，以及移除日間誤顯示的月亮圖層。本機預覽與正式站皆已驗證 12 月 13 日排程與 12 月 12 日回看切換、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、搖椅暫停控制、模擬手機觸控、日夜同步、動畫框高度及減少動態模式。已比對正式站首頁、動畫掛載程式與動畫檔的 SHA-256，均與發布提交相符。
- [12 月 13 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1977-47993fd58e71-1&preview=1&birthday=off#story-chapters) · [發布提交 22f73aa](https://github.com/0xImwhatIm/chen-memorial/commit/22f73aa26c8245bb4fd2e7772bac80e3589ea696) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/48987511922)

### 2026-12-11｜12 月 12 日故事〈花束的顏色〉

- 發布《花束的顏色》大學校園文心蘭與香水百合互動線稿，綁定照片 `grad-2`，隨台灣時間 12 月 12 日的一般每日故事出現（同日另一則為〈山景前的一抹紅〉；12/11–12/16 生日季期間可從生日頁切回一般故事或以 `birthday=off` 觀看）。點擊畫面或花束會吹起微風，花束右側含苞待放的百合緩緩綻放、粉白與金黃花瓣隨風飄揚；點擊媽媽時她會抬起頭對鏡頭溫柔微笑，背後天空浮現「畢業快樂」四個字與微光星點，兩段互動可各自或同時觸發並在結束後自動復原。
- 製作過程依 50% 原照疊圖修順瀏海、頸部線條、大樹樹幹與有機百合花形，並依家屬區網實機審閱將媽媽的笑容調小改柔和，以及修正減少動態模式結束後的按鈕狀態同步。本機預覽與正式站皆已驗證 12 月 12 日排程與 12 月 11 日回看切換、直達預覽連結、桌機雙互動同時觸發與鍵盤（Enter／Space）、微風暫停控制、模擬手機觸控、日夜同步、動畫框高度及減少動態模式。已比對正式站首頁、動畫掛載程式與動畫檔的 SHA-256，均與發布提交相符。
- [12 月 12 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=grad-2&preview=1&birthday=off#story-chapters) · [發布提交 422aeeb](https://github.com/0xImwhatIm/chen-memorial/commit/422aeeb618d6bedb44daa1481e3ac19cb93c7a97) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/48801661107)

### 2026-12-10｜12 月 11 日故事〈庭院裡坐一會兒〉

- 發布《庭院裡坐一會兒》庭院微風、蜜蜂與唱歌小鳥互動線稿，綁定照片 `1977-1`，隨台灣時間 12 月 11 日的一般每日故事出現（同日另一則為〈在街邊合影〉；12/11–12/16 生日季期間可從生日頁切回一般故事或以 `birthday=off` 觀看）。庭院微風帶動紅黃美人蕉、灌木葉影與媽媽的髮尾；點一下左側紅花後兩隻蜜蜂嗡嗡飛出盤旋，接著小鳥從右側樹叢飛上枝頭唱歌並飄出音符，媽媽微微側首露出了溫柔微笑，約 5.8 秒後自動復原。
- 本機預覽（並經家屬手機真機區網確認）與正式站皆已驗證 12 月 11 日排程與 12 月 10 日回看切換、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、微風暫停控制、模擬手機觸控、日夜同步（夜間含小屋暖窗）、動畫框高度及減少動態模式。已比對正式站首頁、動畫掛載程式與動畫檔的 SHA-256，均與發布提交相符。
- [12 月 11 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1977-1&preview=1&birthday=off#story-chapters) · [發布提交 946b6e3](https://github.com/0xImwhatIm/chen-memorial/commit/946b6e35bea190f0433c3bf7b50d57932690152c) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/48566298477)

### 2026-12-09｜12 月 10 日故事〈把孩子抱近一點〉

- 發布《把孩子抱近一點》船艙海風與打盹互動線稿，綁定照片 `1982-5`，隨台灣時間 12 月 10 日的每日故事出現，同日另一則為〈媽媽與江家人〉。海風吹動布幕、海波與媽媽的馬尾，懷裡的弟弟眼皮漸沉；點一下弟弟會靠進懷裡呼呼大睡並在頭上冒出一串泡泡，媽媽看了仰頭哈哈大笑，一旁的哥哥也放下手微笑看著他，約 5.2 秒後自動復原。
- 本機預覽（並經家屬手機真機區網確認）與正式站皆已驗證 12 月 10 日排程與 12 月 9 日回看切換、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、海風暫停控制、模擬手機觸控、日夜同步、動畫框高度及減少動態模式。已比對正式站首頁、動畫掛載程式與動畫檔的 SHA-256，均與發布提交相符。
- [12 月 10 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1982-5&preview=1#story-chapters) · [發布提交 cdd75fc](https://github.com/0xImwhatIm/chen-memorial/commit/cdd75fcc81b62558d90b9fe91fb9499249c88807) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/48319451810)

### 2026-12-09｜12 月 9 日故事〈樹下的親子照〉

- 發布《樹下的親子照》互動線稿，綁定照片 `1984-1`，隨台灣時間 12 月 9 日的每日故事出現，同日另一則為〈廣場上的小小身影〉。點樹幹後樹梢搖晃，毛毛蟲從樹上掉落，媽媽和兩個孩子嚇了一大跳，動作結束後自動復原。
- 本機預覽與正式站皆已驗證 12 月 9 日排程與 12 月 8 日回看切換、直達預覽連結、桌機滑鼠與鍵盤（Enter／Space）、模擬手機觸控、日夜同步、動畫框高度及減少動態模式。已比對正式站首頁、動畫掛載程式與動畫檔的 SHA-256，均與發布提交相符。
- [12 月 9 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1984-1&preview=1#story-chapters) · [發布提交 929e2ea](https://github.com/0xImwhatIm/chen-memorial/commit/929e2eaa2d87cb262c28ada1fb5b284ffbe35fe4) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/48301226079)

### 2026-12-07｜新增塔位與牌位專區

- 首頁在「讀告別式追思文」旁新增「查看塔位與牌位」，使用相同閱讀介面，分列家屬提供的兩筆位置。
- 本機與正式站皆已驗證兩筆位置的文字、日夜模式、桌機鍵盤與焦點返回、模擬手機觸控和特大字級，以及專區直達網址。也重測原有的追思文入口。
- [正式站專區](https://0ximwhatim.github.io/chen-memorial/?view=story#memorial-locations) · [發布提交 65f5163](https://github.com/0xImwhatIm/chen-memorial/commit/65f516323c99f55d818e2ebb3e8f3a9a67f262a3) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/47845127544)

### 2026-12-07｜九重葛動畫與 12 月 6 日追思文字

- 將《九重葛下的姐妹》接到 12 月 8 日〈窗簾旁的室內照〉。點任一位姐妹，藤蔓自左上垂下，九重葛開花後兩人相視一笑。依審閱調整站姿手臂、坐姿頸部與髮尾。
- 在 12 月 6 日〈門廊下的一家人〉的原始全家合照正上方加入家屬提供的台語追思文字，維持原字與標點。
- 本機與正式站皆已驗證 12 月 6 日回看和文字位置、12 月 8 日排程、日夜同步、桌機滑鼠與鍵盤、模擬手機觸控、動畫框高度及減少動態。已比對正式站首頁、動畫掛載程式與動畫檔，均與發布提交相符。
- [12 月 8 日故事](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1976-8&preview=1#story-chapters) · [12 月 6 日回看](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1981-e1e45c6ca0ee-3&preview=1#story-chapters) · [發布提交 dcc9f35](https://github.com/0xImwhatIm/chen-memorial/commit/dcc9f3556cf75c43574117cf7855718dcb88375a) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/47839946393)

### 2026-12-06｜12 月 7 日故事〈路邊的一家人〉

- 《神木下的合影》綁定《路邊的一家人》的照片 `1982-1`。點左側神木會出現白龍與祥雲，點前排哥哥會戴上銀色頭冠和發光眼鏡。依審閱微調哥哥的嘴、媽媽的左嘴角和右臉頰。
- 正式站已驗證 12 月 7 日的故事排程與回看、日夜同步、動畫框高度、桌機滑鼠與鍵盤、模擬手機觸控和減少動態模式。 [正式故事頁](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1982-1&preview=1#story-chapters) · [動畫提交 97150c5](https://github.com/0xImwhatIm/chen-memorial/commit/97150c5cd8030daa07738c0c2fd143e1892b7b76) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/47661959738)

### 2026-12-06｜晉塔完成

- 依家屬確認，12 月 6 日晉塔儀式已圓滿完成。追思版「重要日期與交通」已標示「晉塔（已完成）」。[正式行程](https://0ximwhatim.github.io/chen-memorial/?view=editorial#events)

### 2026-12-05｜12 月 6 日故事〈門廊下的一家人〉

- 發布 1981 年全家福的互動線稿，綁定照片 `1981-e1e45c6ca0ee-3`，與〈窗簾與桌燈〉同日刊出。點前排三個孩子，會分別帶著大人一起笑、舉手或唱歌。依審閱調整人物比例、領口、肩線與手勢。
- 正式站已驗證台灣時間 12 月 6 日排程、前一天與今日切換、桌機滑鼠與鍵盤、模擬手機觸控、減少動態、日夜同步、畫面高度和聲音開關。首頁、動畫掛載程式與動畫檔均與發布提交一致。 [正式故事頁](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1981-e1e45c6ca0ee-3&preview=1#story-chapters) · [動畫提交 7c5ffb5](https://github.com/0xImwhatIm/chen-memorial/commit/7c5ffb534c51fc346144385b890ed69b619ee8e7) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/47539082194)

### 2026-12-04｜12 月 5 日故事〈橋塔前的紅衣〉

- 發布已確認的倫敦塔橋互動線稿，綁定照片 `1993-87562d34659e-6`。點媽媽會向帆船揮手，船上乘客接著回禮。帆船從左下駛入雙塔間的水道，橋面提前抬升，等船尾通過再合攏。白天點橋會升起英國國旗，夜晚會點亮橋墩並映在河面。
- 已在正式頁驗證 12 月 5 日排程、兩則故事的配對、桌機點擊與鍵盤、模擬手機觸控、日夜同步、暫停與減少動態。已比對首頁、動畫掛載程式與動畫檔，均與發布提交相同。[正式故事頁](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1993-87562d34659e-6&preview=1#story-chapters) · [動畫提交 85aa1ae](https://github.com/0xImwhatIm/chen-memorial/commit/85aa1ae1904dbdd133a20b5e373a843c9a197668) · [Pages 部署](https://github.com/0xImwhatIm/chen-memorial/actions/runs/47365572988)

### 2026-12-04｜整理追思網站與線稿動畫的工作指引

- 整理專案的技能索引，補齊每日故事、動畫掛載、日夜模式驗證與 GitHub Pages 發布的操作順序。
- 更新動畫預覽的建置指引，依場景重建對應的獨立 HTML。這次更新屬文件維護，正式網站內容與動畫版本維持原樣。

### 2026-12-03｜12 月 4 日故事〈媽媽與哥哥〉

- 發布〈媽媽與哥哥〉互動線稿。媽媽指著繪本講故事，木櫃上的時鐘每秒走一格，滴答聲可開關。點繪本，六隻小動物從書頁跳出，哥哥接著張嘴笑。
- 依審閱調整媽媽的髮頂、衣領與左側嘴角。支援網站日夜模式、鍵盤、觸控與減少動態設定。[12 月 4 日故事頁](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1979-cd6383a315c2-1&preview=1#story-chapters)

### 2026-12-02｜12 月 3 日故事〈岩壁旁的停留〉

- 發布〈媽媽在太魯閣〉互動線稿。以照片和九曲洞參考圖重畫峽谷岩層、植被與溪流，衣襬和長髮隨風擺動。
- 依審閱微調笑容與鼻尖的對位，手腕延續前臂斜度，手心朝下握住木欄杆。點彩虹可讓獨角獸和小天使飛出來。支援日夜模式、鍵盤、觸控、暫停風與溪流及減少動態設定。[12 月 3 日故事頁](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1992-40a5ad9dcbdb-1&preview=1#story-chapters)

### 2026-12-02｜12 月 2 日故事〈帽簷下的笑容〉

- 加入〈媽媽在巴黎〉互動線稿。點背景依序從 1993 年照片中的塞納河畔回到 1900 年奧賽車站、1855 年奧賽宮、1791 年協和橋，再回到 1993 年。媽媽在切換年代時留在原位。
- 依照片調整墨鏡、鼻尖與唇珠的對位，畫出左手輕捏衣領、右手扶在臉旁的姿勢。支援網站日夜模式、鍵盤、觸控、暫停河面動態與減少動態設定。[12 月 2 日故事頁](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1993-87562d34659e-8&preview=1#story-chapters)

- 上線經確認的人像修正版。墨鏡鼻橋貼合鼻樑，鼻尖、人中與唇珠對齊，左手拇指自然彎曲捏住衣領。

### 2026-11-30｜12 月 1 日故事〈門口的全家福〉

- 〈門口的家人〉以原照繪製媽媽、外曾祖母與在旁推小汽車的孩子。依審閱調整媽媽的前額髮量、上身位置與右臂長度，兩手在外曾祖母身側交握。
- 點媽媽會親外曾祖母的臉頰，兩人接著一起笑。動畫支援網站日夜模式、鍵盤、觸控、暫停推車與減少動態設定。[12 月 1 日故事頁](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1982-4&preview=1#story-chapters)

### 2026-11-30｜告別式完成後更新探訪資訊

- 移除出殯前的大眾位探訪區塊、導航連結及頭七場次中的探訪提示。告別式已完成的公告與晉塔行程仍可於網站查看。

### 2026-11-29｜11 月 30 日故事〈走進窄街〉

- 《媽媽在佛羅倫斯》已發布。依原照修正臉型、墨鏡角度與指尖位置，補畫左側拱廊、托架和鐵欄杆，以及右側粗石牆、窗框和店門。插畫採無框呈現，保留清楚的邊緣線條。[正式版提交](https://github.com/0xImwhatIm/chen-memorial/commit/9011bc4cef0c774189b55b8a2140ee4627f6d35b)
- 正式站已驗證日夜模式、桌面與手機點按、1993 → 1893 → 1493 → 1993，以及同頁追思文入口。[11 月 30 日故事頁](https://0ximwhatim.github.io/chen-memorial/?view=story&storyPhoto=1993-87562d34659e-3&preview=1#story-chapters)

### 2026-11-29｜11 月 30 日告別式追思文

- 親友可從首頁的「讀告別式追思文」開啟全畫面閱讀。沿用全站日夜紙紋與字級，淡入的文字帶有柔和陰影。
- 依家屬 Word 原稿保留 13 段正文與 6 個手動換行，按語句及螢幕寬度逐行播放，結尾停在最後一句。可暫停、前後翻行、重播或閱讀全文。
- 已於正式站逐字驗證完整播放。桌面一般字級約 6 分 22 秒播到最後一句。[追思文入口](https://0ximwhatim.github.io/chen-memorial/?view=story#tribute-open)

### 2026-11-29｜〈樹蔭下的欄杆〉河岸線稿動畫

- 11 月 29 日故事的第二張照片 `1976-4` 加入互動線稿。媽媽坐在岸邊，髮尾與裙擺隨風，成束的松針沿枝端交疊，河水向前流。松樹的姿態以原照為準，針葉與枝梢參考 [Arnold Arboretum 的黑松照片](https://arboretum.harvard.edu/plant-bios/japanese-black-pine/)。
- 點松樹後，小松鼠抱著松果探頭，媽媽才露出笑容。松鼠退回樹後，表情回到初始畫面。支援日夜配色、觸控、鍵盤、暫停與減少動態模式。
- 驗證當日顯示、舊故事回看、日夜配色、手機版面及互動。紙蓮花動畫仍可觸發，測試寫入由本機攔截。
- 夜間場景加入月亮、柔光和會流動的水面倒影，沿用網站的「夜間模式」。松鼠與笑容的動作在日夜都可觸發。

### 2026-11-27｜投票通知單、餵奶動畫完整版與紙蓮花驗證

- 台灣時間 2026 年 11 月 28 日顯示投票提醒與裁邊、遮蔽個人資料的通知單。提醒、通知單和姓名同中線，通知單使用與相簿相同的紙上陰影，可點開放大。
- 〈媽媽懷裡的孩子〉以線稿呈現哼歌、搖晃與吸奶。點寶寶後，奶瓶移開，接著是打嗝、笑聲和媽媽低頭微笑，最後恢復餵奶。音效手動開啟，支援觸控、鍵盤與減少動態模式。
- 紙蓮花維持既有共享計數。以模擬成功和失敗回應驗證七瓣動畫、成功提示、淡出與減少動態模式，測試請求由本機攔截。

- 2026-11-27｜2026 年 11 月 28 日投票提醒於台灣時間 00:00 顯示，隔日 00:00 自動收起。〈媽媽懷裡的孩子〉加入依照片繪製的藤椅餵奶線稿，綁定相片 `1977-47993fd58e71-2`，隨 11 月 28 日的每日故事首次出現。畫面可見時輕晃一次，減少動態模式顯示靜態畫面。

- 2026-11-26｜〈雕像下的旅人〉加入羅馬納沃納廣場四河噴泉互動。點中央白馬後，左側河神灑出硬幣，白馬和媽媽回望右後方，右側多瑙河神輕輕後仰再坐穩。隨 11 月 27 日每日故事登場。

- 2026-11-25｜〈遠山入鏡〉加入山霧與白龍互動，綁定照片 `1985-3`。媽媽維持原照抱臂姿勢，點霧可看白龍與祥雲，再點一次恢復。

- 2026-11-24｜回看每日故事改用手繪線條小飛機與小火箭。小飛機向左飛離後緩緩翻回前一天，小火箭只在舊故事出現，向右上飛回今日。支援鍵盤與減少動態效果。

### 2026-11-24｜榻榻米故事｜小玲的玩具車

- 小玲握著玩具車輕輕前後推。點她後，小車會離手，沿榻榻米滑向媽媽。
- 已用日間預覽實測來回推車、放手和小車停下的位置。[動畫實作提交](https://github.com/0xImwhatIm/chen-memorial/commit/0e57d9eda76f8cbd8aa64e8808624131b80cdbf4)

### 2026-11-23｜紙蓮花線條動畫

- 成功送出後，按鈕上方依序畫出七瓣蓮花，停留片刻再淡出。啟用「減少動態效果」時保留送出提示。
- 以本機模擬資料驗證成功、失敗、連續送出計數與淡出後的清除。
- [動畫實作提交](https://github.com/0xImwhatIm/chen-memorial/commit/441a317addc2e2fefede152730bebede1c9307b3)

## 來源

- 版型參考 [HTML5 UP Story](https://html5up.net/story)
- 配樂 [Reverie — Scott Buckley](https://www.scottbuckley.com.au/library/reverie/)，以 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 授權，網頁使用重新編碼的 MP3。
- 技術文件 [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)

