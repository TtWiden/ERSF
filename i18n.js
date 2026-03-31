/**
 * i18n.js - Multilingual system for ears2023.org
 * Supports: Japanese (ja), Chinese (zh), English (en)
 */

var translations = {

  // ========== NAVIGATION ==========
  "nav.home":           { ja: "トップページ", zh: "首页", en: "Home" },
  "nav.about":          { ja: "私たちについて", zh: "关于我们", en: "About Us" },
  "nav.philosophy":     { ja: "理念·思想", zh: "理念·思想", en: "Philosophy" },
  "nav.message":        { ja: "理事長メッセージ", zh: "理事长致辞", en: "Director's Message" },
  "nav.shared":         { ja: "思想共有", zh: "思想共享", en: "Shared Philosophy" },
  "nav.whitepaper":     { ja: "白皮書", zh: "白皮书", en: "White Paper" },
  "nav.services":       { ja: "講習・イベント", zh: "讲习·活动", en: "Courses & Events" },
  "nav.research":       { ja: "研究・対話テーマ", zh: "研究·对话主题", en: "Research & Dialogue" },
  "nav.scholarship":    { ja: "奨学金", zh: "奖学金", en: "Scholarship" },
  "nav.news":           { ja: "お知らせ", zh: "通知", en: "News" },
  "nav.programs":       { ja: "プログラム", zh: "项目", en: "Programs" },
  "nav.dx_program":     { ja: "DX推進リーダー育成プログラム", zh: "DX推进领导者培养项目", en: "DX Leader Development Program" },
  "nav.ai_dx_academy":  { ja: "AI-DX Academy", zh: "AI-DX Academy", en: "AI-DX Academy" },
  "nav.realestate_dx":  { ja: "不動産業AI-DX戦略プログラム", zh: "房地产AI-DX战略项目", en: "Real Estate AI-DX Strategy Program" },
  "nav.menu_label":     { ja: "メニューを開く", zh: "打开菜单", en: "Open menu" },

  // ========== FOOTER ==========
  "footer.org_name":    { ja: "一般財団法人教育研究支援機構", zh: "一般财团法人教育研究支援机构", en: "Education Research Support Foundation" },
  "footer.org_name_en": { ja: "Education Research Support Foundation", zh: "Education Research Support Foundation", en: "Education Research Support Foundation" },
  "footer.address":     { ja: "〒104-0061 東京都中央区銀座１丁目１２番４号 N&E BLD.6F", zh: "〒104-0061 东京都中央区银座1丁目12番4号 N&E BLD.6F", en: "〒104-0061 Ginza 1-12-4, Chuo-ku, Tokyo, N&E BLD.6F" },
  "footer.copyright":   { ja: "© 2025 一般財団法人教育研究支援機構. All rights reserved.", zh: "© 2025 一般财团法人教育研究支援机构. All rights reserved.", en: "© 2025 Education Research Support Foundation. All rights reserved." },

  // ========== INDEX PAGE ==========
  "index.title":              { ja: "一般財団法人教育研究支援機構 | EARS", zh: "一般财团法人教育研究支援机构 | EARS", en: "Education Research Support Foundation | EARS" },
  "index.hero_title":         { ja: "社会が次に必要とする価値を、<br>教育という形で先に形にする。", zh: "将社会未来所需的价值，<br>以教育的形式率先呈现。", en: "Shaping the values society will need next,<br>through education, before they are needed." },
  "index.hero_subtitle":      { ja: "問いと対話を育てる教育・研究のための財団法人", zh: "培育提问与对话的教育·研究财团法人", en: "A foundation for education and research that cultivates inquiry and dialogue" },
  "index.hero_btn":           { ja: "理念を見る", zh: "查看理念", en: "View Our Philosophy" },
  "index.philosophy_label":   { ja: "Philosophy", zh: "Philosophy", en: "Philosophy" },
  "index.philosophy_title":   { ja: "理念と思想", zh: "理念与思想", en: "Philosophy and Thought" },
  "index.philosophy_lead":    { ja: "私たちは、社会がこれから必要とする価値を、まだ十分に言語化されていない段階から見つめ、教育という形で先に社会へ差し出します。", zh: "我们关注社会未来所需的价值，在尚未被充分表达的阶段便开始审视，并以教育的形式率先呈现给社会。", en: "We observe the values society will need, even before they can be fully articulated, and offer them to society through education." },
  "index.philosophy_sub":     { ja: "AIや仮想通貨は目的ではありません。人間と社会の在り方を考えるための素材です。<br>当財団は、定款に基づき研究・教育・社会教育の振興を目的として活動しています。", zh: "AI和加密货币不是目的，而是思考人类与社会存在方式的素材。<br>本财团根据章程，以促进研究、教育及社会教育为目的开展活动。", en: "AI and cryptocurrency are not ends in themselves. They are materials for thinking about humanity and society.<br>Our foundation operates with the purpose of promoting research, education, and social education." },
  "index.message_title":      { ja: "理事長メッセージ", zh: "理事长致辞", en: "Director's Message" },
  "index.message_p1":         { ja: "社会は今、AIやデジタル技術、経済の変化によって、便利さと同時に多くの不安や問いを抱えています。", zh: "当今社会正因AI、数字技术和经济变革，在享受便利的同时也面临着诸多不安与疑问。", en: "Society today faces both convenience and many uncertainties due to AI, digital technology, and economic changes." },
  "index.message_p2":         { ja: "こうした時代において大切なのは、すぐに答えを出すことではなく、立ち止まり、考え続ける力を失わないことだと、私は考えています。", zh: "我认为在这样的时代，重要的不是立即给出答案，而是不要失去停下来持续思考的能力。", en: "In such times, I believe what matters most is not rushing to answers, but maintaining the ability to pause and continue thinking." },
  "index.message_p3":         { ja: "一般財団法人 教育研究支援機構は、知識を一方的に教える場所ではありません。社会が次に必要とする価値を見つめ、問いを共有し、対話を通じて考えるための場です。", zh: "一般财团法人教育研究支援机构并非单方面传授知识的场所，而是审视社会未来所需价值、共享问题、通过对话进行思考的场所。", en: "The Education Research Support Foundation is not a place for one-way knowledge transfer. It is a space for examining the values society will need, sharing questions, and thinking through dialogue." },
  "index.message_p4":         { ja: "AIや仮想通貨といった新しい技術も、私たちにとっては目的ではなく、人間や社会の在り方を考えるための素材にすぎません。その背景にある価値観や判断、責任に目を向けることこそが、教育の役割だと考えています。", zh: "AI和加密货币等新技术对我们而言并非目的，不过是思考人类和社会存在方式的素材。关注其背后的价值观、判断和责任，才是教育的角色所在。", en: "New technologies like AI and cryptocurrency are not our goals, but merely materials for thinking about humanity and society. We believe education's role is to focus on the values, judgments, and responsibilities behind them." },
  "index.message_p5":         { ja: "この場が、国籍や立場を越えて、静かに学び、考え、対話するための小さな拠り所となることを願っています。", zh: "我希望这里能成为超越国籍和立场，静静学习、思考、对话的小小寄托之所。", en: "We hope this space becomes a quiet refuge for learning, thinking, and dialogue, transcending nationality and position." },
  "index.message_sign":       { ja: "一般財団法人 教育研究支援機構<br>理事長", zh: "一般财团法人 教育研究支援机构<br>理事长", en: "Education Research Support Foundation<br>Director" },
  "index.explore_title":      { ja: "私たちの取り組み", zh: "我们的工作", en: "Our Initiatives" },
  "index.card_whitepaper_title": { ja: "白皮書", zh: "白皮书", en: "White Paper" },
  "index.card_whitepaper_desc":  { ja: "AIや仮想通貨を、人間・社会・教育の在り方を考える素材として整理した公式文書です。", zh: "将AI和加密货币作为思考人类、社会、教育存在方式的素材而整理的官方文书。", en: "An official document that organizes AI and cryptocurrency as materials for thinking about humanity, society, and education." },
  "index.card_research_title":   { ja: "研究・対話テーマ", zh: "研究·对话主题", en: "Research & Dialogue Themes" },
  "index.card_research_desc":    { ja: "信用、判断と責任、学歴、お金、教育 ── 私たちが考え続けている7つの問い。", zh: "信用、判断与责任、学历、金钱、教育——我们持续思考的7个问题。", en: "Trust, judgment and responsibility, credentials, money, education — 7 questions we continue to explore." },
  "index.card_scholarship_title": { ja: "奨学金", zh: "奖学金", en: "Scholarship" },
  "index.card_scholarship_desc":  { ja: "学ぶ姿勢、考え続ける力、社会と誠実に向き合おうとする意志を支える奨学金制度。", zh: "支持学习态度、持续思考能力、以及真诚面对社会的意志的奖学金制度。", en: "A scholarship system that supports the attitude of learning, the ability to keep thinking, and the will to face society with integrity." },
  "index.kaya_label":         { ja: "Publication", zh: "Publication", en: "Publication" },
  "index.kaya_title":         { ja: "広報誌『萱（かや）』", zh: "刊物《萱》", en: "Newsletter \"Kaya\"" },
  "index.kaya_vol":           { ja: "創刊号 ｜ Vol.1", zh: "创刊号 ｜ Vol.1", en: "Inaugural Issue ｜ Vol.1" },
  "index.kaya_heading":       { ja: "学ぶとは、何を大切にすることなのだろうか。", zh: "学习，究竟是珍视什么呢？", en: "What does it mean to learn — what do we cherish?" },
  "index.kaya_desc":          { ja: "広報誌『萱』は、白皮書で示した思想や、日々の対話・学びの断片を、もう少しやわらかな言葉で社会へ届けるために生まれました。目立たず、しかし確かに人を包む存在として。", zh: "刊物《萱》诞生于将白皮书中的思想以及日常对话与学习的片段，用更温和的语言传递给社会的愿望。不张扬，却确实包裹着人心。", en: "Newsletter \"Kaya\" was created to deliver the thoughts from our white paper and fragments of daily dialogue and learning to society in softer words. Unassuming, yet surely embracing." },
  "index.kaya_topic1":        { ja: "特集: 学ぶとは、何を大切にすることなのか", zh: "专题：学习，究竟是珍视什么", en: "Feature: What does learning truly cherish?" },
  "index.kaya_topic2":        { ja: "特集: 白皮書より", zh: "专题：摘自白皮书", en: "Feature: From the White Paper" },
  "index.kaya_topic3":        { ja: "私たちが考え続けている問い", zh: "我们持续思考的问题", en: "Questions we continue to explore" },
  "index.kaya_topic4":        { ja: "奨学金と学び", zh: "奖学金与学习", en: "Scholarship and Learning" },
  "index.services_title":     { ja: "事業内容", zh: "事业内容", en: "Our Services" },
  "index.service1_title":     { ja: "職業教育及び就職支援事業", zh: "职业教育及就业支援事业", en: "Vocational Education & Employment Support" },
  "index.service1_desc":      { ja: "キャリア教育プログラムの開発・提供や、就職活動支援を通じて、若者の職業的自立を支援します。", zh: "通过开发和提供职业教育项目及就业活动支援，帮助年轻人实现职业自立。", en: "Supporting young people's professional independence through career education programs and employment support." },
  "index.service2_title":     { ja: "学術・教育調査研究事業", zh: "学术·教育调查研究事业", en: "Academic & Educational Research" },
  "index.service2_desc":      { ja: "教育に関する調査研究を実施し、エビデンスに基づいた教育改善の提案を行います。", zh: "实施教育相关调查研究，基于证据提出教育改善建议。", en: "Conducting educational research and proposing evidence-based improvements." },
  "index.service3_title":     { ja: "教育機関設立支援事業", zh: "教育机构设立支援事业", en: "Educational Institution Support" },
  "index.service3_desc":      { ja: "新たな教育機関の設立をサポートし、質の高い教育環境の整備に貢献します。", zh: "支持新教育机构的设立，为优质教育环境的建设做贡献。", en: "Supporting the establishment of new educational institutions and contributing to quality learning environments." },
  "index.service4_title":     { ja: "中小企業支援事業", zh: "中小企业支援事业", en: "SME Support" },
  "index.service4_desc":      { ja: "中小企業の人材育成や組織強化を支援し、地域経済の活性化に貢献します。", zh: "支持中小企业的人才培养和组织强化，为地域经济的活性化做贡献。", en: "Supporting human resource development and organizational strengthening of SMEs." },
  "index.programs_title":     { ja: "プログラム", zh: "项目", en: "Programs" },
  "index.accepting":          { ja: "受付中", zh: "报名中", en: "Open" },
  "index.dx_program_title":   { ja: "DX推進リーダー育成プログラム", zh: "DX推进领导者培养项目", en: "DX Leader Development Program" },
  "index.dx_program_desc":    { ja: "一般事務職向けAI活用マスタープログラム。生成AIを活用し、業務の生産性と創造性を飛躍的に向上させる全6コースの実践研修。", zh: "面向一般事务职的AI活用大师项目。利用生成式AI大幅提升业务生产力和创造力的全6课程实践培训。", en: "An AI utilization master program for general office workers. Practical training across 6 courses using generative AI to dramatically improve productivity and creativity." },
  "index.academy_title":      { ja: "AI-DX Academy", zh: "AI-DX Academy", en: "AI-DX Academy" },
  "index.academy_desc":       { ja: "企業向け生成AI研修プログラム。非エンジニアでも120時間で「現場で作って使える」DX人材を育成する全3コース。", zh: "面向企业的生成式AI培训项目。即使非工程师也能在120小时内培养成为\"能在现场制作和使用\"的DX人才的全3课程。", en: "Corporate generative AI training program. 3 courses that develop DX talent who can \"build and use at the workplace\" in 120 hours, even for non-engineers." },
  "index.realestate_title":   { ja: "不動産業AI-DX戦略プログラム", zh: "房地产AI-DX战略项目", en: "Real Estate AI-DX Strategy Program" },
  "index.realestate_desc":    { ja: "不動産業界向けAI-DX戦略。作業時間25%削減・客獲15%アップを実現する全3コースの実践研修。", zh: "面向房地产行业的AI-DX战略。实现工作时间削减25%、客户获取提升15%的全3课程实践培训。", en: "AI-DX strategy for the real estate industry. Practical training across 3 courses achieving 25% work time reduction and 15% customer acquisition increase." },
  "index.view_details":       { ja: "詳細を見る →", zh: "查看详情 →", en: "View Details →" },
  "index.about_title":        { ja: "法人概要", zh: "法人概要", en: "Organization Overview" },
  "index.about_name_label":   { ja: "法人名", zh: "法人名称", en: "Organization Name" },
  "index.about_name":         { ja: "一般財団法人教育研究支援機構", zh: "一般财团法人教育研究支援机构", en: "Education Research Support Foundation" },
  "index.about_en_label":     { ja: "英語名", zh: "英语名称", en: "English Name" },
  "index.about_date_label":   { ja: "成立日", zh: "成立日", en: "Established" },
  "index.about_date":         { ja: "令和5年1月13日", zh: "令和5年1月13日（2023年1月13日）", en: "January 13, 2023" },
  "index.about_rep_label":    { ja: "代表理事", zh: "代表理事", en: "Representative Director" },
  "index.about_rep":          { ja: "結城 安世", zh: "结城 安世", en: "Yasuyo Yuki" },
  "index.about_location_label": { ja: "所在地", zh: "所在地", en: "Address" },
  "index.about_location":     { ja: "〒104-0061<br>東京都中央区銀座１丁目１２番４号 N&E BLD.6F", zh: "〒104-0061<br>东京都中央区银座1丁目12番4号 N&E BLD.6F", en: "〒104-0061<br>Ginza 1-12-4, Chuo-ku, Tokyo, N&E BLD.6F" },
  "index.about_email_label":  { ja: "メール", zh: "电子邮件", en: "Email" },
  "index.about_tel_label":    { ja: "TEL & FAX", zh: "TEL & FAX", en: "TEL & FAX" },
  "index.about_purpose_label": { ja: "目的", zh: "目的", en: "Purpose" },
  "index.about_purpose":      { ja: "研究・教育及び社会教育の振興", zh: "研究、教育及社会教育的振兴", en: "Promotion of research, education, and social education" },
  "index.about_services_link": { ja: "事業内容・プログラム一覧はこちら →", zh: "事业内容·项目一览请点击这里 →", en: "View all services and programs →" },
  "index.contact_title":      { ja: "お問い合わせ", zh: "联系我们", en: "Contact Us" },
  "index.contact_desc":       { ja: "ご質問やお問い合わせは、下記メールアドレスまでお気軽にご連絡ください。", zh: "如有任何疑问或咨询，请随时通过以下邮箱与我们联系。", en: "For questions or inquiries, please feel free to contact us at the email address below." },

  // ========== ABOUT PAGE ==========
  "about.title":              { ja: "私たちについて | 一般財団法人教育研究支援機構", zh: "关于我们 | 一般财团法人教育研究支援机构", en: "About Us | Education Research Support Foundation" },
  "about.hero_title":         { ja: "私たちについて", zh: "关于我们", en: "About Us" },
  "about.hero_subtitle":      { ja: "― 社会が次に必要とする価値を、先に形にする ―", zh: "― 将社会未来所需的价值率先呈现 ―", en: "― Shaping the values society will need, before they are needed ―" },
  "about.breadcrumb_about":   { ja: "私たちについて", zh: "关于我们", en: "About Us" },
  "about.breadcrumb_home":    { ja: "ホーム", zh: "首页", en: "Home" },
  "about.purpose_title":      { ja: "はじめに（存在意義）", zh: "前言（存在意义）", en: "Introduction (Our Purpose)" },
  "about.purpose_lead":       { ja: "一般財団法人教育研究支援機構は、<br>「知識を教える場所」ではありません。", zh: "一般财团法人教育研究支援机构<br>并非\"传授知识的场所\"。", en: "The Education Research Support Foundation<br>is not \"a place that teaches knowledge.\"" },
  "about.purpose_body":       { ja: "私たちは、<br>社会が次に必要とする価値を、<br>まだ言葉にならないうちに見つけ、<br>教育という形で先に社会へ差し出す場所です。", zh: "我们是<br>在社会未来所需的价值<br>尚未被言语化之前便去发现，<br>并以教育的形式率先呈现给社会的场所。", en: "We are a place that discovers<br>the values society will need next,<br>before they can be articulated,<br>and offers them to society through education." },
  "about.purpose_contrast":   { ja: "学校が「過去から続く知識」を伝える場だとすれば、<br>私たちは<strong>「未来から逆算した問い」を扱う場</strong>です。", zh: "如果学校是传递\"延续自过去的知识\"的场所，<br>那么我们是<strong>处理\"从未来逆推的问题\"的场所</strong>。", en: "If schools are places that convey \"knowledge from the past,\"<br>we are <strong>a place that deals with \"questions derived from the future.\"</strong>" },
  "about.ch1_title":          { ja: "なぜ今、従来の教育だけでは足りないのか", zh: "为什么仅靠传统教育已经不够？", en: "Why Traditional Education Alone Is No Longer Enough" },
  "about.ch1_intro":          { ja: "現代社会は、次の転換点にあります。", zh: "现代社会正处于以下转折点。", en: "Modern society is at the following turning points." },
  "about.ch1_p1":             { ja: "AIが知識を即座に提供する時代", zh: "AI即时提供知识的时代", en: "An era where AI provides knowledge instantly" },
  "about.ch1_p2":             { ja: "仮想通貨・ブロックチェーンが信用の形を変える時代", zh: "加密货币·区块链改变信用形态的时代", en: "An era where cryptocurrency and blockchain reshape trust" },
  "about.ch1_p3":             { ja: "国家・企業・学歴だけでは人を測れなくなる時代", zh: "仅凭国家、企业、学历已无法衡量一个人的时代", en: "An era where nations, companies, and credentials alone can no longer measure a person" },
  "about.ch1_highlight":      { ja: "この世界で本当に必要なのは、<br><strong>「知っている人」ではなく<br>「考え続けられる人」</strong>です。", zh: "这个世界真正需要的，<br>不是<strong>\"知道的人\"<br>而是\"能持续思考的人\"</strong>。", en: "What this world truly needs is<br>not <strong>\"people who know\"<br>but \"people who keep thinking.\"</strong>" },
  "about.ch2_title":          { ja: "AIと教育 ― 私たちの立場", zh: "AI与教育——我们的立场", en: "AI and Education — Our Position" },
  "about.ch2_intro":          { ja: "AIは、人間から仕事を奪う存在ではありません。<br>AIは、<strong>人間に問いを突きつける存在</strong>です。", zh: "AI并非夺走人类工作的存在。<br>AI是<strong>向人类提出质问的存在</strong>。", en: "AI does not take jobs from humans.<br>AI is <strong>an entity that poses questions to humanity.</strong>" },
  "about.ch2_p1":             { ja: "判断とは何か", zh: "何为判断", en: "What is judgment?" },
  "about.ch2_p2":             { ja: "責任とは誰が持つのか", zh: "责任由谁承担", en: "Who bears responsibility?" },
  "about.ch2_p3":             { ja: "倫理や美意識はどこに残るのか", zh: "伦理和审美意识何处犹存", en: "Where do ethics and aesthetics remain?" },
  "about.ch2_stance":         { ja: "私たちは、AIを<br>「使い方を教える技術」ではなく、<br><strong>人間の価値を浮かび上がらせる鏡</strong>として捉えます。", zh: "我们将AI视为<br>不是\"教授使用方法的技术\"，<br>而是<strong>映照人类价值的镜子</strong>。", en: "We see AI not as<br>\"a technology to teach how to use,\"<br>but as <strong>a mirror that reveals human value.</strong>" },
  "about.ch2_highlight":      { ja: "教育とは、<br>AIに勝つための訓練ではなく、<br><strong>AIと共に生きるための\"人間理解\"</strong>です。", zh: "教育不是<br>为了战胜AI的训练，<br>而是<strong>为了与AI共生的\"人类理解\"</strong>。", en: "Education is not<br>training to beat AI,<br>but <strong>\"understanding humanity\" to live alongside AI.</strong>" },
  "about.ch3_title":          { ja: "仮想通貨・ブロックチェーンと教育 ― 私たちの立場", zh: "加密货币·区块链与教育——我们的立场", en: "Cryptocurrency, Blockchain and Education — Our Position" },
  "about.ch3_intro":          { ja: "仮想通貨は、投資商品ではありません。<br>それは<strong>「信用とは何か」を問い直す技術</strong>です。", zh: "加密货币并非投资产品。<br>它是<strong>重新审视\"何为信用\"的技术</strong>。", en: "Cryptocurrency is not an investment product.<br>It is <strong>a technology that re-examines \"what is trust.\"</strong>" },
  "about.ch3_p1":             { ja: "なぜ国家が通貨を管理するのか", zh: "为什么国家要管理货币", en: "Why do nations manage currency?" },
  "about.ch3_p2":             { ja: "なぜ人は信用を必要とするのか", zh: "为什么人需要信用", en: "Why do people need trust?" },
  "about.ch3_p3":             { ja: "信用は誰のものなのか", zh: "信用属于谁", en: "Whose is trust?" },
  "about.ch3_stance":         { ja: "私たちは、仮想通貨やブロックチェーンを<br><strong>経済理解・社会理解のための教育素材</strong>として扱います。", zh: "我们将加密货币和区块链<br>作为<strong>理解经济和社会的教育素材</strong>来对待。", en: "We treat cryptocurrency and blockchain<br>as <strong>educational materials for understanding economics and society.</strong>" },
  "about.ch3_highlight":      { ja: "価格ではなく、<br><strong>思想・構造・未来への問い</strong>を学びます。", zh: "学习的不是价格，<br>而是<strong>思想、结构和对未来的提问</strong>。", en: "We learn not about prices,<br>but about <strong>ideas, structures, and questions for the future.</strong>" },
  "about.ch4_title":          { ja: "私たちが育てたい人の姿", zh: "我们想培养的人才形象", en: "The Kind of People We Aim to Nurture" },
  "about.ch4_intro":          { ja: "一般財団法人教育研究支援機構が育てたいのは、", zh: "一般财团法人教育研究支援机构想要培养的是，", en: "What the Education Research Support Foundation aims to nurture is," },
  "about.ch4_not_title":      { ja: "ではなく", zh: "而不是", en: "Not" },
  "about.ch4_not1":           { ja: "正解を早く出す人", zh: "快速给出正确答案的人", en: "People who give correct answers quickly" },
  "about.ch4_not2":           { ja: "声の大きい人", zh: "声音大的人", en: "People who speak the loudest" },
  "about.ch4_not3":           { ja: "競争に勝つ人", zh: "在竞争中获胜的人", en: "People who win competitions" },
  "about.ch4_yes_title":      { ja: "大切にするのは", zh: "而是珍视", en: "What we value" },
  "about.ch4_yes1":           { ja: "問いを持ち続けられる人", zh: "能持续保持疑问的人", en: "People who can keep questioning" },
  "about.ch4_yes2":           { ja: "異なる価値観を理解しようとする人", zh: "试图理解不同价值观的人", en: "People who try to understand different values" },
  "about.ch4_yes3":           { ja: "社会の変化に静かに向き合える人", zh: "能静静面对社会变化的人", en: "People who can quietly face social change" },
  "about.ch4_highlight":      { ja: "<strong>「強い人」ではなく<br>「深い人」</strong>です。", zh: "不是<strong>\"强大的人\"<br>而是\"深刻的人\"</strong>。", en: "Not <strong>\"strong people\"<br>but \"deep people.\"</strong>" },
  "about.ch5_title":          { ja: "教育・講習・イベントに共通する思想", zh: "教育·讲习·活动的共通思想", en: "Shared Philosophy Across Education, Courses & Events" },
  "about.ch5_intro":          { ja: "私たちの講習やイベントには、次の共通点があります。", zh: "我们的讲习和活动有以下共同点。", en: "Our courses and events share the following principles." },
  "about.ch5_not_title":      { ja: "私たちがしないこと", zh: "我们不做的事", en: "What we don't do" },
  "about.ch5_not1":           { ja: "答えを押し付けない", zh: "不强加答案", en: "We don't impose answers" },
  "about.ch5_not2":           { ja: "不安を煽らない", zh: "不煽动不安", en: "We don't provoke anxiety" },
  "about.ch5_not3":           { ja: "未来を断定しない", zh: "不断言未来", en: "We don't assert the future" },
  "about.ch5_yes_title":      { ja: "私たちが大切にすること", zh: "我们珍视的事", en: "What we value" },
  "about.ch5_yes1":           { ja: "対話を重視する", zh: "重视对话", en: "We value dialogue" },
  "about.ch5_yes2":           { ja: "思考の余白を残す", zh: "保留思考的余地", en: "We leave room for thought" },
  "about.ch5_yes3":           { ja: "自分自身の価値観に触れる時間をつくる", zh: "创造接触自身价值观的时间", en: "We create time to connect with one's own values" },
  "about.ch5_highlight":      { ja: "教育とは、<br>情報を渡すことではなく、<br><strong>「自分で考える静かな時間」を贈ること</strong>だと考えています。", zh: "教育不是<br>传递信息，<br>而是<strong>赠予\"自己安静思考的时间\"</strong>。", en: "Education is not<br>about giving information,<br>but <strong>about gifting \"quiet time to think for oneself.\"</strong>" },
  "about.ch6_title":          { ja: "財団法人である意味", zh: "作为财团法人的意义", en: "The Meaning of Being a Foundation" },
  "about.ch6_stance":         { ja: "この思想は、<br>株式会社では成立しません。<br>個人活動でも、大学制度でも十分ではありません。", zh: "这种思想<br>在股份公司中无法成立。<br>个人活动或大学制度也不够充分。", en: "This philosophy<br>cannot exist in a corporation.<br>Individual activities or university systems are not sufficient either." },
  "about.ch6_highlight1":     { ja: "利益を目的としないからこそ、<br><strong>急がず、煽らず、深く問い続けることができる。</strong>", zh: "正因为不以利益为目的，<br><strong>才能不急躁、不煽动，持续深入追问。</strong>", en: "Precisely because we don't pursue profit,<br><strong>we can continue to question deeply, without rushing or provoking.</strong>" },
  "about.ch6_highlight2":     { ja: "それが、<br>一般財団法人教育研究支援機構である理由です。", zh: "这就是<br>一般财团法人教育研究支援机构存在的理由。", en: "This is why<br>we are the Education Research Support Foundation." },
  "about.closing_title":      { ja: "おわりに（未来への姿勢）", zh: "结语（面向未来的姿态）", en: "Closing (Our Stance Toward the Future)" },
  "about.closing_p1":         { ja: "社会が混乱する時代ほど、<br>派手な答えや強い言葉が求められます。", zh: "社会越混乱的时代，<br>越需要华丽的答案和有力的话语。", en: "In times of social turmoil,<br>flashy answers and strong words are sought." },
  "about.closing_p2":         { ja: "しかし私たちは、<br><strong>静かで、誠実で、長く残る価値を選びます。</strong>", zh: "但我们选择<br><strong>安静的、诚实的、长久留存的价值。</strong>", en: "But we choose<br><strong>quiet, sincere, and enduring values.</strong>" },
  "about.closing_p3":         { ja: "一般財団法人教育研究支援機構は、<br>未来を断言しません。", zh: "一般财团法人教育研究支援机构<br>不断言未来。", en: "The Education Research Support Foundation<br>does not assert the future." },
  "about.closing_final":      { ja: "ただ、<br>「次に必要とされる価値」を信じ、<br>それを教育として先に形にし続けます。", zh: "只是<br>相信\"下一个被需要的价值\"，<br>并持续以教育的形式率先将其呈现。", en: "We simply<br>believe in \"the values that will be needed next,\"<br>and continue to shape them through education." },
  "about.cta_text":           { ja: "思想を、学びの支援という形で社会へ。", zh: "以学习支援的形式，将思想传递给社会。", en: "Delivering philosophy to society through learning support." },
  "about.cta_link":           { ja: "奨学金ページへ", zh: "前往奖学金页面", en: "Go to Scholarship Page" },

  // ========== WHITEPAPER PAGE ==========
  "wp.title":                 { ja: "白皮書 | 一般財団法人教育研究支援機構", zh: "白皮书 | 一般财团法人教育研究支援机构", en: "White Paper | Education Research Support Foundation" },
  "wp.hero_title":            { ja: "AIと仮想通貨に関する白皮書", zh: "关于AI与加密货币的白皮书", en: "White Paper on AI and Cryptocurrency" },
  "wp.hero_subtitle":         { ja: "― 社会が次に必要とする価値を、教育として先に形にする ―", zh: "― 将社会未来所需的价值，以教育的形式率先呈现 ―", en: "― Shaping the values society will need next, through education ―" },
  "wp.breadcrumb":            { ja: "白皮書", zh: "白皮书", en: "White Paper" },
  "wp.intro_title":           { ja: "はじめに", zh: "前言", en: "Introduction" },
  "wp.intro_text":            { ja: "本白皮書は、AIおよび仮想通貨（暗号資産）を投資・技術革新の文脈に限定せず、社会構造、経済、教育、そして人間の価値という視点から総合的に整理したものである。本財団の思想を明確に示すと同時に、未来社会に向けた教育の方向性を提示する。", zh: "本白皮书不将AI和加密货币（加密资产）限定于投资和技术革新的范畴，而是从社会结构、经济、教育及人类价值的角度进行综合整理。在明确展示本财团思想的同时，提出面向未来社会的教育方向。", en: "This white paper comprehensively examines AI and cryptocurrency not merely as investment or technological innovations, but from the perspectives of social structure, economics, education, and human value. It clearly presents our foundation's philosophy while proposing educational directions for future society." },
  "wp.ch1_title":             { ja: "AIが変える社会構造", zh: "AI改变的社会结构", en: "How AI Changes Social Structure" },
  "wp.ch1_text":              { ja: "AIは、知識の検索・整理・分析といった領域において人間を大きく補完する存在となった。これにより、「知っていること」そのものの価値は相対的に低下し、判断、倫理、責任といった人間固有の領域がより重要になっている。", zh: "AI已成为在知识检索、整理和分析等领域大力补充人类的存在。因此，\"知道\"本身的价值相对降低，而判断、伦理、责任等人类固有领域变得更加重要。", en: "AI has become a significant complement to humans in areas such as knowledge retrieval, organization, and analysis. As a result, the value of \"knowing\" itself has relatively declined, while uniquely human domains like judgment, ethics, and responsibility have become more important." },
  "wp.ch1_diagram_title":     { ja: "AIと人間の役割", zh: "AI与人类的角色", en: "Roles of AI and Humans" },
  "wp.ch1_ai_title":          { ja: "AIの領域", zh: "AI的领域", en: "AI's Domain" },
  "wp.ch1_ai_1":              { ja: "情報処理", zh: "信息处理", en: "Information Processing" },
  "wp.ch1_ai_2":              { ja: "分析・予測", zh: "分析·预测", en: "Analysis & Prediction" },
  "wp.ch1_ai_3":              { ja: "反復学習", zh: "反复学习", en: "Iterative Learning" },
  "wp.ch1_connector":         { ja: "協働・補完", zh: "协作·互补", en: "Collaboration & Complementation" },
  "wp.ch1_human_title":       { ja: "人間の領域", zh: "人类的领域", en: "Human's Domain" },
  "wp.ch1_human_1":           { ja: "価値判断", zh: "价值判断", en: "Value Judgment" },
  "wp.ch1_human_2":           { ja: "倫理と責任", zh: "伦理与责任", en: "Ethics & Responsibility" },
  "wp.ch1_human_3":           { ja: "創造と意味", zh: "创造与意义", en: "Creation & Meaning" },
  "wp.ch2_title":             { ja: "仮想通貨と信用の再設計", zh: "加密货币与信用的重新设计", en: "Cryptocurrency and the Redesign of Trust" },
  "wp.ch2_text":              { ja: "仮想通貨は、新しい通貨というよりも、「信用を誰が、どのように管理するのか」という問いを社会に投げかける技術である。中央集権的な信用モデルに対し、分散型信用という新しい選択肢を提示している。", zh: "加密货币与其说是新货币，不如说是向社会提出\"谁以何种方式管理信用\"这一问题的技术。它针对中央集权的信用模式，提出了分散型信用这一新选择。", en: "Cryptocurrency, rather than being a new currency, is a technology that poses the question to society of \"who manages trust and how.\" It presents decentralized trust as a new alternative to centralized trust models." },
  "wp.ch2_diagram_title":     { ja: "中央集権 vs 分散型信用", zh: "中央集权 vs 分散型信用", en: "Centralized vs Decentralized Trust" },
  "wp.ch2_central_title":     { ja: "中央集権", zh: "中央集权", en: "Centralized" },
  "wp.ch2_central_1":         { ja: "国家", zh: "国家", en: "Nation" },
  "wp.ch2_central_2":         { ja: "中央銀行", zh: "中央银行", en: "Central Bank" },
  "wp.ch2_central_3":         { ja: "信用の集中管理", zh: "信用的集中管理", en: "Centralized Trust Management" },
  "wp.ch2_distributed_title": { ja: "分散型", zh: "分散型", en: "Decentralized" },
  "wp.ch2_distributed_1":     { ja: "ブロックチェーン", zh: "区块链", en: "Blockchain" },
  "wp.ch2_distributed_2":     { ja: "分散ネットワーク", zh: "分散网络", en: "Distributed Network" },
  "wp.ch2_distributed_3":     { ja: "改ざん困難な記録", zh: "难以篡改的记录", en: "Tamper-resistant Records" },
  "wp.ch3_title":             { ja: "AIと仮想通貨の交差点", zh: "AI与加密货币的交汇点", en: "The Intersection of AI and Cryptocurrency" },
  "wp.ch3_text":              { ja: "AIによる自動化と、ブロックチェーンによる分散型信用は、従来の中央集権的社会モデルを根本から見直す契機となっている。効率性と信頼性の両立が、新しい社会設計の鍵となる。", zh: "AI的自动化和区块链的分散型信用，成为从根本上重新审视传统中央集权社会模式的契机。效率与可信赖性的兼顾，成为新社会设计的关键。", en: "AI automation and blockchain-based decentralized trust are prompting a fundamental reconsideration of traditional centralized social models. Balancing efficiency and reliability is key to new social design." },
  "wp.ch3_diagram_title":     { ja: "AI × ブロックチェーン × 人間", zh: "AI × 区块链 × 人类", en: "AI × Blockchain × Humans" },
  "wp.ch3_ai_sub":            { ja: "効率", zh: "效率", en: "Efficiency" },
  "wp.ch3_blockchain":        { ja: "ブロックチェーン", zh: "区块链", en: "Blockchain" },
  "wp.ch3_blockchain_sub":    { ja: "信頼", zh: "信赖", en: "Trust" },
  "wp.ch3_human":             { ja: "人間", zh: "人类", en: "Humans" },
  "wp.ch3_human_sub":         { ja: "価値判断", zh: "价值判断", en: "Value Judgment" },
  "wp.ch4_title":             { ja: "教育への示唆", zh: "对教育的启示", en: "Implications for Education" },
  "wp.ch4_text":              { ja: "これからの教育は、知識を与えることではなく、問いを立て、価値を判断し、社会と向き合う力を育むことが中心となる。", zh: "未来的教育将不再以传授知识为中心，而是以培养提出问题、判断价值、面对社会的能力为核心。", en: "Future education will center not on imparting knowledge, but on nurturing the ability to ask questions, judge value, and face society." },
  "wp.ch4_diagram_title":     { ja: "教育のシフト", zh: "教育的转变", en: "The Education Shift" },
  "wp.ch4_old_badge":         { ja: "従来型教育", zh: "传统型教育", en: "Traditional Education" },
  "wp.ch4_old_title":         { ja: "これまで", zh: "以前", en: "Before" },
  "wp.ch4_old_1":             { ja: "知識伝達", zh: "知识传递", en: "Knowledge Transfer" },
  "wp.ch4_old_2":             { ja: "正解", zh: "正确答案", en: "Correct Answers" },
  "wp.ch4_old_3":             { ja: "試験", zh: "考试", en: "Examinations" },
  "wp.ch4_old_4":             { ja: "一方向", zh: "单向", en: "One-way" },
  "wp.ch4_new_badge":         { ja: "未来型教育", zh: "未来型教育", en: "Future Education" },
  "wp.ch4_new_title":         { ja: "これから", zh: "今后", en: "From Now" },
  "wp.ch4_new_1":             { ja: "問い", zh: "提问", en: "Questions" },
  "wp.ch4_new_2":             { ja: "対話", zh: "对话", en: "Dialogue" },
  "wp.ch4_new_3":             { ja: "思考", zh: "思考", en: "Thinking" },
  "wp.ch4_new_4":             { ja: "多様な価値", zh: "多元价值", en: "Diverse Values" },
  "wp.ch5_title":             { ja: "本財団の思想と役割", zh: "本财团的思想与角色", en: "Our Foundation's Philosophy and Role" },
  "wp.ch5_lead":              { ja: "一般財団法人教育研究支援機構は、知識を教える場ではなく、社会が次に必要とする価値を教育という形で先に形にする場である。", zh: "一般财团法人教育研究支援机构并非传授知识的场所，而是以教育的形式率先将社会未来所需的价值加以呈现的场所。", en: "The Education Research Support Foundation is not a place for teaching knowledge, but a place that shapes the values society will need next through education." },
  "wp.closing_title":         { ja: "おわりに", zh: "结语", en: "Closing" },
  "wp.closing_text":          { ja: "AIと仮想通貨は目的ではない。それらは、人間と社会の在り方を問い直すための素材である。", zh: "AI和加密货币不是目的。它们是重新审视人类与社会存在方式的素材。", en: "AI and cryptocurrency are not ends in themselves. They are materials for re-examining how humans and society should exist." },
  "wp.closing_wish":          { ja: "本白皮書が、未来社会を静かに支える思考の基盤となることを願う。", zh: "愿本白皮书成为静静支撑未来社会的思考基础。", en: "We hope this white paper becomes a quiet foundation of thought supporting future society." },
  "wp.closing_sign":          { ja: "一般財団法人 教育研究支援機構", zh: "一般财团法人 教育研究支援机构", en: "Education Research Support Foundation" },
  "wp.cta_text":              { ja: "思想を、学びの支援という形で社会へ。", zh: "以学习支援的形式，将思想传递给社会。", en: "Delivering philosophy to society through learning support." },
  "wp.cta_link":              { ja: "奨学金ページへ", zh: "前往奖学金页面", en: "Go to Scholarship Page" },

  // ========== SERVICES PAGE ==========
  "services.title":           { ja: "事業内容・プログラム | 一般財団法人教育研究支援機構", zh: "事业内容·项目 | 一般财团法人教育研究支援机构", en: "Services & Programs | Education Research Support Foundation" },
  "services.hero_title":      { ja: "事業内容・プログラム", zh: "事业内容·项目", en: "Services & Programs" },
  "services.breadcrumb":      { ja: "事業内容・プログラム", zh: "事业内容·项目", en: "Services & Programs" },

  // ========== RESEARCH PAGE ==========
  "research.title":           { ja: "研究・対話テーマ | 一般財団法人教育研究支援機構", zh: "研究·对话主题 | 一般财团法人教育研究支援机构", en: "Research & Dialogue | Education Research Support Foundation" },
  "research.hero_title":      { ja: "研究・対話テーマ", zh: "研究·对话主题", en: "Research & Dialogue Themes" },
  "research.intro_heading":   { ja: "現代社会の根本的な問いに、<br>知と対話で向き合う", zh: "以知识与对话<br>面对现代社会的根本性问题", en: "Facing fundamental questions of modern society<br>through knowledge and dialogue" },
  "research.intro_desc":      { ja: "当機構では、技術・経済・教育・社会が交差する領域において、7つの研究・対話テーマを設定しています。それぞれのテーマは独立した問いでありながら、互いに深く結びつき、現代を生きる私たちが避けて通れない課題を照らし出します。", zh: "本机构在技术、经济、教育与社会交叉的领域中设定了7个研究·对话主题。每个主题都是独立的问题，但又相互深刻关联，照亮了我们生活在当代无法回避的课题。", en: "Our organization has established 7 research and dialogue themes in areas where technology, economics, education, and society intersect. Each theme is an independent question, yet deeply interconnected, illuminating challenges we cannot avoid in modern life." },
  "research.themes_title":    { ja: "7つの研究・対話テーマ", zh: "7个研究·对话主题", en: "7 Research & Dialogue Themes" },
  "research.theme1_title":    { ja: "信用とは、誰のものか", zh: "信用属于谁", en: "Whose Is Trust?" },
  "research.theme1_desc":     { ja: "国家、技術、人間のあいだで揺れ動く「信用」の正体を問い直します。", zh: "重新审视在国家、技术和人类之间摇摆的\"信用\"的真面目。", en: "Re-examining the true nature of \"trust\" as it shifts between nations, technology, and people." },
  "research.theme2_title":    { ja: "AI時代における判断と責任", zh: "AI时代的判断与责任", en: "Judgment and Responsibility in the AI Era" },
  "research.theme2_desc":     { ja: "決定を委ねる時代において、人間の責任はどこに残るのかを考えます。", zh: "思考在将决策委托出去的时代，人类的责任何处犹存。", en: "Considering where human responsibility remains in an age of delegated decisions." },
  "research.theme3_title":    { ja: "学歴・資格・評価はどう変わるのか", zh: "学历·资格·评价将如何改变", en: "How Will Credentials and Evaluation Change?" },
  "research.theme3_desc":     { ja: "測られる価値から、信頼される価値への移行を見つめます。", zh: "关注从\"被衡量的价值\"向\"被信赖的价值\"的转变。", en: "Observing the transition from measured value to trusted value." },
  "research.theme4_title":    { ja: "お金を学ぶとは、どういうことか", zh: "学习金钱意味着什么", en: "What Does It Mean to Learn About Money?" },
  "research.theme4_desc":     { ja: "投資ではなく、経済と人間理解としてのお金を考えます。", zh: "不是作为投资，而是作为理解经济和人类的方式来思考金钱。", en: "Thinking about money not as investment, but as understanding economics and humanity." },
  "research.theme5_title":    { ja: "教育は、社会に何を残すのか", zh: "教育为社会留下什么", en: "What Does Education Leave for Society?" },
  "research.theme5_desc":     { ja: "知識の先に、教育が社会へ手渡すものを問い続けます。", zh: "持续追问在知识之外，教育交给社会的是什么。", en: "Continuing to ask what education hands to society beyond knowledge." },
  "research.theme6_title":    { ja: "技術が進んでも変わらない人間の価値", zh: "即使技术进步也不会改变的人类价值", en: "Human Values That Don't Change With Technology" },
  "research.theme6_desc":     { ja: "効率の時代における倫理・美意識・意味の在り処を考察します。", zh: "考察效率时代中伦理、审美意识和意义的所在。", en: "Examining where ethics, aesthetics, and meaning reside in an age of efficiency." },
  "research.theme7_title":    { ja: "対話は、なぜ社会を支えるのか", zh: "对话为何支撑社会", en: "Why Does Dialogue Support Society?" },
  "research.theme7_desc":     { ja: "分断の時代において、対話が持つ力と可能性を探ります。", zh: "在分裂的时代探索对话所拥有的力量和可能性。", en: "Exploring the power and potential of dialogue in an era of division." },

  // ========== SCHOLARSHIP PAGE ==========
  "scholarship.title":        { ja: "奨学金 | 一般財団法人教育研究支援機構", zh: "奖学金 | 一般财团法人教育研究支援机构", en: "Scholarship | Education Research Support Foundation" },
  "scholarship.hero_title":   { ja: "奨学金", zh: "奖学金", en: "Scholarship" },
  "scholarship.intro":        { ja: "当財団の奨学金は、特定の分野や技能だけを評価するものではありません。AIや仮想通貨といった先端分野に限らず、学ぶ姿勢、考え続ける力、社会と誠実に向き合おうとする意志を大切にしています。", zh: "本财团的奖学金并非仅评价特定领域或技能。不限于AI和加密货币等前沿领域，我们珍视学习态度、持续思考的能力以及真诚面对社会的意志。", en: "Our foundation's scholarship does not evaluate only specific fields or skills. Beyond cutting-edge fields like AI and cryptocurrency, we value the attitude of learning, the ability to keep thinking, and the will to face society with integrity." },
  "scholarship.philosophy_title": { ja: "奨学金の基本的な考え方", zh: "奖学金的基本理念", en: "Scholarship Philosophy" },
  "scholarship.philosophy_text":  { ja: "留学生を含む若い世代にとって、言語や専門分野の壁は大きな負担となることがあります。本奨学金は、知識量や即時的な成果ではなく、学問への真摯な態度と、思考を深めようとする姿勢を評価します。", zh: "对于包括留学生在内的年轻一代来说，语言和专业领域的壁垒可能是很大的负担。本奖学金评价的不是知识量或即时成果，而是对学问的真诚态度和深化思考的姿势。", en: "For young people including international students, language and disciplinary barriers can be significant burdens. This scholarship evaluates not the amount of knowledge or immediate results, but sincere attitude toward learning and the desire to deepen thinking." },
  "scholarship.categories_title": { ja: "主な奨学金区分（例）", zh: "主要奖学金类别（示例）", en: "Main Scholarship Categories (Examples)" },
  "scholarship.cat1":         { ja: "思考・対話型<br>学習奨学金（分野不問）", zh: "思考·对话型<br>学习奖学金（不限领域）", en: "Thinking & Dialogue<br>Learning Scholarship (All Fields)" },
  "scholarship.cat2":         { ja: "社会理解・経済理解<br>奨学金", zh: "社会理解·经济理解<br>奖学金", en: "Social & Economic<br>Understanding Scholarship" },
  "scholarship.cat3":         { ja: "教育・文化研究<br>奨学金", zh: "教育·文化研究<br>奖学金", en: "Education & Cultural<br>Research Scholarship" },
  "scholarship.cat4":         { ja: "国際学生<br>学修支援奨学金", zh: "国际学生<br>学习支援奖学金", en: "International Student<br>Study Support Scholarship" },
  "scholarship.eligibility_title": { ja: "対象となる学生像", zh: "对象学生形象", en: "Eligible Student Profile" },
  "scholarship.elig1":        { ja: "分野を問わず、学ぶこと自体に価値を見出している学生", zh: "不论领域，在学习本身中发现价值的学生", en: "Students who find value in learning itself, regardless of field" },
  "scholarship.elig2":        { ja: "自ら考え、対話し、理解を深めようとする姿勢を持つ学生", zh: "具有自主思考、对话、加深理解姿态的学生", en: "Students with the attitude of thinking, dialoguing, and deepening understanding" },
  "scholarship.elig3":        { ja: "日本人学生および留学生（国籍不問）", zh: "日本学生及留学生（不限国籍）", en: "Japanese and international students (regardless of nationality)" },
  "scholarship.relation_title": { ja: "白皮書との関係", zh: "与白皮书的关系", en: "Relationship with the White Paper" },
  "scholarship.relation_text":  { ja: "当財団の白皮書は、奨学金制度の思想的背景を示すものです。奨学金は、その思想を社会へ実装する一つの形として位置づけられています。", zh: "本财团的白皮书展示了奖学金制度的思想背景。奖学金被定位为将该思想实施于社会的一种形式。", en: "Our foundation's white paper presents the philosophical background of the scholarship system. The scholarship is positioned as one form of implementing that philosophy into society." },
  "scholarship.relation_link": { ja: "白皮書を読む", zh: "阅读白皮书", en: "Read the White Paper" },

  // ========== KAYA PAGE ==========
  "kaya.title":               { ja: "広報誌『萱（かや）』創刊号 | 一般財団法人教育研究支援機構", zh: "刊物《萱》创刊号 | 一般财团法人教育研究支援机构", en: "Newsletter \"Kaya\" Inaugural Issue | Education Research Support Foundation" },
  "kaya.hero_title":          { ja: "萱（かや）", zh: "萱", en: "Kaya" },
  "kaya.hero_subtitle":       { ja: "思想と教育のための通信", zh: "思想与教育通讯", en: "Newsletter for Philosophy and Education" },
  "kaya.breadcrumb":          { ja: "広報誌『萱』", zh: "刊物《萱》", en: "Newsletter \"Kaya\"" },
  "kaya.vol_label":           { ja: "創刊号｜Vol.1", zh: "创刊号｜Vol.1", en: "Inaugural Issue｜Vol.1" },
  "kaya.vol_title":           { ja: "学ぶとは、何を大切にすることなのだろうか。", zh: "学习，究竟是珍视什么呢？", en: "What does it mean to learn — what do we cherish?" },
  "kaya.foreword_title":      { ja: "創刊にあたって", zh: "创刊词", en: "Foreword" },
  "kaya.foreword_p1":         { ja: "私たちは、学ぶことを「役に立つかどうか」で判断しがちな時代に生きています。", zh: "我们生活在一个倾向于以\"是否有用\"来判断学习的时代。", en: "We live in an era that tends to judge learning by \"whether it is useful.\"" },
  "kaya.foreword_p2":         { ja: "しかし本来、学びとは、自分の内側に問いを持ち続けるための静かな営みではないでしょうか。", zh: "然而原本，学习不正是为了在内心持续保持疑问的安静活动吗？", en: "But originally, isn't learning a quiet endeavor to keep holding questions within ourselves?" },
  "kaya.foreword_p3":         { ja: "広報誌『萱』は、白皮書で示した思想や、日々の対話・学びの断片を、もう少しやわらかな言葉で社会へ届けるために生まれました。", zh: "刊物《萱》诞生于将白皮书中展示的思想以及日常对话与学习的片段，用更加温和的语言传递给社会的愿望。", en: "Newsletter \"Kaya\" was born to deliver the ideas shown in our white paper and fragments of daily dialogue and learning to society in softer words." },
  "kaya.foreword_p4":         { ja: "目立たず、しかし確かに人を包む存在として、『萱』が読者それぞれの思考にそっと寄り添うことを願っています。", zh: "不显眼，却确实包裹着人心的存在——我们希望《萱》能温柔地陪伴每位读者的思考。", en: "Unassuming yet surely embracing — we hope \"Kaya\" gently accompanies each reader's thoughts." },
  "kaya.foreword_sign":       { ja: "一般財団法人 教育研究支援機構<br>理事長", zh: "一般财团法人 教育研究支援机构<br>理事长", en: "Education Research Support Foundation<br>Director" },
  "kaya.feature1_title":      { ja: "学ぶとは、何を大切にすることなのか", zh: "学习，究竟是珍视什么", en: "What Does Learning Truly Cherish?" },
  "kaya.feature1_p1":         { ja: "学ぶことは、正解を集めることではありません。", zh: "学习不是收集正确答案。", en: "Learning is not about collecting correct answers." },
  "kaya.feature1_p2":         { ja: "分からないことに出会い、立ち止まり、考え続ける姿勢を持つこと。", zh: "遇到不懂的事物，停下来，保持持续思考的姿态。", en: "Encountering the unknown, pausing, and maintaining the attitude of continuous thinking." },
  "kaya.feature1_p3":         { ja: "知識は変わります。技術も更新されます。", zh: "知识会改变。技术也会更新。", en: "Knowledge changes. Technology updates." },
  "kaya.feature1_p4":         { ja: "それでも、考えようとする態度だけは、人の中に残り続けます。", zh: "即便如此，想要思考的态度将永远留存在人心中。", en: "Yet the attitude of wanting to think remains within people forever." },
  "kaya.feature2_title":      { ja: "白皮書より", zh: "摘自白皮书", en: "From the White Paper" },
  "kaya.feature2_p1":         { ja: "AIや仮想通貨は、私たちに便利さをもたらします。", zh: "AI和加密货币为我们带来便利。", en: "AI and cryptocurrency bring us convenience." },
  "kaya.feature2_p2":         { ja: "しかし同時に、判断や責任、信用の在り方を人間に問い返しています。", zh: "但同时也向人类反问判断、责任和信用的存在方式。", en: "But at the same time, they question us about judgment, responsibility, and the nature of trust." },
  "kaya.feature2_p3":         { ja: "技術をどう使うかではなく、技術と共にどう生きるかを考えること。", zh: "思考的不是如何使用技术，而是如何与技术共生。", en: "Thinking not about how to use technology, but how to live with it." },
  "kaya.feature2_p4":         { ja: "それが、教育に求められている役割です。", zh: "这就是教育被要求扮演的角色。", en: "That is the role education is called upon to play." },
  "kaya.questions_title":     { ja: "私たちが考え続けている問い", zh: "我们持续思考的问题", en: "Questions We Continue to Explore" },
  "kaya.q1":                  { ja: "信用とは、誰のものか", zh: "信用属于谁", en: "Whose is trust?" },
  "kaya.q2":                  { ja: "AI時代の判断と責任", zh: "AI时代的判断与责任", en: "Judgment and responsibility in the AI era" },
  "kaya.q3":                  { ja: "学歴や評価はどう変わるのか", zh: "学历和评价将如何改变", en: "How will credentials and evaluation change?" },
  "kaya.q4":                  { ja: "お金を学ぶとはどういうことか", zh: "学习金钱意味着什么", en: "What does it mean to learn about money?" },
  "kaya.q5":                  { ja: "教育は社会に何を残すのか", zh: "教育为社会留下什么", en: "What does education leave for society?" },
  "kaya.q6":                  { ja: "技術が進んでも変わらない人間の価値", zh: "即使技术进步也不会改变的人类价值", en: "Human values unchanged by technological progress" },
  "kaya.q7":                  { ja: "対話は、なぜ社会を支えるのか", zh: "对话为何支撑社会", en: "Why does dialogue support society?" },
  "kaya.dialogue_title":      { ja: "対話の断片", zh: "对话的片段", en: "Fragments of Dialogue" },
  "kaya.dialogue_q1":         { ja: "「分からないまま考える、という経験が新鮮でした。」", zh: "\"在不理解的状态下思考，这种经历很新鲜。\"", en: "\"The experience of thinking while not understanding was refreshing.\"" },
  "kaya.dialogue_q2":         { ja: "「意見を言わなくても、聞いているだけで参加できたのが安心でした。」", zh: "\"即使不发表意见，仅仅倾听就能参与，这让我感到安心。\"", en: "\"I felt reassured that I could participate just by listening, without having to voice my opinion.\"" },
  "kaya.scholarship_title":   { ja: "奨学金と学び", zh: "奖学金与学习", en: "Scholarship and Learning" },
  "kaya.scholarship_p1":      { ja: "当財団の奨学金は、特定の分野の優秀さだけを評価するものではありません。", zh: "本财团的奖学金并非仅评价特定领域的优秀。", en: "Our foundation's scholarship does not evaluate only excellence in specific fields." },
  "kaya.scholarship_p2":      { ja: "国籍や専門を問わず、学び続けようとする意志、考えることを大切にする姿勢を支えるための奨学金です。", zh: "不论国籍或专业，支持持续学习的意志和珍视思考的姿态的奖学金。", en: "It is a scholarship that supports the will to keep learning and the attitude of valuing thinking, regardless of nationality or specialization." },
  "kaya.margin_title":        { ja: "余白のページ", zh: "留白之页", en: "Page of Margins" },
  "kaya.margin_text1":        { ja: "学ぶとは、自分を変えることだろうか。", zh: "学习是改变自己吗？", en: "Is learning about changing yourself?" },
  "kaya.margin_text2":        { ja: "それとも、世界の見え方が少し変わることだろうか。", zh: "还是世界的看法稍微改变呢？", en: "Or is it about seeing the world a little differently?" },
  "kaya.margin_next":         { ja: "次号へつづく。", zh: "下期继续。", en: "To be continued in the next issue." },

  // ========== DX PROGRAM PAGE ==========
  "dx.title":                 { ja: "DX推進リーダー育成プログラム | 一般財団法人教育研究支援機構", zh: "DX推进领导者培养项目 | 一般财团法人教育研究支援机构", en: "DX Leader Development Program | Education Research Support Foundation" },
  "dx.hero_title":            { ja: "DX推進リーダー育成プログラム", zh: "DX推进领导者培养项目", en: "DX Leader Development Program" },
  "dx.breadcrumb_programs":   { ja: "プログラム", zh: "项目", en: "Programs" },
  "dx.intro_heading":         { ja: "現場から始めるDX推進：<br>一般事務職向け AI活用マスタープログラム", zh: "从现场开始的DX推进：<br>面向一般事务职的AI活用大师项目", en: "DX from the Ground Up:<br>AI Utilization Master Program for Office Workers" },
  "dx.intro_desc":            { ja: "本研修は、生成AIをはじめとするAIツールを活用し、日常業務の生産性と創造性を飛躍的に向上させるスキルを習得するための実践的な研修プログラムです。一般事務職を対象に、基本的な使い方から業務別の実践的活用法までを体系的に教授します。", zh: "本培训是一个实践性培训项目，旨在活用以生成式AI为首的AI工具，习得大幅提升日常业务生产力和创造力的技能。面向一般事务职，从基本使用方法到按业务分类的实践活用法进行系统教学。", en: "This is a practical training program designed to dramatically improve daily work productivity and creativity using AI tools including generative AI. Targeting general office workers, it systematically teaches from basic usage to practical applications by business function." },
  "dx.features_title":        { ja: "プログラムの特長", zh: "项目特点", en: "Program Features" },
  "dx.feature1_title":        { ja: "柔軟なコース型構成", zh: "灵活的课程结构", en: "Flexible Course Structure" },
  "dx.feature1_desc":         { ja: "6つのコースは独立して受講可能で、受講者の都合に合わせて最適なタイミングからスタートできます。", zh: "6个课程可独立选修，可根据学员的时间安排从最佳时机开始。", en: "6 courses can be taken independently, allowing participants to start at the optimal time." },
  "dx.feature2_title":        { ja: "スキル特化型選択肢", zh: "技能专化选择", en: "Skill-Specialized Options" },
  "dx.feature2_desc":         { ja: "文章作成、情報分析、企画立案、ビジュアル作成など、強化したいスキルに特化したコースを選べます。", zh: "可选择专注于想要强化的技能的课程，如文章撰写、信息分析、企划立案、视觉设计等。", en: "Choose courses specialized in the skills you want to strengthen, such as writing, analysis, planning, or visual creation." },
  "dx.feature3_title":        { ja: "体系的なカリキュラム", zh: "系统化课程", en: "Systematic Curriculum" },
  "dx.feature3_desc":         { ja: "基礎知識から実践的活用法まで、AIを業務に統合するための知識とスキルを段階的に習得できます。", zh: "从基础知识到实践活用法，可以循序渐进地习得将AI整合到业务中的知识和技能。", en: "Progressively acquire knowledge and skills for integrating AI into work, from fundamentals to practical applications." },
  "dx.courses_title":         { ja: "6つのコース", zh: "6个课程", en: "6 Courses" },
  "dx.courseA_name":           { ja: "AI活用の羅針盤", zh: "AI活用指南针", en: "AI Utilization Compass" },
  "dx.courseA_target":         { ja: "対象：AI初心者、基礎から学びたい方", zh: "对象：AI初学者、想从基础学起的人", en: "For: AI beginners who want to learn from the basics" },
  "dx.courseB_name":           { ja: "文章作成の革命", zh: "文章撰写的革命", en: "Writing Revolution" },
  "dx.courseB_target":         { ja: "対象：文書作成業務を効率化したい方", zh: "对象：想提高文档撰写效率的人", en: "For: Those who want to streamline document creation" },
  "dx.courseC_name":           { ja: "情報の達人になる", zh: "成为信息达人", en: "Become an Information Master" },
  "dx.courseC_target":         { ja: "対象：情報収集・分析業務を担当する方", zh: "对象：负责信息收集和分析业务的人", en: "For: Those in charge of information gathering and analysis" },
  "dx.courseD_name":           { ja: "アイデアを無限に生む", zh: "无限产生创意", en: "Generate Unlimited Ideas" },
  "dx.courseD_target":         { ja: "対象：企画立案や業務改善を担当する方", zh: "对象：负责企划立案和业务改善的人", en: "For: Those in charge of planning and business improvement" },
  "dx.courseE_name":           { ja: "魅せるビジュアル作成", zh: "打造吸引人的视觉", en: "Create Compelling Visuals" },
  "dx.courseE_target":         { ja: "対象：資料の視覚的クオリティを向上させたい方", zh: "对象：想提高资料视觉质量的人", en: "For: Those who want to improve visual quality of materials" },
  "dx.courseF_name":           { ja: "最強のパーソナルアシスタント", zh: "最强个人助手", en: "The Ultimate Personal Assistant" },
  "dx.courseF_target":         { ja: "対象：AI活用を本格的に推進したい方", zh: "对象：想正式推进AI活用的人", en: "For: Those who want to fully promote AI utilization" },
  "dx.overview_title":        { ja: "開催概要", zh: "活动概要", en: "Overview" },
  "dx.overview_period_label":  { ja: "開催期間", zh: "举办期间", en: "Period" },
  "dx.overview_period":       { ja: "2025年10月6日 〜 2026年3月27日", zh: "2025年10月6日 〜 2026年3月27日", en: "October 6, 2025 – March 27, 2026" },
  "dx.overview_hours_label":  { ja: "授業時間", zh: "授课时间", en: "Hours" },
  "dx.overview_hours":        { ja: "各コース４０時間", zh: "每课程40小时", en: "40 hours per course" },
  "dx.overview_fee_label":    { ja: "受講料", zh: "学费", en: "Fee" },
  "dx.overview_fee":          { ja: "各コース ¥360,000（税抜）／ ¥396,000（税込）", zh: "每课程 ¥360,000（不含税）／ ¥396,000（含税）", en: "¥360,000 (excl. tax) / ¥396,000 (incl. tax) per course" },
  "dx.overview_holiday_label": { ja: "休講期間", zh: "休课期间", en: "Holiday Period" },
  "dx.overview_holiday":      { ja: "年末年始（2025年12月29日〜2026年1月3日）", zh: "年末年初（2025年12月29日〜2026年1月3日）", en: "Year-end/New Year (December 29, 2025 – January 3, 2026)" },
  "dx.overview_note_label":   { ja: "備考", zh: "备注", en: "Notes" },
  "dx.overview_note":         { ja: "祝日にも講義実施予定（一部を除く）。各コース独立受講可能、複数コース受講にも対応。", zh: "节假日也计划实施讲义（部分除外）。各课程可独立选修，也支持多课程选修。", en: "Lectures scheduled on holidays (with some exceptions). Each course can be taken independently; multiple courses are also available." },
  "dx.cta_text":              { ja: "お申し込み・ご質問は下記よりお気軽にご連絡ください。", zh: "报名及咨询请通过以下方式随时联系我们。", en: "For applications or questions, please feel free to contact us below." },
  "dx.cta_link":              { ja: "お問い合わせ", zh: "联系我们", en: "Contact Us" },

  // ========== AI-DX ACADEMY PAGE ==========
  "academy.title":            { ja: "AI-DX Academy | 一般財団法人教育研究支援機構", zh: "AI-DX Academy | 一般财团法人教育研究支援机构", en: "AI-DX Academy | Education Research Support Foundation" },
  "academy.hero_title":       { ja: "AI-DX Academy", zh: "AI-DX Academy", en: "AI-DX Academy" },
  "academy.intro_heading":    { ja: "企業向け生成AI研修プログラム", zh: "面向企业的生成式AI培训项目", en: "Corporate Generative AI Training Program" },
  "academy.intro_desc":       { ja: "日常業務の <strong>30%</strong> を生成AIで代替・効率化。<br>非エンジニアでも120時間で「現場で作って使える」DX人材へ。", zh: "用生成式AI替代和提效日常业务的<strong>30%</strong>。<br>即使非工程师也能在120小时内成为\"能在现场制作和使用\"的DX人才。", en: "Replace and streamline <strong>30%</strong> of daily work with generative AI.<br>Even non-engineers become DX talent who can \"build and use at the workplace\" in 120 hours." },
  "academy.courseA_label":    { ja: "Course A", zh: "Course A", en: "Course A" },
  "academy.courseA_title":    { ja: "生成AI操作の完全習得", zh: "生成式AI操作的完全掌握", en: "Complete Mastery of Generative AI Operations" },
  "academy.courseA_sub":      { ja: "個人の生産性革新", zh: "个人生产力革新", en: "Personal Productivity Innovation" },
  "academy.courseA_purpose":  { ja: "コースの目的", zh: "课程目的", en: "Course Objectives" },
  "academy.courseA_outcome_title": { ja: "期待される成果", zh: "预期成果", en: "Expected Outcomes" },
  "academy.courseA_outcome":  { ja: "受講後、日常業務の約3-5時間/週を削減し、AIを「第二の部下」として活用できる状態を実現", zh: "培训后，每周削减日常业务约3-5小时，实现将AI作为\"第二个下属\"活用的状态", en: "After the course, reduce approximately 3-5 hours/week of daily work and utilize AI as a \"second assistant\"" },
  "academy.curriculum_heading": { ja: "カリキュラム詳細", zh: "课程详情", en: "Curriculum Details" },
  "academy.th_day":           { ja: "Day", zh: "Day", en: "Day" },
  "academy.th_theme":         { ja: "テーマ", zh: "主题", en: "Theme" },
  "academy.th_content":       { ja: "学習内容", zh: "学习内容", en: "Learning Content" },
  "academy.th_hours":         { ja: "時間", zh: "时间", en: "Hours" },
  "academy.courseB_label":    { ja: "Course B", zh: "Course B", en: "Course B" },
  "academy.courseB_title":    { ja: "ノーコードでのツール開発", zh: "无代码工具开发", en: "No-Code Tool Development" },
  "academy.courseB_sub":      { ja: "業務の自動化とチーム生産性向上", zh: "业务自动化与团队生产力提升", en: "Business Automation and Team Productivity" },
  "academy.courseB_outcome":  { ja: "チーム全体で週20-30時間の業務削減を実現する独自AIツールを開発・運用可能に", zh: "能够开发和运营独自的AI工具，实现团队整体每周削减20-30小时业务", en: "Develop and operate custom AI tools that achieve 20-30 hours of weekly team-wide work reduction" },
  "academy.courseC_label":    { ja: "Course C", zh: "Course C", en: "Course C" },
  "academy.courseC_title":    { ja: "データ活用とDXリーダーシップ", zh: "数据活用与DX领导力", en: "Data Utilization and DX Leadership" },
  "academy.courseC_sub":      { ja: "組織変革を主導する経営視点の獲得", zh: "获得主导组织变革的经营视角", en: "Acquiring Management Perspective to Lead Organizational Transformation" },
  "academy.courseC_outcome":  { ja: "全社的なAI導入戦略を立案・実行し、組織のDX成熟度を向上させるリーダーへ", zh: "成为能制定和执行全公司AI导入战略、提升组织DX成熟度的领导者", en: "Become a leader who can plan and execute company-wide AI adoption strategies" },
  "academy.pricing_title":    { ja: "受講費用", zh: "学费", en: "Tuition" },
  "academy.pricing_amount":   { ja: "¥396,000", zh: "¥396,000", en: "¥396,000" },
  "academy.pricing_tax":      { ja: "（税込）", zh: "（含税）", en: "(incl. tax)" },
  "academy.pricing_note":     { ja: "¥360,000（税別）／ コースあたり", zh: "¥360,000（不含税）／每课程", en: "¥360,000 (excl. tax) / per course" },
  "academy.pricing_item1":    { ja: "40時間の実践的な講義", zh: "40小时实践讲义", en: "40 hours of practical lectures" },
  "academy.pricing_item2":    { ja: "チャットサポート", zh: "在线聊天支持", en: "Chat support" },

  // ========== REAL ESTATE DX PAGE ==========
  "realestate.title":         { ja: "不動産業AI-DX戦略プログラム | 一般財団法人教育研究支援機構", zh: "房地产AI-DX战略项目 | 一般财团法人教育研究支援机构", en: "Real Estate AI-DX Strategy Program | Education Research Support Foundation" },
  "realestate.hero_title":    { ja: "不動産業AI-DX戦略プログラム", zh: "房地产AI-DX战略项目", en: "Real Estate AI-DX Strategy Program" },
  "realestate.intro_heading": { ja: "不動産業界のための<br>AI-DX戦略プログラム", zh: "面向房地产行业的<br>AI-DX战略项目", en: "AI-DX Strategy Program<br>for the Real Estate Industry" },
  "realestate.intro_desc":    { ja: "本プログラムは、不動産業界に特化したAI・DX活用研修です。「作業時間25%削減」と「客獲15%アップ」という明確な数値目標を掲げ、クラウド・AI・RPA（自動化）を駆使して業務効率と集客力を飛躍的に向上させます。", zh: "本项目是面向房地产行业的AI·DX活用专项培训。以\"工作时间削减25%\"和\"客户获取提升15%\"为明确数值目标，运用云计算、AI和RPA（自动化）大幅提升业务效率和集客能力。", en: "This program is AI/DX training specialized for the real estate industry. With clear targets of \"25% work time reduction\" and \"15% customer acquisition increase,\" it dramatically improves operational efficiency and customer acquisition using cloud, AI, and RPA." },
  "realestate.strategy_title": { ja: "数値目標達成のロジック", zh: "数值目标达成逻辑", en: "Logic for Achieving Numerical Targets" },
  "realestate.strategy1_title": { ja: "作業時間 25%削減", zh: "工作时间削减25%", en: "25% Work Time Reduction" },
  "realestate.strategy1_desc": { ja: "「移動時間」「入力作業」「探す時間」の3大ロスを、クラウドとAI、RPAで徹底的に削減します。", zh: "用云计算、AI和RPA彻底削减\"移动时间\"\"输入作业\"\"查找时间\"三大损失。", en: "Thoroughly reduce the three major losses of \"travel time,\" \"data entry,\" and \"search time\" with cloud, AI, and RPA." },
  "realestate.strategy2_title": { ja: "客獲 15%アップ", zh: "客户获取提升15%", en: "15% Customer Acquisition Increase" },
  "realestate.strategy2_desc": { ja: "「レスポンス速度」と「物件魅力度」をAIとスマホで強化し、取りこぼしを防ぎつつ新規チャネルを開拓します。", zh: "用AI和智能手机强化\"响应速度\"和\"物件魅力度\"，在防止流失的同时开拓新渠道。", en: "Enhance \"response speed\" and \"property attractiveness\" with AI and smartphones, preventing missed opportunities while developing new channels." },
  "realestate.strategy3_title": { ja: "3コース体系", zh: "3课程体系", en: "3-Course System" },
  "realestate.strategy3_desc": { ja: "初級2コース＋中級1コースで、全社員からリーダー層まで段階的にDXスキルを習得できます。", zh: "初级2课程+中级1课程，从全体员工到领导层可循序渐进地习得DX技能。", en: "With 2 beginner courses + 1 intermediate course, all staff from general employees to leaders can progressively develop DX skills." },
  "realestate.courseA_title":  { ja: "全社共通・DX基礎コース", zh: "全公司通用·DX基础课程", en: "Company-Wide DX Foundation Course" },
  "realestate.courseA_sub":    { ja: "事務・管理部門の「作業時間25%削減」直結プログラム", zh: "事务·管理部门\"工作时间削减25%\"直连项目", en: "Direct program for 25% work time reduction in office/management" },
  "realestate.courseB_title":  { ja: "営業特化・AI集客コース", zh: "营业特化·AI集客课程", en: "Sales-Specialized AI Customer Acquisition Course" },
  "realestate.courseB_sub":    { ja: "営業スタッフの「客獲15%アップ」＆「移動時間削減」プログラム", zh: "营业人员\"客户获取提升15%\"&\"移动时间削减\"项目", en: "Sales staff program for 15% customer acquisition increase & travel time reduction" },
  "realestate.courseC_title":  { ja: "DX推進リーダー・業務自動化コース", zh: "DX推进领导者·业务自动化课程", en: "DX Leader & Business Automation Course" },
  "realestate.courseC_sub":    { ja: "組織全体の「自動化」と「数字管理」を担う司令塔育成", zh: "培养负责组织整体\"自动化\"和\"数据管理\"的指挥塔", en: "Developing commanders responsible for organization-wide automation and data management" },
  "realestate.pricing_title":  { ja: "受講費用", zh: "学费", en: "Tuition" },
  "realestate.pricing_item1":  { ja: "35時間の実践的な講義", zh: "35小时实践讲义", en: "35 hours of practical lectures" },

  // ========== DX PROGRAM - Course Detail Content ==========
  "dx.courseA_li1":  { ja: "生成AIの基本概念と仕組み", zh: "生成式AI的基本概念和机制", en: "Basic concepts and mechanisms of generative AI" },
  "dx.courseA_li2":  { ja: "倫理とリスク管理", zh: "伦理与风险管理", en: "Ethics and risk management" },
  "dx.courseA_li3":  { ja: "プロンプト基本・応用技術", zh: "提示词基础与应用技术", en: "Basic and advanced prompt engineering" },
  "dx.courseA_li4":  { ja: "個人業務へのAI活用計画立案", zh: "个人业务AI活用计划制定", en: "Planning AI utilization for personal tasks" },
  "dx.courseB_li1":  { ja: "メール・チャットの効率化", zh: "邮件和聊天的效率化", en: "Streamlining email and chat" },
  "dx.courseB_li2":  { ja: "報告書・議事録の作成", zh: "报告书和会议记录的撰写", en: "Creating reports and meeting minutes" },
  "dx.courseB_li3":  { ja: "広報文・マニュアルの作成", zh: "宣传文和手册的撰写", en: "Creating PR documents and manuals" },
  "dx.courseB_li4":  { ja: "AIとの協働文章作成スキル", zh: "与AI协作的文章撰写技能", en: "Collaborative writing skills with AI" },
  "dx.courseC_li1":  { ja: "効果的な情報検索", zh: "高效信息检索", en: "Effective information retrieval" },
  "dx.courseC_li2":  { ja: "長文資料の読解", zh: "长文资料的阅读理解", en: "Reading comprehension of long documents" },
  "dx.courseC_li3":  { ja: "複数ソースの統合・データ分析", zh: "多来源整合与数据分析", en: "Multi-source integration and data analysis" },
  "dx.courseC_li4":  { ja: "リサーチレポート作成", zh: "调研报告撰写", en: "Creating research reports" },
  "dx.courseD_li1":  { ja: "創造的思考支援", zh: "创造性思维支持", en: "Creative thinking support" },
  "dx.courseD_li2":  { ja: "業務改善ブレインストーミング", zh: "业务改善头脑风暴", en: "Business improvement brainstorming" },
  "dx.courseD_li3":  { ja: "イベント企画・新規事業アイデア", zh: "活动策划与新业务创意", en: "Event planning and new business ideas" },
  "dx.courseD_li4":  { ja: "企画提案書作成", zh: "企划提案书撰写", en: "Creating project proposals" },
  "dx.courseE_li1":  { ja: "画像生成AI基礎", zh: "图像生成AI基础", en: "Image generation AI fundamentals" },
  "dx.courseE_li2":  { ja: "プレゼン資料用画像の作成", zh: "演示资料用图像制作", en: "Creating images for presentations" },
  "dx.courseE_li3":  { ja: "広報・マニュアル用ビジュアル", zh: "宣传和手册用视觉素材", en: "Visuals for PR and manuals" },
  "dx.courseE_li4":  { ja: "AI搭載デザインツール活用", zh: "AI搭载设计工具活用", en: "Utilizing AI-powered design tools" },
  "dx.courseF_li1":  { ja: "AIアシスタント概観", zh: "AI助手概览", en: "Overview of AI assistants" },
  "dx.courseF_li2":  { ja: "Microsoft Copilot活用", zh: "Microsoft Copilot活用", en: "Utilizing Microsoft Copilot" },
  "dx.courseF_li3":  { ja: "Google Gemini活用", zh: "Google Gemini活用", en: "Utilizing Google Gemini" },
  "dx.courseF_li4":  { ja: "カスタムAI作成・業務自動化", zh: "自定义AI创建与业务自动化", en: "Custom AI creation and business automation" },

  // ========== AI-DX ACADEMY - Course Detail Content ==========
  // Course A purpose list
  "academy.courseA_p1":  { ja: "ChatGPT、Claude、Geminiなどの主要AIツールを業務で即座に活用できるスキルを習得", zh: "掌握ChatGPT、Claude、Gemini等主要AI工具在业务中即时活用的技能", en: "Master skills to immediately utilize major AI tools like ChatGPT, Claude, and Gemini in business" },
  "academy.courseA_p2":  { ja: "プロンプトエンジニアリングの技術を身につけ、AIからの回答精度を劇的に向上", zh: "掌握提示词工程技术，大幅提升AI回答精度", en: "Acquire prompt engineering skills to dramatically improve AI response accuracy" },
  "academy.courseA_p3":  { ja: "日常業務（メール、議事録、資料作成）の30-50%を自動化し、創造的な業務に時間を投資", zh: "将日常业务（邮件、会议记录、资料制作）的30-50%自动化，将时间投入创造性业务", en: "Automate 30-50% of daily tasks (email, meeting minutes, document creation) and invest time in creative work" },
  "academy.courseA_p4":  { ja: "AI活用のセキュリティリスクを理解し、安全な運用方法を実践", zh: "理解AI活用的安全风险，实践安全的运用方法", en: "Understand security risks of AI usage and practice safe operation methods" },
  // Course A curriculum
  "academy.a_day1_theme":    { ja: "生成AIの基礎知識とプロンプト技術", zh: "生成式AI基础知识与提示词技术", en: "Generative AI Fundamentals and Prompt Techniques" },
  "academy.a_day1_content":  { ja: "ChatGPT、Claude、Geminiの違いと使い分け、効果的な質問の仕方（プロンプトエンジニアリング）、回答精度を高めるテクニック、業務での安全な使い方とセキュリティ対策", zh: "ChatGPT、Claude、Gemini的区别与使用场景、有效提问方法（提示词工程）、提高回答精度的技巧、业务中的安全使用方法与安全对策", en: "Differences and use cases of ChatGPT, Claude, and Gemini; effective questioning (prompt engineering); techniques to improve response accuracy; safe usage and security measures for business" },
  "academy.a_day1_hours":    { ja: "8時間", zh: "8小时", en: "8 Hours" },
  "academy.a_day2_theme":    { ja: "ビジネス文書作成の自動化", zh: "商务文书撰写自动化", en: "Business Document Creation Automation" },
  "academy.a_day2_content":  { ja: "議事録の自動要約と整形、メール文面の作成（顧客対応・社内連絡）、企画書・提案書の下書き作成、報告書のフォーマット化、多言語翻訳と文章校正", zh: "会议记录自动摘要与整理、邮件文本撰写（客户对应·公司内部联络）、企划书·提案书草稿撰写、报告书格式化、多语言翻译与文章校对", en: "Auto-summarizing and formatting meeting minutes; drafting emails (customer and internal); creating proposal drafts; report formatting; multilingual translation and proofreading" },
  "academy.a_day2_hours":    { ja: "8時間", zh: "8小时", en: "8 Hours" },
  "academy.a_day3_theme":    { ja: "画像生成とビジュアル資料作成", zh: "图像生成与视觉资料制作", en: "Image Generation and Visual Material Creation" },
  "academy.a_day3_content":  { ja: "プレゼン資料用の画像作成、写真や図表からの情報抽出、PDFやスキャン文書の読み取りとテキスト化、社内資料のビジュアル化、画像編集の自動化", zh: "演示资料用图像制作、从照片和图表中提取信息、PDF和扫描文档的读取与文本化、公司内部资料的可视化、图像编辑自动化", en: "Creating images for presentations; extracting information from photos and charts; reading and digitizing PDFs and scanned documents; visualizing internal materials; automating image editing" },
  "academy.a_day3_hours":    { ja: "8時間", zh: "8小时", en: "8 Hours" },
  "academy.a_day4_theme":    { ja: "データ分析とExcel業務の効率化", zh: "数据分析与Excel业务效率化", en: "Data Analysis and Excel Workflow Optimization" },
  "academy.a_day4_content":  { ja: "Excelデータの自動集計と分析、グラフ作成と可視化、売上データや顧客データの傾向分析、データクレンジングと整形、レポート作成の自動化", zh: "Excel数据自动汇总与分析、图表制作与可视化、销售数据和客户数据趋势分析、数据清洗与整形、报告制作自动化", en: "Auto-aggregating and analyzing Excel data; creating charts and visualizations; trend analysis of sales and customer data; data cleansing and formatting; automating report creation" },
  "academy.a_day4_hours":    { ja: "8時間", zh: "8小时", en: "8 Hours" },
  "academy.a_day5_theme":    { ja: "実務演習と活用事例", zh: "实务演习与活用案例", en: "Practical Exercises and Use Cases" },
  "academy.a_day5_content":  { ja: "自分の業務での具体的な活用方法の検討、業務改善のシミュレーション、時間削減効果の測定方法、継続的な学習とスキルアップの方法、よくあるトラブルと解決法", zh: "探讨自身业务中的具体活用方法、业务改善模拟、时间削减效果测定方法、持续学习与技能提升方法、常见问题与解决方法", en: "Exploring specific applications for your work; simulating business improvements; measuring time reduction effects; continuous learning and skill development methods; common issues and solutions" },
  "academy.a_day5_hours":    { ja: "8時間", zh: "8小时", en: "8 Hours" },

  // Course B purpose list
  "academy.courseB_p1":  { ja: "プログラミング不要で独自のAIツールを開発し、チーム全体の業務を効率化", zh: "无需编程即可开发独自的AI工具，提高团队整体业务效率", en: "Develop custom AI tools without programming to streamline team-wide operations" },
  "academy.courseB_p2":  { ja: "Custom GPTsやRAGシステムを構築し、社内ナレッジを活用した専用Botを作成", zh: "构建Custom GPTs和RAG系统，创建活用公司内部知识的专用Bot", en: "Build Custom GPTs and RAG systems to create dedicated bots leveraging internal knowledge" },
  "academy.courseB_p3":  { ja: "外部ツール（Slack、Google Workspace等）とAIを連携させ、ワークフローを自動化", zh: "将外部工具（Slack、Google Workspace等）与AI联动，实现工作流自动化", en: "Integrate external tools (Slack, Google Workspace, etc.) with AI to automate workflows" },
  "academy.courseB_p4":  { ja: "部署やプロジェクト単位でのAI導入を主導できるスキルを獲得", zh: "获得能主导部门和项目单位AI导入的技能", en: "Gain skills to lead AI adoption at department and project levels" },
  // Course B curriculum
  "academy.b_day1_theme":    { ja: "業務の自動化設計", zh: "业务自动化设计", en: "Business Automation Design" },
  "academy.b_day1_content":  { ja: "自動化できる業務の見分け方、業務フローの整理と分析、効率化のポイントの特定、自動化の優先順位づけ、投資対効果の計算方法", zh: "识别可自动化业务的方法、业务流程整理与分析、效率化要点的确定、自动化优先级排序、投资回报计算方法", en: "Identifying automatable tasks; organizing and analyzing workflows; pinpointing efficiency improvements; prioritizing automation; calculating ROI" },
  "academy.b_day1_hours":    { ja: "8時間", zh: "8小时", en: "8 Hours" },
  "academy.b_day2_theme":    { ja: "カスタムGPTの作成", zh: "自定义GPT的创建", en: "Creating Custom GPTs" },
  "academy.b_day2_content":  { ja: "部署専用のAIアシスタント作成、社内マニュアルを学習させたBot開発、FAQ自動応答システムの構築、営業支援ツールの作成、カスタマーサポート用Botの開発", zh: "创建部门专用AI助手、开发学习公司内部手册的Bot、构建FAQ自动应答系统、创建营业支援工具、开发客服Bot", en: "Creating department-specific AI assistants; developing bots trained on internal manuals; building FAQ auto-response systems; creating sales support tools; developing customer support bots" },
  "academy.b_day2_hours":    { ja: "8時間", zh: "8小时", en: "8 Hours" },
  "academy.b_day3_theme":    { ja: "外部ツールとの連携", zh: "与外部工具的联动", en: "Integration with External Tools" },
  "academy.b_day3_content":  { ja: "SlackとAIの連携設定、Google Workspaceとの自動連携、Notionデータベースの活用、カレンダー予約の自動化、複数ツールを組み合わせたワークフロー構築", zh: "Slack与AI的联动设置、与Google Workspace的自动联动、Notion数据库的活用、日历预约自动化、组合多种工具构建工作流", en: "Setting up Slack-AI integration; auto-linking with Google Workspace; leveraging Notion databases; automating calendar bookings; building workflows combining multiple tools" },
  "academy.b_day3_hours":    { ja: "8時間", zh: "8小时", en: "8 Hours" },
  "academy.b_day4_theme":    { ja: "社内データを活用したAI構築", zh: "活用公司内部数据的AI构建", en: "Building AI with Internal Data" },
  "academy.b_day4_content":  { ja: "社内文書を検索できるAIの作成、過去の事例から学習するシステム、製品情報DBと連携した提案ツール、ナレッジベースの構築、データの安全な管理方法", zh: "创建可检索公司内部文档的AI、从过去案例中学习的系统、与产品信息DB联动的提案工具、知识库构建、数据的安全管理方法", en: "Creating AI that can search internal documents; systems that learn from past cases; proposal tools linked to product databases; building knowledge bases; secure data management" },
  "academy.b_day4_hours":    { ja: "8時間", zh: "8小时", en: "8 Hours" },
  "academy.b_day5_theme":    { ja: "実践ツール開発演習", zh: "实践工具开发演习", en: "Practical Tool Development Workshop" },
  "academy.b_day5_content":  { ja: "自社業務に特化したツールの設計、実際のツール構築と動作確認、チームでの使い方マニュアル作成、運用開始後の改善方法、トラブルシューティング", zh: "设计专注于自身公司业务的工具、实际工具构建与运行确认、团队使用手册的编写、运营开始后的改善方法、故障排除", en: "Designing tools specialized for your company; building and testing actual tools; creating team usage manuals; post-deployment improvement methods; troubleshooting" },
  "academy.b_day5_hours":    { ja: "8時間", zh: "8小时", en: "8 Hours" },

  // Course C purpose list
  "academy.courseC_p1":  { ja: "AIを経営判断やデータドリブンな意思決定に活用できる高度なスキルを習得", zh: "掌握将AI活用于经营判断和数据驱动决策的高级技能", en: "Master advanced skills for leveraging AI in management decisions and data-driven decision-making" },
  "academy.courseC_p2":  { ja: "組織全体のDX推進を主導し、AI導入の障壁を乗り越えるリーダーシップを発揮", zh: "主导组织整体的DX推进，发挥克服AI导入障碍的领导力", en: "Lead organization-wide DX promotion and demonstrate leadership to overcome AI adoption barriers" },
  "academy.courseC_p3":  { ja: "AI倫理、リスク管理、社内ガイドライン策定など、責任あるAI活用を実践", zh: "实践AI伦理、风险管理、公司内部指南制定等负责任的AI活用", en: "Practice responsible AI usage including AI ethics, risk management, and internal guideline development" },
  "academy.courseC_p4":  { ja: "開発したツールを組織に浸透させ、継続的な改善サイクルを構築", zh: "将开发的工具渗透到组织中，构建持续改善循环", en: "Embed developed tools across the organization and build continuous improvement cycles" },
  // Course C curriculum
  "academy.c_day1_theme":    { ja: "AIによる経営データ分析", zh: "AI经营数据分析", en: "AI-Powered Business Data Analysis" },
  "academy.c_day1_content":  { ja: "売上予測と市場分析の自動化、競合調査の効率化、KPI管理とダッシュボード作成、経営判断のためのデータ可視化、シミュレーションによる意思決定支援", zh: "销售预测与市场分析自动化、竞争调查效率化、KPI管理与仪表盘创建、经营判断的数据可视化、通过模拟支持决策", en: "Automating sales forecasting and market analysis; streamlining competitive research; KPI management and dashboard creation; data visualization for management decisions; simulation-based decision support" },
  "academy.c_day1_hours":    { ja: "8時間", zh: "8小时", en: "8 Hours" },
  "academy.c_day2_theme":    { ja: "AI活用のルール作りとリスク管理", zh: "AI活用的规则制定与风险管理", en: "AI Usage Rule-Making and Risk Management" },
  "academy.c_day2_content":  { ja: "社内AI利用ガイドラインの策定、情報セキュリティとデータ保護、著作権とコンプライアンス、AIの誤りへの対処法、トラブル発生時の対応手順", zh: "制定公司内部AI使用指南、信息安全与数据保护、著作权与合规、AI错误的应对方法、故障发生时的处理步骤", en: "Developing internal AI usage guidelines; information security and data protection; copyright and compliance; handling AI errors; incident response procedures" },
  "academy.c_day2_hours":    { ja: "8時間", zh: "8小时", en: "8 Hours" },
  "academy.c_day3_theme":    { ja: "組織へのAI導入推進", zh: "组织AI导入推进", en: "Promoting AI Adoption Across the Organization" },
  "academy.c_day3_content":  { ja: "経営層への提案方法、現場の抵抗感を減らす導入ステップ、社内教育プログラムの設計、成功事例の作り方と共有方法、部署間の連携促進", zh: "向经营层的提案方法、减少现场抵触感的导入步骤、公司内部教育项目设计、成功案例的创建与共享方法、部门间协作促进", en: "Proposing to management; adoption steps to reduce frontline resistance; designing internal training programs; creating and sharing success stories; promoting cross-departmental collaboration" },
  "academy.c_day3_hours":    { ja: "8時間", zh: "8小时", en: "8 Hours" },
  "academy.c_day4_theme":    { ja: "AI活用の定着化と改善", zh: "AI活用的固化与改善", en: "Establishing and Improving AI Usage" },
  "academy.c_day4_content":  { ja: "導入後の効果測定方法、継続的な改善プロセスの構築、利用状況のモニタリング、ユーザーフィードバックの収集と反映、マニュアルとサポート体制の整備", zh: "导入后的效果测定方法、持续改善流程的构建、使用情况监控、用户反馈的收集与反映、手册和支持体系的整备", en: "Post-deployment effectiveness measurement; building continuous improvement processes; monitoring usage; collecting and implementing user feedback; establishing manuals and support systems" },
  "academy.c_day4_hours":    { ja: "8時間", zh: "8小时", en: "8 Hours" },
  "academy.c_day5_theme":    { ja: "全社展開の戦略立案", zh: "全公司推广战略规划", en: "Company-Wide Deployment Strategy Planning" },
  "academy.c_day5_content":  { ja: "AI活用のロードマップ作成、投資計画とROI試算、段階的な展開計画の策定、社内推進チームの組織化、長期的なDX戦略の構築", zh: "AI活用路线图制定、投资计划与ROI估算、分阶段推广计划制定、公司内部推进团队的组织化、长期DX战略的构建", en: "Creating AI utilization roadmaps; investment planning and ROI estimation; developing phased deployment plans; organizing internal promotion teams; building long-term DX strategies" },
  "academy.c_day5_hours":    { ja: "8時間", zh: "8小时", en: "8 Hours" },
  // Academy table header for learning content
  "academy.th_content_label": { ja: "学習内容", zh: "学习内容", en: "Learning Content" },

  // ========== REAL ESTATE DX - Course Detail Content ==========
  // Course A purpose list
  "realestate.courseA_p1":  { ja: "間接業務の圧倒的な圧縮を実現し、全社的な作業時間25%削減を達成", zh: "实现间接业务的大幅压缩，达成全公司工作时间削减25%", en: "Achieve overwhelming compression of indirect tasks, reaching 25% company-wide work time reduction" },
  "realestate.courseA_p2":  { ja: "全員がITの基礎を持つことで、社内の問い合わせ対応や確認作業の時間を削減", zh: "通过全员掌握IT基础，削减公司内部问询对应和确认作业的时间", en: "Reduce time spent on internal inquiries and verification by ensuring all staff have IT fundamentals" },
  "realestate.courseA_p3":  { ja: "検索・確認ロスの削減：ファイル探しや日程調整の時間をほぼゼロに", zh: "削减检索·确认损耗：将文件查找和日程调整时间几乎降为零", en: "Reduce search and verification losses: minimize time spent finding files and scheduling to near zero" },
  "realestate.courseA_p4":  { ja: "AI活用により、メールや議事録作成時間を半分以下に", zh: "通过AI活用，将邮件和会议记录撰写时间减少一半以上", en: "Cut email and meeting minutes creation time by more than half through AI utilization" },
  // Course A curriculum
  "realestate.a_day1_theme":    { ja: "脱・物理作業（FAX・ハンコ・電話）", zh: "脱离物理作业（FAX·印章·电话）", en: "Moving Beyond Physical Tasks (Fax, Stamps, Phone)" },
  "realestate.a_day1_content":  { ja: "ビジネスチャット導入、インターネットFAXと電子契約の操作実習、複合機スキャンとOCR活用による「紙のデータ化」", zh: "商务聊天导入、互联网FAX和电子合同操作实习、复合机扫描与OCR活用实现\"纸张数据化\"", en: "Introducing business chat; hands-on with internet fax and e-contracts; digitizing paper through scanner and OCR" },
  "realestate.a_day1_hours":    { ja: "7時間", zh: "7小时", en: "7 Hours" },
  "realestate.a_day2_theme":    { ja: "クラウド整理と検索術", zh: "云端整理与检索术", en: "Cloud Organization and Search Techniques" },
  "realestate.a_day2_content":  { ja: "Google Drive / Box等のルール作りと共有設定、共同編集・版数管理、必要な情報に3秒で辿り着く検索テクニック", zh: "Google Drive/Box等的规则制定与共享设置、协同编辑·版本管理、3秒内找到所需信息的检索技巧", en: "Setting up rules and sharing for Google Drive/Box; collaborative editing and version control; search techniques to find information in 3 seconds" },
  "realestate.a_day2_hours":    { ja: "7時間", zh: "7小时", en: "7 Hours" },
  "realestate.a_day3_theme":    { ja: "生成AIによる事務代行", zh: "生成式AI的事务代行", en: "Office Task Delegation via Generative AI" },
  "realestate.a_day3_content":  { ja: "ChatGPTによる議事録要約・メール下書き作成、Excel関数・マクロをAIに書かせる方法、クレーム対応文面の自動生成と調整", zh: "用ChatGPT进行会议记录摘要·邮件草稿撰写、让AI编写Excel函数·宏的方法、投诉应对文本的自动生成与调整", en: "Meeting minutes summarization and email drafting with ChatGPT; having AI write Excel formulas and macros; auto-generating and adjusting complaint response texts" },
  "realestate.a_day3_hours":    { ja: "7時間", zh: "7小时", en: "7 Hours" },
  "realestate.a_day4_theme":    { ja: "タスク・スケジュール管理", zh: "任务·日程管理", en: "Task and Schedule Management" },
  "realestate.a_day4_content":  { ja: "カレンダー共有による会議日程調整の自動化、タスク管理ツールでの進捗可視化、確認作業をなくすフロー構築", zh: "通过日历共享实现会议日程调整自动化、用任务管理工具实现进度可视化、构建消除确认作业的流程", en: "Automating meeting scheduling via shared calendars; visualizing progress with task management tools; building workflows that eliminate verification tasks" },
  "realestate.a_day4_hours":    { ja: "7時間", zh: "7小时", en: "7 Hours" },
  "realestate.a_day5_theme":    { ja: "業務棚卸しとやめる決断", zh: "业务盘点与停止的决断", en: "Business Inventory and Decisions to Discontinue" },
  "realestate.a_day5_content":  { ja: "自部署のアナログ業務洗い出しワークショップ、デジタル化によって廃止できる帳票・会議の決定、明日からの削減目標宣言", zh: "本部门模拟业务梳理工作坊、确定可通过数字化废止的表单和会议、宣布明天起的削减目标", en: "Workshop identifying analog tasks in your department; deciding which forms and meetings to abolish through digitization; declaring reduction targets starting tomorrow" },
  "realestate.a_day5_hours":    { ja: "7時間", zh: "7小时", en: "7 Hours" },

  // Course B purpose list
  "realestate.courseB_p1":  { ja: "営業マンの事務作業と移動時間を削り、「接客」と「追客」に充てることで成約数を伸ばす", zh: "削减营业人员的事务作业和移动时间，将其用于\"接客\"和\"追客\"以增加成交数", en: "Cut salespeople's administrative work and travel time, redirecting it to customer service and follow-ups to increase closings" },
  "realestate.courseB_p2":  { ja: "AIで物件写真や紹介文のクオリティを上げ、ポータルサイトでのクリック率を向上", zh: "用AI提升物件照片和介绍文的质量，提高门户网站的点击率", en: "Improve property photo and listing quality with AI to increase portal site click-through rates" },
  "realestate.courseB_p3":  { ja: "動画やSNSで従来の媒体では獲得できなかった新規層を開拓", zh: "通过视频和SNS开拓传统媒体无法获取的新客户层", en: "Reach new audiences through video and social media that traditional channels couldn't capture" },
  "realestate.courseB_p4":  { ja: "追客メール作成をAIで高速化し、連絡頻度を高めることで他社への流出を防止", zh: "用AI加速追客邮件的撰写，通过提高联络频率防止客户流向竞争对手", en: "Speed up follow-up email creation with AI, increasing contact frequency to prevent customer loss to competitors" },
  // Course B curriculum
  "realestate.b_day1_theme":    { ja: "スマホ完結・高速レスポンス", zh: "手机完结·高速响应", en: "Smartphone-Complete, High-Speed Response" },
  "realestate.b_day1_content":  { ja: "PCを開かずにスマホだけで図面送付・日程調整する技術、音声入力による移動中の日報・メール作成、LINE WORKS等を使ったチャット追客術", zh: "不打开PC仅用手机发送图纸和调整日程的技术、移动中使用语音输入撰写日报和邮件、使用LINE WORKS等的聊天追客术", en: "Sending floor plans and scheduling via smartphone only; creating daily reports and emails by voice input while on the move; chat follow-up techniques using LINE WORKS" },
  "realestate.b_day1_hours":    { ja: "7時間", zh: "7小时", en: "7 Hours" },
  "realestate.b_day2_theme":    { ja: "AI物件PR・画像生成", zh: "AI物件PR·图像生成", en: "AI Property PR and Image Generation" },
  "realestate.b_day2_content":  { ja: "ChatGPTによる「刺さる」物件紹介文の量産（ターゲット別）、画像生成AIでのバーチャルステージング、写真の明るさ補正・不要物除去の即時編集", zh: "用ChatGPT批量制作\"打动人心\"的物件介绍文（按目标群体分类）、用图像生成AI进行虚拟置景、照片亮度调整·不需要物体去除的即时编辑", en: "Mass-producing compelling property descriptions by target audience with ChatGPT; virtual staging with image generation AI; instant photo editing for brightness and object removal" },
  "realestate.b_day2_hours":    { ja: "7時間", zh: "7小时", en: "7 Hours" },
  "realestate.b_day3_theme":    { ja: "動画・SNS集客", zh: "视频·SNS集客", en: "Video and Social Media Customer Acquisition" },
  "realestate.b_day3_content":  { ja: "スマホ1台で撮るルームツアー動画撮影テクニック、AI動画アプリでの字幕・編集自動化、TikTok / Instagramリールでの物件拡散ノウハウ", zh: "用一部手机拍摄房间参观视频的技巧、用AI视频应用自动添加字幕和编辑、TikTok/Instagram Reels的物件推广技巧", en: "Room tour video techniques with just a smartphone; automating subtitles and editing with AI video apps; property promotion know-how on TikTok/Instagram Reels" },
  "realestate.b_day3_hours":    { ja: "7時間", zh: "7小时", en: "7 Hours" },
  "realestate.b_day4_theme":    { ja: "CRMと自動追客", zh: "CRM与自动追客", en: "CRM and Automated Follow-Up" },
  "realestate.b_day4_content":  { ja: "顧客管理システムへの入力習慣化と名刺管理、長期検討客へのAI作成メールによる自動フォロー、過去の失注客リストからの再アプローチ手法", zh: "养成客户管理系统输入习惯与名片管理、用AI创建邮件对长期考虑客户的自动跟进、从过去失单客户名单中重新接触的方法", en: "Building CRM input habits and business card management; automated follow-up for long-term prospects via AI-created emails; re-approach techniques from past lost customer lists" },
  "realestate.b_day4_hours":    { ja: "7時間", zh: "7小时", en: "7 Hours" },
  "realestate.b_day5_theme":    { ja: "オンライン接客・IT重説", zh: "在线接客·IT重说", en: "Online Customer Service and IT-Based Important Explanations" },
  "realestate.b_day5_content":  { ja: "Zoom / Teamsでのオンライン内見・接客スキル、IT重説による契約手続きの時短、Googleマップ・ストリートビューを使った現地調査の短縮", zh: "Zoom/Teams在线看房和接客技巧、IT重说缩短合同手续时间、使用Google地图·街景缩短现场调查时间", en: "Online viewing and customer service skills via Zoom/Teams; shortening contract procedures with IT-based explanations; reducing site surveys using Google Maps and Street View" },
  "realestate.b_day5_hours":    { ja: "7時間", zh: "7小时", en: "7 Hours" },

  // Course C purpose list
  "realestate.courseC_p1":  { ja: "リーダー層が自動化の仕組み（RPA）を構築し、初級コースの効果を持続・拡大", zh: "领导层构建自动化机制（RPA），持续和扩大初级课程的效果", en: "Leaders build automation mechanisms (RPA) to sustain and expand the effects of beginner courses" },
  "realestate.courseC_p2":  { ja: "反響情報の転記や日報集計など、毎日発生する単純作業をロボットに任せて確実に時間を削減", zh: "将反馈信息抄录和日报汇总等每天发生的简单作业交给机器人，确实削减时间", en: "Delegate daily repetitive tasks like data transcription and report aggregation to robots for reliable time savings" },
  "realestate.courseC_p3":  { ja: "データで「レスポンス速度」や「媒体の反響」を見える化し、的確な指導で客獲率を底上げ", zh: "用数据可视化\"响应速度\"和\"媒体反馈\"，通过精准指导提升客户获取率", en: "Visualize response speed and media performance with data, boosting customer acquisition rates through precise guidance" },
  "realestate.courseC_p4":  { ja: "組織全体のDXロードマップを策定し、変革を定着化", zh: "制定组织整体的DX路线图，使变革固化", en: "Develop an organization-wide DX roadmap and establish lasting transformation" },
  // Course C curriculum
  "realestate.c_day1_theme":    { ja: "業務フロー可視化とボトルネック発見", zh: "业务流程可视化与瓶颈发现", en: "Business Flow Visualization and Bottleneck Discovery" },
  "realestate.c_day1_content":  { ja: "現状の業務フローチャート作成と「ムダ」の特定、SaaSツール（CRM、ポータル、電子契約）の連携設計、API連携によるデータ入力の二度手間解消", zh: "制作现状业务流程图并确定\"浪费\"、SaaS工具（CRM、门户、电子合同）的联动设计、通过API联动消除数据输入的重复劳动", en: "Creating current workflow charts and identifying waste; designing SaaS tool integration (CRM, portals, e-contracts); eliminating duplicate data entry through API integration" },
  "realestate.c_day1_hours":    { ja: "7時間", zh: "7小时", en: "7 Hours" },
  "realestate.c_day2_theme":    { ja: "ノーコード業務自動化（RPA）", zh: "无代码业务自动化（RPA）", en: "No-Code Business Automation (RPA)" },
  "realestate.c_day2_content":  { ja: "Power Automate Desktop等のRPAツール基礎、「反響メールのExcel転記」「定型帳票の作成」の自動化ロボ作成、人間が寝ている間に終わらせる業務の選定", zh: "Power Automate Desktop等RPA工具基础、\"反馈邮件Excel抄录\"\"定型表单制作\"的自动化机器人创建、选定人类睡觉期间可完成的业务", en: "RPA tool fundamentals with Power Automate Desktop; creating automation bots for email-to-Excel transcription and standard form generation; selecting tasks robots can complete overnight" },
  "realestate.c_day2_hours":    { ja: "7時間", zh: "7小时", en: "7 Hours" },
  "realestate.c_day3_theme":    { ja: "デジタルマーケティング・MA", zh: "数字营销·MA", en: "Digital Marketing and Marketing Automation" },
  "realestate.c_day3_content":  { ja: "Googleアナリティクス等でのWeb反響分析、MA（マーケティングオートメーション）によるステップメール設計、LINE公式アカウントの自動応答シナリオ構築", zh: "用Google Analytics等进行Web反馈分析、通过MA（营销自动化）设计阶梯邮件、LINE官方账号自动回复场景构建", en: "Web response analysis with Google Analytics; designing step emails with marketing automation (MA); building auto-response scenarios for LINE official accounts" },
  "realestate.c_day3_hours":    { ja: "7時間", zh: "7小时", en: "7 Hours" },
  "realestate.c_day4_theme":    { ja: "データドリブン・マネジメント", zh: "数据驱动管理", en: "Data-Driven Management" },
  "realestate.c_day4_content":  { ja: "BIツール（Looker Studio等）でのリアルタイムダッシュボード作成、担当者別のレスポンス速度や成約率の可視化、AI査定・市場データを用いたオーナー提案", zh: "用BI工具（Looker Studio等）创建实时仪表盘、按负责人的响应速度和成交率可视化、使用AI评估和市场数据进行业主提案", en: "Creating real-time dashboards with BI tools (Looker Studio); visualizing response speed and closing rates by staff member; owner proposals using AI valuations and market data" },
  "realestate.c_day4_hours":    { ja: "7時間", zh: "7小时", en: "7 Hours" },
  "realestate.c_day5_theme":    { ja: "DXロードマップと定着化", zh: "DX路线图与固化", en: "DX Roadmap and Establishment" },
  "realestate.c_day5_content":  { ja: "「デジタルアレルギー」社員への指導・巻き込み方、動画マニュアル作成による教育コスト削減、自店舗の「作業時間削減・客獲アップ」実行計画の発表", zh: "对\"数字过敏\"员工的指导和融入方法、通过视频手册制作削减教育成本、发表自店铺\"工作时间削减·客户获取提升\"执行计划", en: "Coaching and engaging digitally reluctant staff; reducing training costs through video manuals; presenting your store's action plan for work time reduction and customer acquisition improvement" },
  "realestate.c_day5_hours":    { ja: "7時間", zh: "7小时", en: "7 Hours" },

  // Shared table headers for realestate
  "realestate.th_theme":   { ja: "テーマ", zh: "主题", en: "Theme" },
  "realestate.th_content": { ja: "学習内容", zh: "学习内容", en: "Learning Content" },
  "realestate.th_hours":   { ja: "時間", zh: "时间", en: "Hours" }
};

