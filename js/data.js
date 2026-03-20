// 質問データ (12問)
const questionsData = [
    {
        id: "q_surgery",
        text: "手術や処置など、直接手を動かす「手技」を行うことに強い魅力を感じる。",
    },
    {
        id: "q_chronic",
        text: "患者さんと長期間にわたってゆっくり向き合い、伴走するような医療がしたい。",
    },
    {
        id: "q_acute",
        text: "一刻を争うような、救急・急性の重症患者を救命するスリリングな現場に惹かれる。",
    },
    {
        id: "q_general",
        text: "特定の臓器にかたよらず、「全身を診る」ジェネラリストになりたい。",
    },
    {
        id: "q_logic",
        text: "複雑な病態の謎を、豊富な知識と論理的な思考で解き明かすのが好きだ。",
    },
    {
        id: "q_micro",
        text: "顕微鏡を用いた細かい手作業や、1ミリ単位の精密な操作が得意・好きだ。",
    },
    {
        id: "q_image",
        text: "画像や組織を見て、病気の本質を分析・診断する「裏方のプロフェッショナル」に憧れる。",
    },
    {
        id: "q_special",
        text: "「この分野なら誰にも負けない」と言える、特定の臓器や部位のスペシャリストになりたい。",
    },
    {
        id: "q_cancer",
        text: "がん（悪性腫瘍）の診断や治療、あるいは緩和ケアに深く関わりたい。",
    },
    {
        id: "q_visible",
        text: "治療の結果が、見た目や機能の回復として目に見えて分かりやすい方が良い。",
    },
    {
        id: "q_women_child",
        text: "女性や子どもなど、特定の対象やライフステージに特化した医療に興味がある。",
    },
    {
        id: "q_mental",
        text: "患者さんと会話し、心理的・社会的・環境的な背景をも含めてアプローチしたい。",
    }
];

