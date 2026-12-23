/* Lightweight progressive-enhancement i18n switcher for TideWhale static pages.
 * Default HTML is baked in English so crawlers and App Store reviewers always see
 * complete content without requiring JavaScript execution.
 */
(() => {
  const TRANSLATIONS = {
    ja: {
      "common.skip": "本文へスキップ",
      "nav.home": "概要",
      "nav.privacy": "プライバシーポリシー",
      "nav.support": "サポート",
      "home.eyebrow": "ネイティブ macOS アプリ · Apple Silicon 対応",
      "home.title": "オンデバイス完結のプライベート発話コーチ & 音声ノート",
      "home.lead":
        "プレゼン練習、アイデアの音声メモ、文字起こしをすべて Mac 上のオフライン環境で完結。Mac 内蔵マイク・カメラだけで単体動作し、アカウント登録・サブスクリプション・開発者向けテレメトリは一切不要です。",
      "home.ctaSupport": "サポート・セットアップガイド",
      "home.ctaPrivacy": "プライバシーポリシーを読む",
      "home.ctaIssues": "不具合・要望を報告",
      "home.featuresTitle": "集中とローカルファーストなプライバシー設計",
      "home.feat1Title": "AVFoundation ネイティブ発話コーチ",
      "home.feat1Body":
        "Mac のカメラとマイクでミラー映像を録画し、字幕や発話リズムを確認しながらローカル MP4 として書き出せます。",
      "home.feat2Title": "完全オンデバイス音声認識",
      "home.feat2Body":
        "アプリに同梱されたローカル音声推論エンジンで文字起こしを実行。音声データやテキストが開発者サーバーへ送信されることはありません。",
      "home.feat3Title": "ローカル保管 & 任意の AI レビュー",
      "home.feat3Body":
        "完全オフライン、または Mac 上のローカル Ollama (127.0.0.1) で動作します。外部の OpenAI 互換 API キーを設定した場合のみ、送信前に接続先ホストへの明示的な同意を確認します。",
      "home.feat4Title": "Mac 単体で完結、専用デスク端末にも自動対応",
      "home.feat4Body":
        "すべての発話コーチ・音声ノート機能は Mac 単体で利用できます。任意の TideWhale コンパニオン端末を USB 接続すると、Hardware タブが自動で表示されます。",
      "home.reqTitle": "動作環境",
      "home.reqArchLabel": "対応アーキテクチャ",
      "home.reqArchValue": "Apple Silicon (M1 / M2 / M3 / M4)",
      "home.reqOsLabel": "対応 OS",
      "home.reqOsValue": "macOS 14.0 Sonoma 以降",
      "home.reqPrivacyLabel": "テレメトリ・アカウント",
      "home.reqPrivacyValue": "不要 · データ収集なし",
      "home.reqBundleLabel": "バンドル ID",
      "privacy.title": "プライバシーポリシー",
      "privacy.meta":
        "対象: TideWhale for macOS (io.github.fieldnote-ops.tidewhale) · 最終更新: 2026年12月",
      "privacy.summary":
        "要約: TideWhale は利用者の個人データを収集・追跡・販売・開発者サーバーへ送信しません。解析 SDK、アカウントシステム、広告トラッカーは一切組み込んでいません。",
      "privacy.s1Title": "1. 開発者によるデータ収集なし",
      "privacy.s1Body":
        "TideWhale はローカルファーストの単体 macOS アプリです。開発者 (fieldnote-ops) は利用統計、端末識別子、位置情報、録音データ、文字起こしテキスト、診断ログを一切収集しません。",
      "privacy.s2Title": "2. オンデバイス音声・映像処理とローカル保存",
      "privacy.s2Item1":
        "音声・発話コーチ録画: 録音、オンデバイス音声認識、声紋登録、カメラ練習録画はすべて Mac 内の App Sandbox / Application Support コンテナ内で処理・保存されます。",
      "privacy.s2Item2":
        "オフライン音声モデル: 初回セットアップ時にオープンソースの音声認識モデル重みをローカルコンテナへダウンロードします。モデルキャッシュ領域は Time Machine バックアップ対象外に設定されます。",
      "privacy.s2Item3":
        "診断ログの書き出し: 設定画面から手動で「サニタイズ済み診断ログを書き出す」を実行した場合のみ、API キーやホームパスを伏字化したローカルレポートを生成します。",
      "privacy.s3Title": "3. 任意のサードパーティ AI プロバイダー (BYOK)",
      "privacy.s3Body1":
        "既定では TideWhale は完全オフライン、または Mac 上のローカル Ollama (http://127.0.0.1:11434) のみに接続します。",
      "privacy.s3Body2":
        "利用者自身が外部の OpenAI 互換 API エンドポイントと API キーを設定した場合、テキスト文字起こしを送信する前に接続先ホスト名を明示した同意ダイアログが表示されます。音声・動画の生ファイルが外部へ送信されることはありません。同意はいつでもオフラインまたはローカル Ollama へ切り替えて取り消せます。",
      "privacy.s4Title": "4. macOS システム権限",
      "privacy.s4Item1":
        "マイク: 利用者が録音を開始した際の音声入力、声紋登録、発話コーチ録画のみに使用します。",
      "privacy.s4Item2":
        "カメラ: 任意。発話コーチのミラー表示とローカル MP4 録画を有効にした場合のみ使用します。",
      "privacy.s4Item3":
        "USB / ローカルループバック (127.0.0.1): 同梱のサンドボックス内 sherpa-onnx オフライン音声認識ヘルパー（または任意のローカル Ollama）との 127.0.0.1 ローカル通信にのみ使用します。外部ネットワークからの接続は一切受け付けません。USB / シリアル権限は任意のコンパニオン端末接続時のみ使用します。",
      "privacy.s5Title": "5. データの保持と削除",
      "privacy.s5Body":
        "すべての録音・ノート・設定はお使いの Mac 内にのみ保存されます。アプリ内からセッションを削除するか、macOS のローカルアプリコンテナを削除することで完全に消去できます。",
      "privacy.s6Title": "6. お問い合わせ",
      "privacy.s6Body":
        "本プライバシーポリシーに関するご質問は GitHub Issues (github.com/fieldnote-ops/tidewhale/issues) までお問い合わせください。",
      "support.title": "サポート & トラブルシューティング",
      "support.meta": "TideWhale for macOS · Apple Silicon (macOS 14.0 Sonoma 以降)",
      "support.contactText":
        "不具合報告、使い方の質問、macOS 権限のご相談は公開サポートトラッカーまでお寄せください:",
      "support.q1Title": "1. マイク・カメラ権限が拒否された場合",
      "support.q1Body":
        "初回起動時に権限を拒否した場合は、TideWhale の「設定 → プライバシーと安全」にあるボタンから macOS「システム設定 → プライバシーとセキュリティ → マイク / カメラ」を開き、TideWhale をオンにしてください。",
      "support.q2Title": "2. 初回のオフライン音声モデルダウンロード",
      "support.q2Body":
        "音声推論エンジンはアプリに同梱されています。初回利用時に選択したオープンソース音声モデル (約 100〜350 MB) を取得すると、以降は完全オフラインで認識できます。モデルキャッシュは自動的に Time Machine バックアップから除外されます。",
      "support.q3Title": "3. ローカル Ollama と外部 AI プロバイダーの使い分け",
      "support.q3Body":
        "録音・文字起こし・発話練習は AI プロバイダーなしでも完全オフラインで動作します。ローカル AI 要約を使う場合は Mac 上で Ollama (既定 http://127.0.0.1:11434) を起動し、「設定 → 音声とAI」で「ローカルモデル (Ollama / llama-server)」を選択してください。外部 API を設定した場合は送信前にホスト単位の同意確認が表示されます。",
      "support.q4Title": "4. バグ報告用の診断ログ書き出し",
      "support.q4Body":
        "「設定 → 外観」の「診断とサポート」から「匿名化診断ログを書き出す」をクリックすると、API キーや個人パスを自動除去したレポートが Finder に表示されます。",
      "support.q5Title": "5. 専用ハードウェアは必要ですか？",
      "support.q5Body":
        "いいえ。Mac 内蔵のマイクとカメラだけで単体動作します。任意の TideWhale コンパニオン端末を USB 接続した場合にのみ、Hardware タブが自動で表示されます。",
      "support.ctaNewIssue": "サポート Issue を作成",
    },
    "zh-Hans": {
      "common.skip": "跳至主要内容",
      "nav.home": "产品概览",
      "nav.privacy": "隐私政策",
      "nav.support": "技术支持",
      "home.eyebrow": "原生 macOS 应用 · Apple Silicon",
      "home.title": "本地离线演讲教练与语音笔记保险库",
      "home.lead":
        "在 Mac 上完全离线进行演讲口语练习、语音灵感记录与逐字稿整理。使用 Mac 内置麦克风与摄像头即可独立运行，无需注册账号、无订阅费、零开发者遥测。",
      "home.ctaSupport": "支持与使用指南",
      "home.ctaPrivacy": "阅读隐私政策",
      "home.ctaIssues": "反馈问题或建议",
      "home.featuresTitle": "为专注与本地优先隐私打造",
      "home.feat1Title": "原生 AVFoundation 演讲教练",
      "home.feat1Body":
        "通过 Mac 摄像头与麦克风录制镜像练习视频，查看同步字幕与语速节奏，并直接在本地导出 MP4 视频。",
      "home.feat2Title": "100% 端侧离线语音识别",
      "home.feat2Body":
        "内置随附本地语音推理引擎，所有录音与逐字稿均保存在您的 Mac 本地容器中，绝不上传至开发者服务器。",
      "home.feat3Title": "本地保存与可选 AI 复盘",
      "home.feat3Body":
        "默认完全离线或仅连接本机 Ollama (127.0.0.1)。如果您自行配置外部 OpenAI 兼容 API 密钥，TideWhale 会在发送任何文字逐字稿前向您请求明确授权。",
      "home.feat4Title": "Mac 独立运行，亦支持选配桌面伴侣",
      "home.feat4Body":
        "所有核心演讲教练与语音笔记功能均可在 Apple Silicon Mac 上独立使用；当通过 USB 连接选配 TideWhale 桌面伴侣硬件时，硬件工作区将自动解锁。",
      "home.reqTitle": "系统要求",
      "home.reqArchLabel": "芯片架构",
      "home.reqArchValue": "Apple Silicon (M1 / M2 / M3 / M4)",
      "home.reqOsLabel": "操作系统",
      "home.reqOsValue": "macOS 14.0 Sonoma 或更高版本",
      "home.reqPrivacyLabel": "遥测与账号",
      "home.reqPrivacyValue": "免账号 · 不收集任何数据",
      "home.reqBundleLabel": "Bundle Identifier",
      "privacy.title": "隐私政策",
      "privacy.meta":
        "适用产品：TideWhale for macOS (io.github.fieldnote-ops.tidewhale) · 最后更新：2026 年 12 月",
      "privacy.summary":
        "核心摘要：TideWhale 不收集、不追踪、不出售也不会向开发者传输您的个人数据。本应用不包含分析 SDK、无需账号登录，也没有任何第三方广告或崩溃上报组件。",
      "privacy.s1Title": "1. 开发者不收集任何数据",
      "privacy.s1Body":
        "TideWhale 是一款本地优先的独立 macOS 应用。开发者 (fieldnote-ops) 不收集使用统计、设备标识符、位置信息、录音文件、逐字稿或诊断日志。",
      "privacy.s2Title": "2. 端侧音视频处理与本地存储",
      "privacy.s2Item1":
        "语音与演讲教练录制：录音、端侧语音识别、声纹注册与可选镜像摄像头练习视频均完全在您的 Mac App Sandbox / Application Support 容器内处理并保存。",
      "privacy.s2Item2":
        "离线语音模型：首次设置时，TideWhale 会将开源语音识别模型权重直接下载到本地容器以便离线转写，模型缓存目录会自动标记排除在 Time Machine 备份之外。",
      "privacy.s2Item3":
        "诊断日志导出：仅当您在“设置”中主动点击“导出脱敏诊断报告”时，TideWhale 才会生成自动遮蔽 API 密钥、令牌与用户主目录路径的本地文本报告供您检查。",
      "privacy.s3Title": "3. 可选第三方 AI 服务（自带密钥 BYOK）",
      "privacy.s3Body1":
        "默认情况下，TideWhale 完全离线运行，或仅连接您 Mac 本机运行的 Ollama 服务 (http://127.0.0.1:11434)。",
      "privacy.s3Body2":
        "如果您选择在设置中填写外部 OpenAI 兼容 API 地址并提供自己的 API 密钥，TideWhale 会在发送任何文字逐字稿或复盘提示词前弹出明确授权对话框，列明目标主机地址。原始音频与视频文件绝不会上传至外部 AI 端点。您可随时切回离线模式或本地 Ollama 以撤回授权。",
      "privacy.s4Title": "4. macOS 系统权限说明",
      "privacy.s4Item1":
        "麦克风：仅在您主动开始录音、声纹注册或演讲教练练习时使用。",
      "privacy.s4Item2":
        "摄像头：可选；仅在您启用演讲教练镜像预览与本地 MP4 录制时使用。",
      "privacy.s4Item3":
        "USB / 本机回环 (127.0.0.1)：仅用于在 127.0.0.1 本机回环地址上与内置沙盒 sherpa-onnx 离线语音识别辅助进程（或可选本地 Ollama）通信，绝不监听外部网卡或接受局域网/外网连接；USB 与串口权限为可选项，仅在接入选配桌面伴侣硬件时使用。",
      "privacy.s5Title": "5. 数据保留与删除",
      "privacy.s5Body":
        "由于所有录音、笔记与偏好设置均严格保存在您的 Mac 本地，您拥有完全控制权。您可随时在应用内删除单条记录，或直接删除 macOS 中的本机应用数据容器。",
      "privacy.s6Title": "6. 联系方式",
      "privacy.s6Body":
        "如您对本隐私政策有任何疑问，请前往 GitHub Issues (github.com/fieldnote-ops/tidewhale/issues) 反馈。",
      "support.title": "技术支持与常见问题",
      "support.meta": "TideWhale for macOS · Apple Silicon (macOS 14.0 Sonoma 或更高版本)",
      "support.contactText":
        "遇到程序异常、功能咨询或 macOS 权限问题？请前往公开支持追踪页面提交反馈：",
      "support.q1Title": "1. 麦克风或摄像头权限被拒绝",
      "support.q1Body":
        "若首次启动时未授予权限，请打开 TideWhale 的“大脑与设置 → 隐私与安全”，点击快捷按钮跳转至 macOS“系统设置 → 隐私与安全性 → 麦克风 / 摄像头”开启 TideWhale 权限。",
      "support.q2Title": "2. 首次下载离线语音模型",
      "support.q2Body":
        "语音推理引擎已预置在应用内。首次使用时按需下载所选开源语音模型（约 100–350 MB）后，即可完全离线转写；模型缓存会自动排除在 Time Machine 备份之外。",
      "support.q3Title": "3. 使用本地 Ollama 或外部 AI 服务",
      "support.q3Body":
        "录音、离线转写与演讲练习无需配置任何 AI 服务。如需本地 AI 总结，可在 Mac 上启动 Ollama（默认 http://127.0.0.1:11434）并在“大脑与设置 → 语音与大脑”中选择“本机模型 (Ollama / llama-server)”；若填写外部 API 地址，TideWhale 会在发送文字前先请求您的明确同意。",
      "support.q4Title": "4. 导出脱敏诊断报告用于问题反馈",
      "support.q4Body":
        "请打开“大脑与设置 → 外观”的“诊断与支持”卡片，点击“导出脱敏诊断日志”，应用会自动遮蔽 API 密钥与个人路径并在 Finder 中显示该文件，方便您检查后附在 GitHub Issue 中。",
      "support.q5Title": "5. 是否需要额外购买硬件？",
      "support.q5Body":
        "不需要。TideWhale 使用 Mac 内置麦克风与摄像头即可完整独立使用；仅当您通过 USB 连接选配 TideWhale 桌面伴侣硬件时，才会自动显示硬件标签页。",
      "support.ctaNewIssue": "提交支持 Issue",
    },
    "zh-Hant": {
      "common.skip": "跳至主要內容",
      "nav.home": "產品總覽",
      "nav.privacy": "隱私權政策",
      "nav.support": "技術支援",
      "home.eyebrow": "原生 macOS 應用程式 · Apple Silicon",
      "home.title": "本機離線演說教練與語音筆記保險庫",
      "home.lead":
        "在 Mac 上完全離線進行簡報口說練習、語音靈感記錄與逐字稿整理。使用 Mac 內建麥克風與鏡頭即可獨立運作，免註冊帳號、無訂閱費、零開發者遙測。",
      "home.ctaSupport": "支援與使用指南",
      "home.ctaPrivacy": "閱讀隱私權政策",
      "home.ctaIssues": "回報問題或建議",
      "home.featuresTitle": "為專注與本機優先隱私打造",
      "home.feat1Title": "原生 AVFoundation 演說教練",
      "home.feat1Body":
        "透過 Mac 鏡頭與麥克風錄製鏡像口說練習影片，檢視同步字幕與語速節奏，並直接於本機匯出 MP4 影片。",
      "home.feat2Title": "100% 裝置端語音辨識",
      "home.feat2Body":
        "內建隨附本機語音推論引擎，所有錄音與逐字稿皆保留於 Mac 本機容器中，絕不上傳至開發者伺服器。",
      "home.feat3Title": "本機保存與可選 AI 回顧",
      "home.feat3Body":
        "預設完全離線或僅連線至本機 Ollama (127.0.0.1)。若您自行設定外部 OpenAI 相容 API 金鑰，TideWhale 會在傳送任何文字逐字稿前向您取得明確授權。",
      "home.feat4Title": "Mac 獨立運作，亦支援選配桌面裝置",
      "home.feat4Body":
        "所有核心演說教練與語音筆記功能皆可於 Apple Silicon Mac 獨立使用；當透過 USB 連接選配 TideWhale 桌面伴侶裝置時，硬體分頁將自動解鎖。",
      "home.reqTitle": "系統需求",
      "home.reqArchLabel": "處理器架構",
      "home.reqArchValue": "Apple Silicon (M1 / M2 / M3 / M4)",
      "home.reqOsLabel": "作業系統",
      "home.reqOsValue": "macOS 14.0 Sonoma 或更新版本",
      "home.reqPrivacyLabel": "遙測與帳號",
      "home.reqPrivacyValue": "免帳號 · 不收集任何資料",
      "home.reqBundleLabel": "Bundle Identifier",
      "privacy.title": "隱私權政策",
      "privacy.meta":
        "適用產品：TideWhale for macOS (io.github.fieldnote-ops.tidewhale) · 最後更新：2026 年 12 月",
      "privacy.summary":
        "重點摘要：TideWhale 不收集、不追蹤、不販售亦不向開發者傳送任何個人資料。本應用不含分析 SDK、無須帳號登入，亦無任何第三方廣告或當機回傳套件。",
      "privacy.s1Title": "1. 開發者不收集任何資料",
      "privacy.s1Body":
        "TideWhale 為本機優先的獨立 macOS 應用程式。開發者 (fieldnote-ops) 不收集使用行為分析、裝置識別碼、位置資訊、錄音檔、逐字稿或診斷紀錄。",
      "privacy.s2Title": "2. 裝置端音訊、視訊與本機儲存",
      "privacy.s2Item1":
        "語音與演說教練錄製：錄音、本機語音辨識、聲紋登錄與選配鏡頭練習影片皆完全於您的 Mac App Sandbox / Application Support 容器內處理與保存。",
      "privacy.s2Item2":
        "離線語音模型：首次設定時，TideWhale 會將開源語音辨識模型權重下載至本機容器以供離線使用，模型快取目錄會自動標記排除於 Time Machine 備份之外。",
      "privacy.s2Item3":
        "診斷紀錄匯出：僅在您於「設定」手動點擊「匯出脫敏診斷紀錄」時，TideWhale 才會產生自動遮蔽 API 金鑰、憑證與家目錄路徑的本機文字報告供您檢視。",
      "privacy.s3Title": "3. 可選第三方 AI 服務 (自備金鑰 BYOK)",
      "privacy.s3Body1":
        "預設情況下，TideWhale 完全離線運作，或僅連線至您 Mac 本機執行的 Ollama 服務 (http://127.0.0.1:11434)。",
      "privacy.s3Body2":
        "若您選擇在設定中填寫外部 OpenAI 相容 API 端點與自備 API 金鑰，TideWhale 會在傳送任何文字逐字稿或回饋提示前，顯示標明目標主機名稱的明確授權對話框。原始音訊與影片檔案絕不會上傳至外部 AI 端點。您可隨時切回離線模式或本機 Ollama 以撤銷授權。",
      "privacy.s4Title": "4. macOS 系統權限",
      "privacy.s4Item1":
        "麥克風：僅於您主動開始錄音、聲紋登錄或演說教練練習時使用。",
      "privacy.s4Item2":
        "鏡頭：選配；僅於您啟用演說教練鏡像預覽與本機 MP4 錄製時使用。",
      "privacy.s4Item3":
        "USB / 本機回環 (127.0.0.1)：僅用於在 127.0.0.1 本機回環位址上與內建沙盒 sherpa-onnx 離線語音辨識輔助程式（或選配本機 Ollama）通訊，絕不監聽外部網路介面或接受區域網路/外網連線；USB 與序列埠權限為選配，僅在連接相容桌面伴侶硬體時使用。",
      "privacy.s5Title": "5. 資料保留與刪除",
      "privacy.s5Body":
        "由於所有錄音、筆記與偏好設定皆嚴格儲存在您的 Mac 本機，您擁有完全控制權。您可隨時於應用內刪除單筆紀錄，或直接刪除 macOS 中的本機應用資料容器。",
      "privacy.s6Title": "6. 聯絡方式",
      "privacy.s6Body":
        "若您對本隱私權政策有任何疑問，請前往 GitHub Issues (github.com/fieldnote-ops/tidewhale/issues) 提出。",
      "support.title": "技術支援與常見問題",
      "support.meta": "TideWhale for macOS · Apple Silicon (macOS 14.0 Sonoma 或更新版本)",
      "support.contactText":
        "遇到程式異常、功能疑問或 macOS 權限設定問題？請前往公開支援追蹤頁面開立回報：",
      "support.q1Title": "1. 麥克風或鏡頭權限被拒絕",
      "support.q1Body":
        "若首次啟動時未授予權限，請開啟 TideWhale 的「大腦與設定 → 隱私與安全」，點擊快速按鈕前往 macOS「系統設定 → 隱私權與安全性 → 麥克風 / 相機」開啟 TideWhale 權限。",
      "support.q2Title": "2. 首次下載離線語音模型",
      "support.q2Body":
        "語音推論執行期已隨附於應用程式內。首次使用時按需下載所選開源語音模型 (約 100–350 MB) 後，即可完全離線轉錄；模型快取會自動排除於 Time Machine 備份外。",
      "support.q3Title": "3. 使用本機 Ollama 或外部 AI 服務",
      "support.q3Body":
        "錄音、離線轉錄與演說練習完全不需要設定 AI 服務。若需本機 AI 摘要，可在 Mac 啟動 Ollama (預設 http://127.0.0.1:11434) 並於「大腦與設定 → 語音與大腦」選擇「本機模型 (Ollama / llama-server)」；若填寫外部 API 端點，TideWhale 會在傳送文字前先請求您的明確同意。",
      "support.q4Title": "4. 匯出脫敏診斷紀錄回報問題",
      "support.q4Body":
        "請開啟「大腦與設定 → 外觀」的「診斷與支援」卡片並點擊「匯出脫敏診斷紀錄」，系統會自動遮蔽 API 金鑰與個人路徑並在 Finder 中顯示該檔案，方便您檢查後附於 GitHub Issue。",
      "support.q5Title": "5. 是否需要額外購買硬體？",
      "support.q5Body":
        "不需要。TideWhale 使用 Mac 內建麥克風與鏡頭即可完整獨立使用；僅當您透過 USB 插入選配 TideWhale 桌面伴侶裝置時，才會自動顯示硬體分頁。",
      "support.ctaNewIssue": "建立支援 Issue",
    },
  };

  const englishOriginals = new Map();
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    englishOriginals.set(el, el.innerHTML);
  });

  const buttons = Array.from(document.querySelectorAll(".lang-btn"));

  function normalizeLang(lang) {
    if (!lang) return "en";
    if (TRANSLATIONS[lang]) return lang;
    const lower = lang.toLowerCase();
    if (lower === "zh-cn" || lower === "zh-sg" || lower === "zh") return "zh-Hans";
    if (lower === "zh-tw" || lower === "zh-hk" || lower === "zh-mo") return "zh-Hant";
    return "en";
  }

  function applyLang(lang) {
    const normalized = normalizeLang(lang);
    document.documentElement.lang = normalized;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (normalized === "en") {
        const orig = englishOriginals.get(el);
        if (orig !== undefined) el.innerHTML = orig;
      } else if (TRANSLATIONS[normalized][key]) {
        el.textContent = TRANSLATIONS[normalized][key];
      }
    });

    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === normalized));
    });

    try {
      window.localStorage.setItem("tidewhale_site_lang", normalized);
    } catch {
      // Ignore storage access restrictions on file:// or private browsing.
    }
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get("lang");
  let savedLang = null;
  try {
    savedLang = window.localStorage.getItem("tidewhale_site_lang");
  } catch {
    savedLang = null;
  }

  if (queryLang) {
    applyLang(queryLang);
  } else if (savedLang && TRANSLATIONS[savedLang]) {
    applyLang(savedLang);
  }
})();