// ========== i18n ENGINE ==========

/**
 * Get a translation by key and language
 */
function t(key, lang) {
  var entry = translations[key];
  if (!entry) return null;
  return entry[lang] || entry["ja"] || null;
}

/**
 * Detect current page prefix for _title and _description keys
 */
function getPagePrefix() {
  var path = window.location.pathname;
  var filename = path.split("/").pop() || "index.html";
  filename = filename.replace(".html", "");
  var map = {
    "index":          "index",
    "":               "index",
    "about":          "about",
    "whitepaper":     "wp",
    "services":       "services",
    "research":       "research",
    "scholarship":    "scholarship",
    "kaya":           "kaya",
    "dx-program":     "dx",
    "ai-dx-academy":  "academy",
    "realestate-dx":  "realestate"
  };
  return map[filename] || "index";
}

/**
 * Apply language to the page
 */
function applyLanguage(lang) {
  // Validate language
  if (["ja", "zh", "en"].indexOf(lang) === -1) {
    lang = "ja";
  }

  // Update <html lang>
  document.documentElement.setAttribute("lang", lang);

  // Save preference
  try {
    localStorage.setItem("ears_lang", lang);
  } catch (e) {}

  // Translate [data-i18n] elements (textContent)
  var textElements = document.querySelectorAll("[data-i18n]");
  for (var i = 0; i < textElements.length; i++) {
    var key = textElements[i].getAttribute("data-i18n");
    var value = t(key, lang);
    if (value !== null) {
      textElements[i].textContent = value;
    }
  }

  // Translate [data-i18n-html] elements (innerHTML)
  var htmlElements = document.querySelectorAll("[data-i18n-html]");
  for (var j = 0; j < htmlElements.length; j++) {
    var htmlKey = htmlElements[j].getAttribute("data-i18n-html");
    var htmlValue = t(htmlKey, lang);
    if (htmlValue !== null) {
      htmlElements[j].innerHTML = htmlValue;
    }
  }

  // Update page title
  var prefix = getPagePrefix();
  var titleKey = prefix + ".title";
  var titleValue = t(titleKey, lang);
  if (titleValue) {
    document.title = titleValue;
  }

  // Update meta description if key exists
  var descKey = prefix + ".description";
  var descValue = t(descKey, lang);
  if (descValue) {
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", descValue);
    }
  }

  // Update active button styling
  var langBtns = document.querySelectorAll(".lang-btn");
  for (var k = 0; k < langBtns.length; k++) {
    if (langBtns[k].getAttribute("data-lang") === lang) {
      langBtns[k].classList.add("active");
    } else {
      langBtns[k].classList.remove("active");
    }
  }
}

