/**
 * 谐音分析模块
 * 内置常见汉字拼音表 + 谐音褒贬词库
 */

// 常用取名字的拼音映射（简化版，覆盖候选字库中的字）
const PINYIN_MAP = {
  // 姓氏
  '王':'wang','李':'li','张':'zhang','刘':'liu','陈':'chen','杨':'yang','黄':'huang','赵':'zhao',
  '周':'zhou','吴':'wu','徐':'xu','孙':'sun','马':'ma','朱':'zhu','胡':'hu','郭':'guo',
  '林':'lin','何':'he','高':'gao','罗':'luo','郑':'zheng','梁':'liang','谢':'xie','宋':'song',
  '唐':'tang','许':'xu','邓':'deng','冯':'feng','韩':'han','曹':'cao','曾':'zeng','彭':'peng',
  '萧':'xiao','蔡':'cai','潘':'pan','田':'tian','董':'dong','袁':'yuan','于':'yu','余':'yu',
  '叶':'ye','蒋':'jiang','杜':'du','苏':'su','魏':'wei','程':'cheng','吕':'lv','丁':'ding',
  '沈':'shen','任':'ren','姚':'yao','卢':'lu','傅':'fu','钟':'zhong','姜':'jiang','崔':'cui',
  '谭':'tan','廖':'liao','范':'fan','汪':'wang','陆':'lu','金':'jin','石':'shi','戴':'dai',
  '贾':'jia','韦':'wei','夏':'xia','邱':'qiu','方':'fang','侯':'hou','邹':'zou','熊':'xiong',
  '孟':'meng','秦':'qin','白':'bai','江':'jiang','阎':'yan','薛':'xue','尹':'yin','段':'duan',
  '雷':'lei','龙':'long','史':'shi','陶':'tao','贺':'he','顾':'gu','毛':'mao','郝':'hao',
  '龚':'gong','邵':'shao','万':'wan','钱':'qian','严':'yan','覃':'qin','武':'wu','苗':'miao',
  // 常用名字
  '锦':'jin','铭':'ming','钰':'yu','锐':'rui','瑞':'rui','祥':'xiang','诚':'cheng','思':'si',
  '宸':'chen','珊':'shan','素':'su','紫':'zi','靖':'jing','承':'cheng','书':'shu','新':'xin',
  '盛':'sheng','超':'chao','胜':'sheng','舒':'shu','善':'shan','信':'xin','初':'chu','秋':'qiu',
  '尚':'shang','正':'zheng','成':'cheng','林':'lin','森':'sen','桐':'tong','柏':'bai','松':'song',
  '杰':'jie','荣':'rong','芳':'fang','萱':'xuan','菲':'fei','莉':'li','薇':'wei','兰':'lan',
  '竹':'zhu','梅':'mei','梓':'zi','栩':'xu','彬':'bin','琳':'lin','颖':'ying','雅':'ya',
  '艺':'yi','嘉':'jia','佳':'jia','景':'jing','春':'chun','敬':'jing','涵':'han','淳':'chun',
  '清':'qing','澜':'lan','溪':'xi','洁':'jie','润':'run','泽':'ze','浩':'hao','海':'hai',
  '波':'bo','洋':'yang','沐':'mu','淼':'miao','汐':'xi','沁':'qin','洛':'luo','瀚':'han',
  '雨':'yu','雪':'xue','霖':'lin','云':'yun','雯':'wen','文':'wen','明':'ming','博':'bo',
  '烨':'ye','煜':'yu','灿':'can','炜':'wei','焕':'huan','灵':'ling','晨':'chen','曦':'xi',
  '昕':'xin','旭':'xu','晓':'xiao','昊':'hao','晴':'qing','丹':'dan','彤':'tong','亮':'liang',
  '丽':'li','南':'nan','宁':'ning','德':'de','志':'zhi','智':'zhi','哲':'zhe','辉':'hui',
  '耀':'yao','星':'xing','坤':'kun','培':'pei','城':'cheng','墨':'mo','圣':'sheng','坚':'jian',
  '安':'an','宇':'yu','容':'rong','岩':'yan','峰':'feng','崇':'chong','岚':'lan','峻':'jun',
  '维':'wei','伟':'wei','威':'wei','韵':'yun','恩':'en','怡':'yi','永':'yong','勇':'yong',
  '远':'yuan','越':'yue','允':'yun','圆':'yuan','睿':'rui','慧':'hui','聪':'cong','悦':'yue',
  '欣':'xin','欢':'huan','乐':'le','笑':'xiao','喜':'xi','爱':'ai','和':'he','平':'ping',
  '静':'jing','逸':'yi','恒':'heng','毅':'yi','刚':'gang','强':'qiang','健':'jian','康':'kang',
  '泰':'tai','福':'fu','华':'hua','兴':'xing','旺':'wang','龙':'long','凤':'feng','鹏':'peng',
  '鸿':'hong','飞':'fei','翔':'xiang','翼':'yi','琪':'qi','琴':'qin','瑶':'yao','璇':'xuan',
  '璐':'lu','珍':'zhen','瑾':'jin','瑜':'yu','琰':'yan','玮':'wei','珂':'ke','瑛':'ying',
  '琼':'qiong','意':'yi','忆':'yi','友':'you','优':'you','悠':'you','园':'yuan','缘':'yuan',
  '原':'yuan','蕊':'rui','莲':'lian','芝':'zhi','茹':'ru','桂':'gui','楠':'nan','榆':'yu',
  '柳':'liu','桃':'tao','楷':'kai','苑':'yuan','茂':'mao','英':'ying','若':'ruo','萌':'meng',
  '家':'jia','建':'jian','东':'dong','湘':'xiang','渊':'yuan','潇':'xiao','漫':'man','澈':'che',
  '泊':'bo','渝':'yu','滢':'ying','霏':'fei','露':'lu','霜':'shuang','霞':'xia','冰':'bing',
  '鸣':'ming','敏':'min','妙':'miao','美':'mei','梦':'meng','慕':'mu','牧':'mu','碧':'bi',
  '斌':'bin','宾':'bin','邦':'bang','保':'bao','熠':'yi','烁':'shuo','朗':'lang','俐':'li',
  '娜':'na','诺':'nuo','庭':'ting','廷':'ting','达':'da','迪':'di','道':'dao','天':'tian',
  '光':'guang','照':'zhao','昭':'zhao','显':'xian','映':'ying','垚':'yao','堃':'kun',
  '壁':'bi','均':'jun','坦':'tan','域':'yu','堂':'tang','境':'jing','嵩':'song','宥':'you',
  '子':'zi','之':'zhi','一':'yi','可':'ke','如':'ru','然':'ran','中':'zhong','大':'da',
  '小':'xiao','心':'xin','日':'ri','月':'yue','生':'sheng','来':'lai','好':'hao','多':'duo',
  '少':'shao','先':'xian','开':'kai','看':'kan','想':'xiang','知':'zhi','学':'xue','问':'wen',
  '花':'hua','草':'cao','树':'shu','木':'mu','山':'shan','水':'shui','风':'feng','火':'huo',
  '土':'tu','玉':'yu','珠':'zhu','宝':'bao','贝':'bei','虎':'hu','鹤':'he','羽':'yu',
  '翠':'cui','翡':'fei','顺':'shun',
  // 补充常用字
  '伊':'yi','寒':'han','凡':'fan','乔':'qiao','苒':'ran','昶':'chang','奕':'yi','熙':'xi',
  '彦':'yan','妍':'yan','晟':'sheng','珩':'heng','昱':'yu','祺':'qi','禹':'yu','尧':'yao',
  '舜':'shun','轩':'xuan','辕':'yuan','翰':'han','骏':'jun','麒':'qi','麟':'lin','鼎':'ding',
  '铮':'zheng','钧':'jun','钊':'zhao','铎':'duo','锡':'xi','镜':'jing','钦':'qin','铃':'ling',
  '铠':'kai','锟':'kun','铂':'bo','鑫':'xin','银':'yin','锋':'feng','镇':'zhen','锐':'rui',
  '钰':'yu','铭':'ming','锦':'jin','蕊':'rui','莲':'lian','芝':'zhi','茹':'ru','桂':'gui',
  '楠':'nan','榆':'yu','柳':'liu','桃':'tao','楷':'kai','苑':'yuan','茂':'mao','英':'ying',
  '若':'ruo','萌':'meng','蒙':'meng','藤':'teng','嘉':'jia','佳':'jia','家':'jia','建':'jian',
  '健':'jian','杨':'yang','东':'dong','春':'chun','景':'jing','敬':'jing','湘':'xiang',
  '渊':'yuan','潇':'xiao','漫':'man','澈':'che','泊':'bo','渝':'yu','滢':'ying','霏':'fei',
  '露':'lu','霜':'shuang','霞':'xia','冰':'bing','鸣':'ming','敏':'min','妙':'miao','美':'mei',
  '梦':'meng','慕':'mu','牧':'mu','碧':'bi','斌':'bin','宾':'bin','邦':'bang','保':'bao',
  '熠':'yi','烁':'shuo','朗':'lang','俐':'li','娜':'na','诺':'nuo','庭':'ting','廷':'ting',
  '达':'da','迪':'di','道':'dao','天':'tian','光':'guang','照':'zhao','昭':'zhao','显':'xian',
  '映':'ying','垚':'yao','堃':'kun','壁':'bi','均':'jun','坦':'tan','域':'yu','堂':'tang',
  '境':'jing','嵩':'song','宥':'you','子':'zi','之':'zhi','一':'yi','可':'ke','如':'ru',
  '然':'ran','中':'zhong','大':'da','小':'xiao','心':'xin','日':'ri','月':'yue','生':'sheng',
  '来':'lai','好':'hao','多':'duo','少':'shao','先':'xian','开':'kai','看':'kan','想':'xiang',
  '知':'zhi','学':'xue','问':'wen','花':'hua','草':'cao','树':'shu','木':'mu','山':'shan',
  '水':'shui','风':'feng','火':'huo','土':'tu','玉':'yu','珠':'zhu','宝':'bao','贝':'bei',
  '虎':'hu','鹤':'he','羽':'yu','翠':'cui','翡':'fei','顺':'shun',
  '亦':'yi','予':'yu','兮':'xi','令':'ling','仪':'yi','伦':'lun','佑':'you','侠':'xia',
  '俊':'jun','修':'xiu','倩':'qian','傲':'ao','儒':'ru','元':'yuan','兆':'zhao','克':'ke',
  '冠':'guan','凌':'ling','凯':'kai','函':'han','利':'li','则':'ze','刚':'gang','创':'chuang',
  '力':'li','功':'gong','加':'jia','劲':'jin','勋':'xun','化':'hua','北':'bei','华':'hua',
  '卓':'zhuo','协':'xie','博':'bo','卿':'qing','厚':'hou','原':'yuan','双':'shuang',
  '发':'fa','叙':'xu','古':'gu','召':'zhao','台':'tai','叶':'ye','同':'tong','向':'xiang',
  '君':'jun','启':'qi','呈':'cheng','和':'he','咏':'yong','品':'pin','哲':'zhe','唯':'wei',
  '善':'shan','喆':'zhe','嗣':'si','嘉':'jia','国':'guo','圆':'yuan','在':'zai','坊':'fang',
  '垣':'yuan','基':'ji','堪':'kan','塑':'su','墨':'mo','壮':'zhuang','夏':'xia','夕':'xi',
  '奇':'qi','奎':'kui','奥':'ao','妙':'miao','姿':'zi','威':'wei','娅':'ya','婉':'wan',
  '婕':'jie','婧':'jing','媛':'yuan','嫣':'yan','存':'cun','孜':'zi','宏':'hong','宜':'yi',
  '宣':'xuan','宪':'xian','宫':'gong','宴':'yan','宸':'chen','寅':'yin','富':'fu','寓':'yu',
  '尘':'chen','尧':'yao','屹':'yi','岑':'cen','岱':'dai','岳':'yue','峥':'zheng','崎':'qi',
  '嵘':'rong','巍':'wei','帅':'shuai','帆':'fan','希':'xi','帝':'di','常':'chang','幂':'mi',
  '广':'guang','庆':'qing','庸':'yong','廉':'lian','延':'yan','弘':'hong','弦':'xian',
  '强':'qiang','归':'gui','彩':'cai','影':'ying','征':'zheng','御':'yu','微':'wei','德':'de',
  '忠':'zhong','念':'nian','怀':'huai','恒':'heng','恺':'kai','悟':'wu','悦':'yue','情':'qing',
  '惠':'hui','慈':'ci','慎':'shen','慧':'hui','憬':'jing','成':'cheng','才':'cai','扬':'yang',
  '承':'cheng','振':'zhen','挚':'zhi','捷':'jie','政':'zheng','敦':'dun','敬':'jing',
  '文':'wen','斐':'fei','新':'xin','方':'fang','旋':'xuan','旭':'xu','昂':'ang','昌':'chang',
  '昕':'xin','昭':'zhao','晋':'jin','晓':'xiao','晗':'han','晟':'sheng','晨':'chen',
  '普':'pu','晴':'qing','暄':'xuan','曙':'shu','曜':'yao','朋':'peng','朔':'shuo',
  '朗':'lang','望':'wang','朝':'chao','期':'qi','杉':'shan','权':'quan','杭':'hang',
  '枫':'feng','柔':'rou','柯':'ke','栋':'dong','格':'ge','桢':'zhen','梁':'liang',
  '棋':'qi','楚':'chu','榕':'rong','槿':'jin','欣':'xin','歆':'xin','武':'wu','毅':'yi',
  '民':'min','永':'yong','汉':'han','汝':'ru','江':'jiang','池':'chi','沃':'wo','沛':'pei',
  '河':'he','泉':'quan','泓':'hong','泰':'tai','洲':'zhou','浅':'qian','浓':'nong',
  '浦':'pu','浩':'hao','海':'hai','涛':'tao','淑':'shu','深':'shen','添':'tian',
  '温':'wen','湛':'zhan','源':'yuan','溢':'yi','滨':'bin','漾':'yang','潜':'qian',
  '澄':'cheng','澎':'peng','濠':'hao','瀚':'han','灏':'hao','炫':'xuan','烈':'lie',
  '焰':'yan','煊':'xuan','煌':'huang','照':'zhao','熹':'xi','燃':'ran','燕':'yan',
  '爵':'jue','牧':'mu','特':'te','献':'xian','玄':'xuan','玖':'jiu','玛':'ma',
  '玟':'min','珀':'po','珈':'jia','珉':'min','珍':'zhen','珏':'jue','珑':'long',
  '珞':'luo','珣':'xun','珩':'heng','珺':'jun','琅':'lang','琉':'liu','琛':'chen',
  '琢':'zhuo','琥':'hu','琦':'qi','琨':'kun','琪':'qi','琬':'wan','琮':'cong',
  '琰':'yan','琳':'lin','琴':'qin','琼':'qiong','瑁':'mao','瑄':'xuan','瑕':'xia',
  '瑗':'yuan','瑛':'ying','瑜':'yu','瑞':'rui','瑟':'se','瑰':'gui','瑶':'yao',
  '瑾':'jin','璀':'cui','璇':'xuan','璋':'zhang','璐':'lu','璞':'pu','璟':'jing',
  '璧':'bi','瓒':'zan','甫':'fu','田':'tian','甲':'jia','申':'shen','男':'nan',
  '略':'lue','皓':'hao','盈':'ying','盛':'sheng','相':'xiang','真':'zhen','石':'shi',
  '砚':'yan','硕':'shuo','磊':'lei','祎':'yi','祖':'zu','祥':'xiang','禄':'lu',
  '福':'fu','禧':'xi','秀':'xiu','程':'cheng','稳':'wen','穆':'mu','竞':'jing',
  '章':'zhang','端':'duan','笙':'sheng','策':'ce','简':'jian','箫':'xiao','粟':'su',
  '精':'jing','素':'su','紫':'zi','纯':'chun','纪':'ji','绍':'shao','经':'jing',
  '绘':'hui','绮':'qi','维':'wei','缘':'yuan','罡':'gang','翊':'yi','翎':'ling',
  '耀':'yao','聆':'ling','聪':'cong','肖':'xiao','胤':'yin','能':'neng','腾':'teng',
  '臻':'zhen','舟':'zhou','航':'hang','良':'liang','艾':'ai','芊':'qian','芮':'rui',
  '苍':'cang','茜':'qian','荷':'he','莎':'sha','莘':'shen','莞':'guan','莫':'mo',
  '菁':'jing','菡':'han','萍':'ping','蓉':'rong','蓓':'bei','蕙':'hui','蕾':'lei',
  '薰':'xun','藏':'zang','蘅':'heng','衡':'heng','裕':'yu','西':'xi','言':'yan',
  '诗':'shi','语':'yu','诺':'nuo','谊':'yi','谦':'qian','谨':'jin','豪':'hao',
  '贞':'zhen','贤':'xian','赋':'fu','赫':'he','越':'yue','跃':'yue','轶':'yi',
  '辰':'chen','辽':'liao','运':'yun','进':'jin','逍':'xiao','逸':'yi','遥':'yao',
  '邈':'miao','郁':'yu','鉴':'jian','钟':'zhong','钧':'jun','铄':'shuo','锐':'rui',
  '锦':'jin','镕':'rong','长':'chang','阳':'yang','际':'ji','陌':'mo','隽':'juan',
  '雄':'xiong','集':'ji','雅':'ya','雍':'yong','霁':'ji','霄':'xiao','霆':'ting',
  '青':'qing','靓':'liang','静':'jing','韬':'tao','韵':'yun','颂':'song','颜':'yan',
  '飒':'sa','馨':'xin','驰':'chi','骁':'xiao','骞':'qian','魁':'kui','鸥':'ou',
  '鹏':'peng','鸿':'hong','鹤':'he','鹰':'ying','麓':'lu','黎':'li','默':'mo',
  '齐':'qi','龄':'ling',
}