// 各診療科のデータと、各質問への重み付け (Score Map)
const specialtiesData = [
    // --- 内科系 ---
    { id: "int_general", name: "総合内科", category: "内科系", icon: "🩺", description: "全身の臓器を広く診て、他の科で診断がつかないような複雑な症例の謎解きを行います。幅広い知識と問診技術を駆使するジェネラリストです。", scores: { q_general: 3, q_logic: 2, q_special: -3, q_surgery: -2, q_mental: 1 } },
    { id: "int_cardio", name: "循環器内科", category: "内科系", icon: "🫀", description: "心臓や血管の疾患を扱います。カテーテル治療など内科でありながら手技が多く、急性期で劇的に患者を救うダイナミズムがあります。", scores: { q_acute: 3, q_surgery: 2, q_logic: 1, q_visible: 1, q_general: -1 } },
    { id: "int_respiratory", name: "呼吸器内科", category: "内科系", icon: "🫁", description: "肺がん、感染症、喘息などを扱います。画像診断能力が求められ、特に肺がんの化学療法など、がんと向き合う機会の多い診療科です。", scores: { q_cancer: 2, q_logic: 1, q_image: 1, q_chronic: 1, q_surgery: -1 } },
    { id: "int_gastro", name: "消化器内科", category: "内科系", icon: "🍵", description: "胃腸から肝臓・胆嚢・膵臓まで幅広い臓器を扱います。内視鏡という強力な武器を持ち、診断から治療まで完結できるのが魅力です。", scores: { q_surgery: 2, q_special: 1, q_cancer: 1, q_general: 1, q_logic: 1 } },
    { id: "int_nephro", name: "腎臓・内分泌内科", category: "内科系", icon: "💧", description: "電解質やホルモンの異常という、目に見えないミクロな病態を論理的に解明する科です。じっくりと頭を使うことが好きな人に向いています。", scores: { q_logic: 3, q_chronic: 2, q_surgery: -2, q_acute: -1, q_visible: -2 } },
    { id: "int_diabetes", name: "糖尿病・代謝内科", category: "内科系", icon: "🍎", description: "患者さんの生活習慣に深く入り込み、生涯にわたって伴走する診療科です。薬物治療だけでなく、食事や運動のコーチング要素も強いです。", scores: { q_chronic: 3, q_mental: 2, q_general: 1, q_acute: -2, q_surgery: -2 } },
    { id: "int_hema", name: "血液・腫瘍内科", category: "内科系", icon: "🩸", description: "白血病などの血液疾患や、各種臓器の固形がんの薬物治療を専門とします。シビアな疾患に強力な治療で立ち向かう熱いマインドが求められます。", scores: { q_cancer: 3, q_acute: 1, q_chronic: 1, q_logic: 1, q_surgery: -1 } },
    { id: "int_rheuma", name: "アレルギー・リウマチ内科", category: "内科系", icon: "🧬", description: "全身性の自己免疫疾患を扱います。全身のあらゆる臓器に症状が出るため、内科医としての幅広い知識と、患者と長期間付き合う姿勢が必要です。", scores: { q_chronic: 2, q_logic: 2, q_general: 2, q_surgery: -2, q_acute: -1 } },
    { id: "int_neuro", name: "脳神経内科", category: "内科系", icon: "🧠", description: "詳細な神経診察という「匠の技」から、病変部位をピタリと当てる醍醐味があります。論理的推論の極致とも言える診療科です。", scores: { q_logic: 3, q_chronic: 1, q_special: 1, q_surgery: -2, q_acute: 1 } },

    // --- 外科系 ---
    { id: "surg_gastro", name: "消化器外科", category: "外科系", icon: "🔪", description: "最もメジャーな外科の一つ。多くのがんの手術を手がけ、ダイナミックな切除から繊細な吻合まで、外科医としての腕が試されます。", scores: { q_surgery: 3, q_cancer: 2, q_special: 1, q_logic: 1, q_mental: -1 } },
    { id: "surg_breast", name: "乳腺外科", category: "外科系", icon: "🎀", description: "手術だけでなく、薬物治療や放射線治療のコーディネートまで、乳がんのすべてを担います。女性患者に寄り添う力が求められます。", scores: { q_women_child: 3, q_cancer: 2, q_surgery: 1, q_chronic: 1, q_acute: -1 } },
    { id: "surg_ortho", name: "整形外科", category: "外科系", icon: "🦴", description: "骨や関節、筋肉のプロフェッショナル。「歩けなかった人が歩けるようになる」など、結果が非常に目に見えやすく、明るい雰囲気の科です。", scores: { q_visible: 3, q_surgery: 2, q_special: 2, q_cancer: -1, q_mental: -1 } },
    { id: "surg_neuro", name: "脳神経外科", category: "外科系", icon: "🔬", description: "脳や脊髄の疾患を手術します。顕微鏡下の極めて繊細な手技が求められ、救急疾患も多くタフさが求められるプロフェッショナルな世界です。", scores: { q_micro: 3, q_acute: 2, q_surgery: 2, q_special: 1, q_chronic: -1 } },
    { id: "surg_cardio", name: "心臓血管外科", category: "外科系", icon: "🫀", description: "心臓そのものを止めて手術を行うなど、非常にダイナミックで生命の危機に直結する手術を行います。強靭な精神力と高度な技術が必要です。", scores: { q_acute: 3, q_surgery: 3, q_micro: 1, q_chronic: -2, q_mental: -1 } },
    { id: "surg_respiratory", name: "呼吸器外科", category: "外科系", icon: "🫁", description: "主に肺がんなどの手術を担当します。内視鏡手術（胸腔鏡）の比率が高く、繊細で解剖学的な知識に基づく手技が要求されます。", scores: { q_cancer: 2, q_surgery: 2, q_special: 1, q_general: -1 } },
    { id: "surg_pediatric", name: "小児外科", category: "外科系", icon: "👶", description: "新生児から小児までの外科疾患全般を扱います。「特定の臓器」ではなく「小児というひとつの生命」をまるごと外科的に診る特殊な科です。", scores: { q_women_child: 3, q_surgery: 2, q_general: 1, q_special: -1 } },

    // --- その他・専門診療科 ---
    { id: "sp_derma", name: "皮膚科", category: "その他・専門", icon: "✋", description: "「見て診断する」視覚的なスキルが最も要求される科。良性疾患から悪性腫瘍、アレルギーまで幅広く、マイナー外科としての側面も強いです。", scores: { q_visible: 2, q_image: 1, q_special: 2, q_acute: -1 } },
    { id: "sp_ophtha", name: "眼科", category: "その他・専門", icon: "👁️", description: "白内障手術などを代表とする、顕微鏡下での非常に繊細なマイクロサージャリーの極致。視力回復という結果が目に見えやすい科です。", scores: { q_micro: 3, q_visible: 2, q_special: 2, q_surgery: 1, q_general: -2 } },
    { id: "sp_ent", name: "耳鼻咽喉・頭頸部外科", category: "その他・専門", icon: "👂", description: "耳・鼻・喉という狭い空間での繊細な処置・手術に加え、顔面から首にかけてのダイナミックながん手術まで、非常に守備範囲の広い科です。", scores: { q_micro: 2, q_surgery: 1, q_special: 2, q_cancer: 1, q_general: -1 } },
    { id: "sp_obgyn", name: "産婦人科", category: "その他・専門", icon: "🍼", description: "生命の誕生に立ち会う産科と、女性特有の疾患を扱う婦人科。内科的アプローチと外科的手術の両方を駆使して女性の一生を支えます。", scores: { q_women_child: 3, q_surgery: 1, q_acute: 1, q_special: 1 } },
    { id: "sp_uro", name: "泌尿器科", category: "その他・専門", icon: "🚽", description: "腎臓から膀胱、前立腺まで尿路系を扱います。ロボット手術の最先端を走りつつ、内科的診断や抗がん剤治療まで自科で完結できるのが魅力です。", scores: { q_special: 2, q_surgery: 1, q_cancer: 1, q_visible: 1, q_general: -1 } },
    { id: "sp_emergency", name: "救急科", category: "その他・専門", icon: "🚑", description: "様々な疾患の初期対応・蘇生を行う「生命危機管理のスペシャリスト」。どんな患者であっても立ち向かう強さとスピードが求められます。", scores: { q_acute: 3, q_general: 2, q_surgery: 1, q_chronic: -3, q_special: -2 } },
    { id: "sp_anesthesia", name: "麻酔科", category: "その他・専門", icon: "💉", description: "手術中の患者の全身状態を管理する、生理学・薬理学のプロフェッショナル。バイタルサインを自らの手でコントロールする職人的な仕事です。", scores: { q_logic: 2, q_acute: 2, q_special: 1, q_surgery: 1, q_mental: -2 } },
    { id: "sp_rad_diag", name: "放射線診断科", category: "その他・専門", icon: "🖥️", description: "CTやMRIの画像を読み解き、主治医に診断を伝える「Doctor of Doctors」。画像からの推理力と幅広い知識が求められます。", scores: { q_image: 3, q_logic: 2, q_general: 1, q_surgery: -2, q_mental: -1 } },
    { id: "sp_rad_thera", name: "放射線治療科", category: "その他・専門", icon: "☢️", description: "がん治療の3本柱の1つ。患者への負担が少ない治療を提供します。画像や物理学の知見と、がん患者に寄り添うマインドが必要です。", scores: { q_cancer: 3, q_image: 2, q_chronic: 1, q_surgery: -2, q_acute: -2 } },
    { id: "sp_psychiatry", name: "精神科", category: "その他・専門", icon: "🛋️", description: "患者さんの言葉や行動から心身の不調を診断・治療します。対話と傾聴を重んじ、人間の心や社会背景に深く興味がある人に向いています。", scores: { q_mental: 3, q_chronic: 2, q_surgery: -3, q_image: -2, q_micro: -2 } },
    { id: "sp_rehab", name: "リハビリテーション科", category: "その他・専門", icon: "🚶", description: "疾患そのものの治癒というより「機能の回復・維持」に焦点を当てます。多職種チームのリーダーとして患者のQOL向上に尽力します。", scores: { q_visible: 2, q_chronic: 2, q_mental: 1, q_acute: -2, q_surgery: -1 } },
    { id: "sp_patho", name: "病理診断科", category: "その他・専門", icon: "🔬", description: "採取された細胞や組織を顕微鏡で観察し、最終診断を下します。すべての診療科の基盤を支える、極めて重要かつ知的な裏方仕事です。", scores: { q_image: 3, q_logic: 2, q_cancer: 1, q_general: 1, q_mental: -2 } }
];
