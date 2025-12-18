export type CardLayer = "01 / CONTEXT" | "02 / CORE" | "03 / IMPACT" | "00 / INBOX";

export interface ZenCard {
    id: string;
    x: number;
    y: number;
    layer: CardLayer;
    term_cn: string;
    term_en: string;
    def: string;
    decode: string;
    links: string[];
}

export const INITIAL_DATA: ZenCard[] = [
    // 01. CONTEXT
    {
        layer: "01 / CONTEXT",
        id: "01",
        x: 0, y: 0,
        term_cn: "无目的",
        term_en: "PURPOSELESSNESS",
        def: "不为击中靶子而射，不为成功而做。",
        decode: "西方逻辑强调因果与目的，而禅宗射箭要求彻底放弃‘击中’的欲望。越是想射中，越是射不中。这是否定之否定的起点。",
        links: ["02", "06"]
    },
    {
        layer: "01 / CONTEXT",
        id: "02",
        x: 250, y: 0,
        term_cn: "悖论",
        term_en: "THE PARADOX",
        def: "如果你瞄准，你就射偏了。",
        decode: "理性的控制会产生肌肉的紧张与精神的滞留。真正的瞄准是心与目标的合一，而非眼睛与靶心的对齐。这是学习者遇到的第一道高墙。",
        links: ["01", "07"]
    },
    {
        layer: "01 / CONTEXT",
        id: "03",
        x: 0, y: 300,
        term_cn: "呼吸",
        term_en: "BREATHING",
        def: "连接意识与无意识的唯一桥梁。",
        decode: "正确的呼吸不是生理动作，而是精神仪式。吸气是接纳，呼气是释放。在极度的放松中保持极度的警觉，呼吸使身体成为空的容器。",
        links: ["04"]
    },
    {
        layer: "01 / CONTEXT",
        id: "04",
        x: 250, y: 300,
        term_cn: "紧握",
        term_en: "TENSION",
        def: "初学者的僵硬，源于‘我’在控制。",
        decode: "像婴儿握住手指一样握弓——有力却不僵硬。当‘自我’试图主宰肌肉时，动作就会断裂。必须学会像皮肤脱落一样自然地松开。",
        links: ["05"]
    },
    {
        layer: "01 / CONTEXT",
        id: "05",
        x: 500, y: 300,
        term_cn: "等待",
        term_en: "WAITING",
        def: "在张力达到顶峰时的极度忍耐。",
        decode: "不是你在等待放箭的时机，而是等待时机成熟。这是一种没有焦躁的期待，如同果实成熟前的静默，直到它自然坠落。",
        links: ["07"]
    },

    // 02. CORE
    {
        layer: "02 / CORE",
        id: "06",
        x: 500, y: 0,
        term_cn: "无心",
        term_en: "MUSHIN",
        def: "心无杂念，亦无‘无念’之念。",
        decode: "Mushin (No-Mind) 并非空白的死寂，而是一面镜子。它如实反映万物，却不留痕迹。在此状态下，射手、弓箭与靶子不再分离。",
        links: ["07", "11"]
    },
    {
        layer: "02 / CORE",
        id: "07",
        x: 750, y: 150,
        term_cn: "它射",
        term_en: "IT SHOOTS",
        def: "不是‘我’射出了箭，而是‘它’射了。",
        decode: "全书最核心的概念。当自我完全退场，某种超越个体的力量（Id/It/道）便会接管身体。箭像雪压竹枝般自然滑落，毫无人工痕迹。",
        links: ["06", "11"]
    },
    {
        layer: "02 / CORE",
        id: "08",
        x: 750, y: -150,
        term_cn: "残心",
        term_en: "ZANSHIN",
        def: "动作结束后的精神留存。",
        decode: "箭已离弦，但精神并未断裂。这是一种持续的警觉状态，不仅是对结果的关注，更是对当下存在的延续。结束即是开始。",
        links: ["03"]
    },
    {
        layer: "02 / CORE",
        id: "09",
        x: 1000, y: 0,
        term_cn: "非术",
        term_en: "ARTLESS ART",
        def: "从有招到无招的辩证飞跃。",
        decode: "技艺的最高境界是遗忘技艺。所有的规训、姿势、仪轨，最终都是为了被超越，成为一种无意识的本能流露。",
        links: ["15"]
    },
    {
        layer: "02 / CORE",
        id: "10",
        x: 1000, y: 300,
        term_cn: "大教",
        term_en: "THE GREAT DOCTRINE",
        def: "射箭即是修禅，是通向真理的法门。",
        decode: "射箭不是体育运动，而是宗教仪式。它利用弓箭这一形式，让人在生死之间的一刹那，体悟到宇宙的律动。",
        links: ["12"]
    },

    // 03. IMPACT
    {
        layer: "03 / IMPACT",
        id: "11",
        x: 750, y: 450,
        term_cn: "自我消亡",
        term_en: "EGO DEATH",
        def: "真正的靶子是那个名为‘我’的幻象。",
        decode: "射中靶心并不重要，重要的是射穿那个充满野心、恐惧和期待的‘自我’。每一次放箭，都是一次小型的死亡与重生。",
        links: ["06", "07"]
    },
    {
        layer: "03 / IMPACT",
        id: "12",
        x: 1250, y: 300,
        term_cn: "生活禅",
        term_en: "DAILY ZEN",
        def: "将‘它射’的体验带入日常。",
        decode: "不仅仅是射箭。喝茶、走路、工作，若能达到‘无心’与‘它做’的境界，平凡琐事便具有了神性。这是从道场回归市井的路径。",
        links: ["14"]
    },
    {
        layer: "03 / IMPACT",
        id: "13",
        x: 1250, y: 0,
        term_cn: "直觉",
        term_en: "INTUITION",
        def: "超越理智分析的直接知晓。",
        decode: "当思考停止干扰，直觉便接管一切。这是一种比逻辑更古老、更迅速的智慧，它能在意识介入之前完成最复杂的运算。",
        links: ["09"]
    },
    {
        layer: "03 / IMPACT",
        id: "14",
        x: 1250, y: 600,
        term_cn: "心流",
        term_en: "FLOW STATE",
        def: "现代心理学对禅定状态的科学解释。",
        decode: "米哈里·契克森米哈赖提出的‘心流’与‘无心’异曲同工：挑战与技能匹配，自我意识消失，时间感扭曲，行为本身即是目的。",
        links: ["12"]
    },
    {
        layer: "03 / IMPACT",
        id: "15",
        x: 1500, y: 150,
        term_cn: "精通",
        term_en: "MASTERY",
        def: "当技术隐形，精神显现。",
        decode: "大师不再需要思考‘怎么做’。他就是弓，他就是箭，他就是靶。二元对立消除，主体与客体合而为一。",
        links: ["09", "10"]
    }
];