// 谐音负面词库（拼音 -> 负面含义）
const NEGATIVE_HOMOPHONES = {
  'si': ['死', '丝（屌丝）'],
  'sang': ['丧'],
  'shuai': ['衰'],
  'mei': ['霉', '没'],
  'ku': ['苦', '哭'],
  'nan': ['难', '男（女性用）'],
  'fan': ['烦', '犯'],
  'du': ['毒', '赌', '堵'],
  'sha': ['傻', '杀'],
  'chou': ['丑', '臭'],
  'huai': ['坏', '怀（孕）'],
  'bing': ['病', '饼'],
  'po': ['破', '泼'],
  'lan': ['烂', '懒'],
  'zang': ['脏', '葬'],
  'gui': ['鬼', '跪'],
  'qiong': ['穷'],
  'shu': ['输', '鼠'],
  'bai': ['败', '白（白干）'],
  'dai': ['呆', '歹'],
  'zei': ['贼'],
  'pian': ['骗', '偏'],
  'tou': ['偷', '头（光头）'],
  'gun': ['滚', '棍'],
  'pi': ['屁', '痞'],
  'gou': ['狗', '苟'],
  'zhu': ['猪', '住（停滞）'],
  'niu': ['牛（吹牛）'],
  'ji': ['鸡', '急', '饥'],
  'che': ['扯'],
  'hun': ['混', '昏', '荤'],
  'mang': ['忙', '盲', '莽'],
  'lei': ['累', '泪'],
  'lao': ['老', '捞'],
  'ai': ['矮', '哀', '癌'],
  'hei': ['黑'],
  'huang': ['荒', '慌'],
  'kong': ['空', '恐'],
  'luan': ['乱'],
  'mo': ['魔', '末', '没'],
}