/**
 * Create and inject the language switcher (globe icon + dropdown)
 */
function createLangSwitcher() {
  var headerInner = document.querySelector(".header-main-nav-inner");
  if (!headerInner) return;

  var switcher = document.createElement("div");
  switcher.className = "lang-globe";
  switcher.innerHTML =
    '<button class="lang-globe-btn" aria-label="Language">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="12" cy="12" r="10"/>' +
        '<path d="M2 12h20"/>' +
        '<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z"/>' +
      '</svg>' +
    '</button>' +
    '<ul class="lang-dropdown">' +
      '<li><button class="lang-btn" data-lang="ja">日本語</button></li>' +
      '<li><button class="lang-btn" data-lang="zh">中文</button></li>' +
      '<li><button class="lang-btn" data-lang="en">English</button></li>' +
    '</ul>';

  var hamburger = headerInner.querySelector(".hamburger");
  if (hamburger) {
    headerInner.insertBefore(switcher, hamburger);
  } else {
    headerInner.appendChild(switcher);
  }

  // Toggle dropdown on globe click
  var globeBtn = switcher.querySelector(".lang-globe-btn");
  var dropdown = switcher.querySelector(".lang-dropdown");

  globeBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    dropdown.classList.toggle("open");
  });

  document.addEventListener("click", function () {
    dropdown.classList.remove("open");
  });

  var buttons = switcher.querySelectorAll(".lang-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
      applyLanguage(this.getAttribute("data-lang"));
      dropdown.classList.remove("open");
    });
  }
}

