// 取名候选字库 - 按五行分类，标注寓意
// 格式: { char: 字, wuxing: 五行, meaning: 寓意标签 }

export const NAME_CHARS = {
  '金': [
    { char: '锦', meaning: '锦绣前程' }, { char: '铭', meaning: '铭记于心' },
    { char: '钰', meaning: '珍宝美玉' }, { char: '锐', meaning: '锐意进取' },
    { char: '瑞', meaning: '祥瑞吉兆' }, { char: '祥', meaning: '吉祥如意' },
    { char: '诚', meaning: '真诚守信' }, { char: '思', meaning: '才思敏捷' },
    { char: '宸', meaning: '帝王之居' }, { char: '珊', meaning: '珊瑚美丽' },
    { char: '素', meaning: '素雅纯净' }, { char: '紫', meaning: '紫气东来' },
    { char: '靖', meaning: '安定平靖' }, { char: '承', meaning: '承前启后' },
    { char: '书', meaning: '书香门第' }, { char: '新', meaning: '推陈出新' },
    { char: '盛', meaning: '繁荣昌盛' }, { char: '超', meaning: '超凡脱俗' },
    { char: '舒', meaning: '舒适安逸' }, { char: '善', meaning: '善良美好' },
    { char: '信', meaning: '诚信守诺' }, { char: '初', meaning: '不忘初心' },
    { char: '秋', meaning: '秋高气爽' }, { char: '尚', meaning: '高尚品德' },
    { char: '正', meaning: '正直无私' }, { char: '成', meaning: '功成名就' },
  ],
  '木': [
    { char: '林', meaning: '茂林修竹' }, { char: '森', meaning: '森然有序' },
    { char: '桐', meaning: '梧桐栖凤' }, { char: '柏', meaning: '松柏长青' },
    { char: '松', meaning: '青松不老' }, { char: '杰', meaning: '英杰出众' },
    { char: '荣', meaning: '欣欣向荣' }, { char: '芳', meaning: '芳华绝代' },
    { char: '萱', meaning: '萱草忘忧' }, { char: '菲', meaning: '芳菲满园' },
    { char: '莉', meaning: '茉莉芬芳' }, { char: '薇', meaning: '蔷薇花开' },
    { char: '兰', meaning: '兰心蕙质' }, { char: '竹', meaning: '竹报平安' },
    { char: '梅', meaning: '梅花傲雪' }, { char: '梓', meaning: '梓里之情' },
    { char: '栩', meaning: '栩栩如生' }, { char: '彬', meaning: '文质彬彬' },
    { char: '琳', meaning: '琳琅满目' }, { char: '颖', meaning: '聪颖过人' },
    { char: '雅', meaning: '温文尔雅' }, { char: '艺', meaning: '多才多艺' },
    { char: '嘉', meaning: '嘉言善行' }, { char: '佳', meaning: '佳人才子' },
    { char: '景', meaning: '景星庆云' }, { char: '春', meaning: '春风化雨' },
  ],
  '水': [
    { char: '涵', meaning: '涵养深厚' }, { char: '淳', meaning: '淳朴善良' },
    { char: '清', meaning: '清正廉洁' }, { char: '澜', meaning: '波澜壮阔' },
    { char: '溪', meaning: '溪水潺潺' }, { char: '洁', meaning: '冰清玉洁' },
    { char: '润', meaning: '温润如玉' }, { char: '泽', meaning: '恩泽四方' },
    { char: '浩', meaning: '浩然正气' }, { char: '海', meaning: '海纳百川' },
    { char: '波', meaning: '碧波荡漾' }, { char: '洋', meaning: '洋洋大观' },
    { char: '沐', meaning: '沐浴春风' }, { char: '淼', meaning: '烟波浩淼' },
    { char: '汐', meaning: '潮汐有信' }, { char: '沁', meaning: '沁人心脾' },
    { char: '洛', meaning: '洛阳才子' }, { char: '瀚', meaning: '浩瀚星空' },
    { char: '雨', meaning: '春风化雨' }, { char: '雪', meaning: '冰雪聪明' },
    { char: '霖', meaning: '甘霖普降' }, { char: '云', meaning: '云卷云舒' },
    { char: '雯', meaning: '彩云纹理' }, { char: '文', meaning: '文采斐然' },
    { char: '明', meaning: '光明磊落' }, { char: '博', meaning: '博学多才' },
  ],
  '火': [
    { char: '烨', meaning: '烨烨生辉' }, { char: '煜', meaning: '煜煜生光' },
    { char: '灿', meaning: '灿烂辉煌' }, { char: '炜', meaning: '光彩炜炜' },
    { char: '焕', meaning: '焕然一新' }, { char: '灵', meaning: '心灵手巧' },
    { char: '晨', meaning: '晨光熹微' }, { char: '曦', meaning: '晨曦初露' },
    { char: '昕', meaning: '昕光明亮' }, { char: '旭', meaning: '旭日东升' },
    { char: '晓', meaning: '春晓花开' }, { char: '昊', meaning: '昊天罔极' },
    { char: '晴', meaning: '晴空万里' }, { char: '丹', meaning: '丹心赤诚' },
    { char: '彤', meaning: '彤云密布' }, { char: '亮', meaning: '光明磊落' },
    { char: '丽', meaning: '美丽动人' }, { char: '南', meaning: '南风和煦' },
    { char: '宁', meaning: '宁静致远' }, { char: '德', meaning: '厚德载物' },
    { char: '志', meaning: '志存高远' }, { char: '智', meaning: '智慧超群' },
    { char: '哲', meaning: '哲思深远' }, { char: '辉', meaning: '光辉灿烂' },
    { char: '耀', meaning: '光耀门楣' }, { char: '星', meaning: '星光璀璨' },
  ],
  '土': [
    { char: '坤', meaning: '坤德载物' }, { char: '培', meaning: '栽培育人' },
    { char: '城', meaning: '众志成城' }, { char: '墨', meaning: '笔墨丹青' },
    { char: '圣', meaning: '神圣庄严' }, { char: '坚', meaning: '坚韧不拔' },
    { char: '安', meaning: '安居乐业' }, { char: '宇', meaning: '气宇轩昂' },
    { char: '容', meaning: '雍容华贵' }, { char: '岩', meaning: '岩石坚毅' },
    { char: '峰', meaning: '登峰造极' }, { char: '崇', meaning: '崇高伟大' },
    { char: '岚', meaning: '山岚缥缈' }, { char: '峻', meaning: '峻岭崇山' },
    { char: '维', meaning: '维系纽带' }, { char: '伟', meaning: '伟大壮丽' },
    { char: '威', meaning: '威武不屈' }, { char: '韵', meaning: '韵味悠长' },
    { char: '恩', meaning: '恩重如山' }, { char: '怡', meaning: '怡然自得' },
    { char: '永', meaning: '永恒不变' }, { char: '勇', meaning: '勇往直前' },
    { char: '远', meaning: '志向远大' }, { char: '越', meaning: '超越自我' },
    { char: '允', meaning: '允文允武' }, { char: '圆', meaning: '圆满如意' },
  ],
}

/**
 * 根据五行获取候选字列表
 */
export function getCandidatesByWuxing(wuxing) {
  return NAME_CHARS[wuxing] || []
}

/**
 * 获取所有候选字（扁平化）
 */
export function getAllCandidates() {
  const all = []
  for (const [wuxing, chars] of Object.entries(NAME_CHARS)) {
    for (const item of chars) {
      all.push({ ...item, wuxing })
    }
  }
  return all
}