// 谐音正面词库
const POSITIVE_HOMOPHONES = {
  'fu': ['福', '富'],
  'gui': ['贵'],
  'ji': ['吉', '积'],
  'xiang': ['祥', '翔', '香'],
  'rui': ['瑞', '锐'],
  'an': ['安'],
  'le': ['乐'],
  'xi': ['喜', '熙'],
  'sheng': ['胜', '盛', '升'],
  'long': ['龙', '隆'],
  'feng': ['凤', '丰'],
  'hua': ['华', '花'],
  'mei': ['美'],
  'hao': ['好', '豪'],
  'jia': ['佳', '嘉', '家'],
  'yu': ['玉', '裕', '誉'],
  'xin': ['新', '欣', '馨'],
  'ming': ['明', '名', '鸣'],
  'cheng': ['成', '诚', '程'],
  'da': ['达', '大'],
  'qiang': ['强'],
  'kang': ['康'],
  'tai': ['泰'],
  'ping': ['平'],
  'wen': ['文', '稳', '温'],
  'de': ['德'],
  'zhi': ['智', '志'],
  'ying': ['英', '赢', '颖'],
  'cai': ['才', '财'],
  'bao': ['宝'],
  'guang': ['光', '广'],
  'yong': ['勇', '永'],
  'liang': ['亮', '良'],
  'shan': ['善'],
  'zheng': ['正'],
  'run': ['润'],
  'qing': ['清', '晴', '庆'],
}