/**
 * Inject styles for the globe language switcher
 */
function injectLangSwitcherStyles() {
  var style = document.createElement("style");
  style.textContent =
    ".lang-globe {" +
    "  position: relative;" +
    "  flex-shrink: 0;" +
    "  margin-left: 32px;" +
    "}" +
    ".lang-globe-btn {" +
    "  background: none;" +
    "  border: none;" +
    "  cursor: pointer;" +
    "  color: #666;" +
    "  padding: 6px;" +
    "  display: flex;" +
    "  align-items: center;" +
    "  justify-content: center;" +
    "  border-radius: 50%;" +
    "  transition: color 0.2s, background 0.2s;" +
    "}" +
    ".lang-globe-btn:hover {" +
    "  color: #C9A96E;" +
    "  background: rgba(201,169,110,0.08);" +
    "}" +
    ".lang-dropdown {" +
    "  display: none;" +
    "  position: absolute;" +
    "  top: 100%;" +
    "  right: 0;" +
    "  margin-top: 6px;" +
    "  background: #fff;" +
    "  border: 1px solid #e0e8f0;" +
    "  border-radius: 8px;" +
    "  box-shadow: 0 8px 24px rgba(0,0,0,0.12);" +
    "  padding: 4px 0;" +
    "  min-width: 120px;" +
    "  z-index: 1100;" +
    "  list-style: none;" +
    "}" +
    ".lang-dropdown.open { display: block; }" +
    ".lang-btn {" +
    "  display: block;" +
    "  width: 100%;" +
    "  background: none;" +
    "  border: none;" +
    "  padding: 8px 16px;" +
    "  font-size: 0.8rem;" +
    "  cursor: pointer;" +
    "  color: #555;" +
    "  text-align: left;" +
    "  transition: background 0.15s, color 0.15s;" +
    "  font-family: inherit;" +
    "  white-space: nowrap;" +
    "}" +
    ".lang-btn:hover {" +
    "  background: #f0f4f8;" +
    "  color: #00509e;" +
    "}" +
    ".lang-btn.active {" +
    "  color: #00509e;" +
    "  font-weight: 700;" +
    "}" +
    "@media(max-width:768px){" +
    "  .lang-globe { margin-left: auto; }" +
    "}";
  document.head.appendChild(style);
}

/**
 * Initialize i18n system on DOMContentLoaded
 */
document.addEventListener("DOMContentLoaded", function () {
  // Get saved language or default to Japanese
  var savedLang = "ja";
  try {
    savedLang = localStorage.getItem("ears_lang") || "ja";
  } catch (e) {}

  // Validate
  if (["ja", "zh", "en"].indexOf(savedLang) === -1) {
    savedLang = "ja";
  }

  // Inject styles
  injectLangSwitcherStyles();

  // Create language switcher in header
  createLangSwitcher();

  // Apply saved language
  applyLanguage(savedLang);
});