/**
 * 获取字的拼音
 */
export function getPinyin(char) {
  return PINYIN_MAP[char] || null
}

/**
 * 获取姓名的完整拼音
 */
export function getNamePinyin(name) {
  return [...name].map(c => getPinyin(c) || '?').join(' ')
}

/**
 * 分析姓名谐音
 * @param {string} fullName - 完整姓名
 * @returns {{ score, positives, negatives, combinations }}
 */
export function analyzeHomophone(fullName) {
  const chars = [...fullName]
  const pinyins = chars.map(c => getPinyin(c)).filter(Boolean)

  const positives = []
  const negatives = []

  // 单字谐音检查
  for (let i = 0; i < chars.length; i++) {
    const py = pinyins[i]
    if (!py) continue

    if (NEGATIVE_HOMOPHONES[py]) {
      negatives.push({
        char: chars[i],
        pinyin: py,
        homophones: NEGATIVE_HOMOPHONES[py],
        desc: `"${chars[i]}"(${py}) 谐音：${NEGATIVE_HOMOPHONES[py].join('、')}`,
      })
    }
    if (POSITIVE_HOMOPHONES[py]) {
      positives.push({
        char: chars[i],
        pinyin: py,
        homophones: POSITIVE_HOMOPHONES[py],
        desc: `"${chars[i]}"(${py}) 谐音：${POSITIVE_HOMOPHONES[py].join('、')}`,
      })
    }
  }

  // 双字连读谐音检查（姓+名第一字，名字两字）
  const combinations = []
  for (let i = 0; i < pinyins.length - 1; i++) {
    const combo = pinyins[i] + pinyins[i + 1]
    const comboChars = chars[i] + chars[i + 1]

    // 常见负面连读
    const negCombos = {
      'wangdan': '王蛋（混蛋）',
      'dushi': '杜诗（堵死）',
      'shilai': '史赖（死赖）',
      'bairi': '白日（白日做梦）',
      'feifei': '非非（想入非非）',
      'laishi': '赖世（赖死）',
      'meiyu': '没有',
      'wuliao': '无聊',
      'wunai': '无奈',
      'wuli': '无力/无理',
      'wuming': '无名/无命',
      'buhao': '不好',
      'buming': '不明',
      'buli': '不利',
    }

    if (negCombos[combo]) {
      combinations.push({
        chars: comboChars,
        pinyin: combo,
        meaning: negCombos[combo],
        type: 'negative',
      })
    }
  }

  // 评分
  let score = 80
  score -= negatives.length * 12
  score -= combinations.filter(c => c.type === 'negative').length * 15
  score += positives.length * 5
  score = Math.max(15, Math.min(100, score))

  return { score, positives, negatives, combinations }
}

/**
 * 基于谐音分析给出改名建议
 * @param {string} fullName
 * @param {object} homophoneResult - analyzeHomophone 的结果
 * @returns {string[]} 建议列表
 */
export function getHomophoneSuggestions(fullName, homophoneResult) {
  const suggestions = []

  if (homophoneResult.negatives.length === 0 && homophoneResult.combinations.length === 0) {
    suggestions.push('此名字谐音良好，无明显负面谐音')
    if (homophoneResult.positives.length > 0) {
      suggestions.push(`正面谐音：${homophoneResult.positives.map(p => p.desc).join('；')}`)
    }
    return suggestions
  }

  for (const neg of homophoneResult.negatives) {
    suggestions.push(`注意："${neg.char}" 可能谐音 ${neg.homophones.join('、')}，日常称呼中可能产生不雅联想`)
  }

  for (const combo of homophoneResult.combinations) {
    if (combo.type === 'negative') {
      suggestions.push(`连读注意："${combo.chars}" 连读谐音 "${combo.meaning}"`)
    }
  }

  suggestions.push('建议：可考虑更换谐音不佳的字，保留五行属性相同的替代字')

  return suggestions
}

/**
 * 根据拼音反查所有同音字
 * @param {string} pinyin
 * @returns {string[]}
 */
export function getCharsByPinyin(pinyin) {
  if (!pinyin) return []
  const result = []
  for (const [char, py] of Object.entries(PINYIN_MAP)) {
    if (py === pinyin) result.push(char)
  }
  return result
}

/**
 * 生成同音替代名字（保持读音不变，换不同字，结合五行筛选）
 * @param {string} surname - 姓氏
 * @param {string} givenName - 名字
 * @param {object} bazi - 八字分析结果 { lack, shengXiao, wuxing }
 * @param {Function} getCharWuxing - 获取字五行的函数
 * @param {Function} calcWuge - calculateWuge 函数
 * @param {Function} calcWugeScore - wugeScore 函数
 * @returns {Array<{ name, pinyin, score, tags, reason }>}
 */
export function generateHomophoneNames(surname, givenName, bazi, getCharWuxing, calcWuge, calcWugeScore) {
  const nameChars = [...givenName]
  const namePinyins = nameChars.map(c => getPinyin(c)).filter(Boolean)

  if (namePinyins.length === 0) return []

  const lack = bazi.lack || []
  const results = []
  const seen = new Set()
  seen.add(givenName)

  if (nameChars.length === 1) {
    const alts = getCharsByPinyin(namePinyins[0])
    for (const c of alts) {
      if (c === nameChars[0]) continue
      if (seen.has(c)) continue
      seen.add(c)

      const name = surname + c
      const wx = getCharWuxing(c)
      const tags = []
      let bonus = 0
      if (wx && lack.includes(wx)) { tags.push(`补${wx}`); bonus += 10 }
      else if (wx) { tags.push(wx) }
      tags.push(`同音"${namePinyins[0]}"`)

      const homo = analyzeHomophone(name)
      if (homo.negatives.length > 0) continue

      const wg = calcWuge(surname, c)
      const ws = calcWugeScore(wg)
      if (ws < 50) continue

      results.push({ name, pinyin: getNamePinyin(name), score: Math.min(98, ws + bonus), tags, reason: `与原名同音，换字"${c}"` })
      if (results.length >= 10) break
    }
  } else {
    const alt0 = getCharsByPinyin(namePinyins[0]).filter(c => c !== nameChars[0])
    const alt1 = getCharsByPinyin(namePinyins[1]).filter(c => c !== nameChars[1])

    for (const c of alt0.slice(0, 15)) {
      const gn = c + nameChars[1]
      if (seen.has(gn)) continue
      seen.add(gn)
      const name = surname + gn
      const homo = analyzeHomophone(name)
      if (homo.negatives.length > 0) continue
      const wx = getCharWuxing(c)
      const tags = []
      let bonus = 0
      if (wx && lack.includes(wx)) { tags.push(`补${wx}`); bonus += 10 }
      else if (wx) { tags.push(wx) }
      tags.push(`换"${nameChars[0]}"→"${c}"`)
      const wg = calcWuge(surname, gn)
      const ws = calcWugeScore(wg)
      if (ws < 50) continue
      results.push({ name, pinyin: getNamePinyin(name), score: Math.min(98, ws + bonus), tags, reason: `第一字同音替换` })
    }

    for (const c of alt1.slice(0, 15)) {
      const gn = nameChars[0] + c
      if (seen.has(gn)) continue
      seen.add(gn)
      const name = surname + gn
      const homo = analyzeHomophone(name)
      if (homo.negatives.length > 0) continue
      const wx = getCharWuxing(c)
      const tags = []
      let bonus = 0
      if (wx && lack.includes(wx)) { tags.push(`补${wx}`); bonus += 10 }
      else if (wx) { tags.push(wx) }
      tags.push(`换"${nameChars[1]}"→"${c}"`)
      const wg = calcWuge(surname, gn)
      const ws = calcWugeScore(wg)
      if (ws < 50) continue
      results.push({ name, pinyin: getNamePinyin(name), score: Math.min(98, ws + bonus), tags, reason: `第二字同音替换` })
    }

    for (const c0 of alt0.slice(0, 8)) {
      for (const c1 of alt1.slice(0, 8)) {
        const gn = c0 + c1
        if (seen.has(gn)) continue
        seen.add(gn)
        const name = surname + gn
        const homo = analyzeHomophone(name)
        if (homo.negatives.length > 0) continue
        const wx0 = getCharWuxing(c0)
        const wx1 = getCharWuxing(c1)
        const tags = []
        let bonus = 0
        if (wx0 && lack.includes(wx0)) bonus += 5
        if (wx1 && lack.includes(wx1)) bonus += 5
        if (bonus > 0) tags.push('补五行')
        tags.push('全字替换')
        const wg = calcWuge(surname, gn)
        const ws = calcWugeScore(wg)
        if (ws < 50) continue
        results.push({ name, pinyin: getNamePinyin(name), score: Math.min(98, ws + bonus), tags, reason: `两字同音替换` })
        if (results.length >= 20) break
      }
      if (results.length >= 20) break
    }
  }

  results.sort((a, b) => b.score - a.score)
  return results.slice(0, 8)
}
