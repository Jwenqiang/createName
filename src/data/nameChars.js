// 取名候选字库 - 按五行分类，标注寓意和性别倾向
// gender: 'M' 男, 'F' 女, 'N' 中性
// 格式: { char: 字, meaning: 寓意标签, gender: 性别倾向 }

export const NAME_CHARS = {
  '金': [
    { char: '锦', meaning: '锦绣前程', gender: 'N' }, { char: '铭', meaning: '铭记于心', gender: 'M' },
    { char: '钰', meaning: '珍宝美玉', gender: 'F' }, { char: '锐', meaning: '锐意进取', gender: 'M' },
    { char: '瑞', meaning: '祥瑞吉兆', gender: 'M' }, { char: '祥', meaning: '吉祥如意', gender: 'M' },
    { char: '诚', meaning: '真诚守信', gender: 'M' }, { char: '思', meaning: '才思敏捷', gender: 'N' },
    { char: '宸', meaning: '帝王之居', gender: 'M' }, { char: '珊', meaning: '珊瑚美丽', gender: 'F' },
    { char: '素', meaning: '素雅纯净', gender: 'F' }, { char: '紫', meaning: '紫气东来', gender: 'F' },
    { char: '靖', meaning: '安定平靖', gender: 'M' }, { char: '承', meaning: '承前启后', gender: 'M' },
    { char: '书', meaning: '书香门第', gender: 'N' }, { char: '新', meaning: '推陈出新', gender: 'M' },
    { char: '盛', meaning: '繁荣昌盛', gender: 'M' }, { char: '超', meaning: '超凡脱俗', gender: 'M' },
    { char: '舒', meaning: '舒适安逸', gender: 'F' }, { char: '善', meaning: '善良美好', gender: 'N' },
    { char: '信', meaning: '诚信守诺', gender: 'M' }, { char: '初', meaning: '不忘初心', gender: 'F' },
    { char: '秋', meaning: '秋高气爽', gender: 'F' }, { char: '尚', meaning: '高尚品德', gender: 'M' },
    { char: '正', meaning: '正直无私', gender: 'M' }, { char: '成', meaning: '功成名就', gender: 'M' },
  ],
  '木': [
    { char: '林', meaning: '茂林修竹', gender: 'M' }, { char: '森', meaning: '森然有序', gender: 'M' },
    { char: '桐', meaning: '梧桐栖凤', gender: 'N' }, { char: '柏', meaning: '松柏长青', gender: 'M' },
    { char: '松', meaning: '青松不老', gender: 'M' }, { char: '杰', meaning: '英杰出众', gender: 'M' },
    { char: '荣', meaning: '欣欣向荣', gender: 'M' }, { char: '芳', meaning: '芳华绝代', gender: 'F' },
    { char: '萱', meaning: '萱草忘忧', gender: 'F' }, { char: '菲', meaning: '芳菲满园', gender: 'F' },
    { char: '莉', meaning: '茉莉芬芳', gender: 'F' }, { char: '薇', meaning: '蔷薇花开', gender: 'F' },
    { char: '兰', meaning: '兰心蕙质', gender: 'F' }, { char: '竹', meaning: '竹报平安', gender: 'M' },
    { char: '梅', meaning: '梅花傲雪', gender: 'F' }, { char: '梓', meaning: '梓里之情', gender: 'N' },
    { char: '栩', meaning: '栩栩如生', gender: 'M' }, { char: '彬', meaning: '文质彬彬', gender: 'M' },
    { char: '琳', meaning: '琳琅满目', gender: 'F' }, { char: '颖', meaning: '聪颖过人', gender: 'F' },
    { char: '雅', meaning: '温文尔雅', gender: 'F' }, { char: '艺', meaning: '多才多艺', gender: 'N' },
    { char: '嘉', meaning: '嘉言善行', gender: 'N' }, { char: '佳', meaning: '佳人才子', gender: 'N' },
    { char: '景', meaning: '景星庆云', gender: 'M' }, { char: '春', meaning: '春风化雨', gender: 'N' },
  ],
  '水': [
    { char: '涵', meaning: '涵养深厚', gender: 'N' }, { char: '淳', meaning: '淳朴善良', gender: 'M' },
    { char: '清', meaning: '清正廉洁', gender: 'N' }, { char: '澜', meaning: '波澜壮阔', gender: 'M' },
    { char: '溪', meaning: '溪水潺潺', gender: 'F' }, { char: '洁', meaning: '冰清玉洁', gender: 'F' },
    { char: '润', meaning: '温润如玉', gender: 'M' }, { char: '泽', meaning: '恩泽四方', gender: 'M' },
    { char: '浩', meaning: '浩然正气', gender: 'M' }, { char: '海', meaning: '海纳百川', gender: 'M' },
    { char: '波', meaning: '碧波荡漾', gender: 'M' }, { char: '洋', meaning: '洋洋大观', gender: 'M' },
    { char: '沐', meaning: '沐浴春风', gender: 'N' }, { char: '淼', meaning: '烟波浩淼', gender: 'M' },
    { char: '汐', meaning: '潮汐有信', gender: 'F' }, { char: '沁', meaning: '沁人心脾', gender: 'F' },
    { char: '洛', meaning: '洛阳才子', gender: 'M' }, { char: '瀚', meaning: '浩瀚星空', gender: 'M' },
    { char: '雨', meaning: '春风化雨', gender: 'N' }, { char: '雪', meaning: '冰雪聪明', gender: 'F' },
    { char: '霖', meaning: '甘霖普降', gender: 'M' }, { char: '云', meaning: '云卷云舒', gender: 'F' },
    { char: '雯', meaning: '彩云纹理', gender: 'F' }, { char: '文', meaning: '文采斐然', gender: 'N' },
    { char: '明', meaning: '光明磊落', gender: 'M' }, { char: '博', meaning: '博学多才', gender: 'M' },
  ],
  '火': [
    { char: '烨', meaning: '烨烨生辉', gender: 'M' }, { char: '煜', meaning: '煜煜生光', gender: 'M' },
    { char: '灿', meaning: '灿烂辉煌', gender: 'M' }, { char: '炜', meaning: '光彩炜炜', gender: 'M' },
    { char: '焕', meaning: '焕然一新', gender: 'M' }, { char: '灵', meaning: '心灵手巧', gender: 'F' },
    { char: '晨', meaning: '晨光熹微', gender: 'N' }, { char: '曦', meaning: '晨曦初露', gender: 'F' },
    { char: '昕', meaning: '昕光明亮', gender: 'F' }, { char: '旭', meaning: '旭日东升', gender: 'M' },
    { char: '晓', meaning: '春晓花开', gender: 'N' }, { char: '昊', meaning: '昊天罔极', gender: 'M' },
    { char: '晴', meaning: '晴空万里', gender: 'F' }, { char: '丹', meaning: '丹心赤诚', gender: 'F' },
    { char: '彤', meaning: '彤云密布', gender: 'F' }, { char: '亮', meaning: '光明磊落', gender: 'M' },
    { char: '丽', meaning: '美丽动人', gender: 'F' }, { char: '南', meaning: '南风和煦', gender: 'M' },
    { char: '宁', meaning: '宁静致远', gender: 'N' }, { char: '德', meaning: '厚德载物', gender: 'M' },
    { char: '志', meaning: '志存高远', gender: 'M' }, { char: '智', meaning: '智慧超群', gender: 'M' },
    { char: '哲', meaning: '哲思深远', gender: 'M' }, { char: '辉', meaning: '光辉灿烂', gender: 'M' },
    { char: '耀', meaning: '光耀门楣', gender: 'M' }, { char: '星', meaning: '星光璀璨', gender: 'N' },
  ],
  '土': [
    { char: '坤', meaning: '坤德载物', gender: 'M' }, { char: '培', meaning: '栽培育人', gender: 'N' },
    { char: '城', meaning: '众志成城', gender: 'M' }, { char: '墨', meaning: '笔墨丹青', gender: 'M' },
    { char: '圣', meaning: '神圣庄严', gender: 'M' }, { char: '坚', meaning: '坚韧不拔', gender: 'M' },
    { char: '安', meaning: '安居乐业', gender: 'N' }, { char: '宇', meaning: '气宇轩昂', gender: 'M' },
    { char: '容', meaning: '雍容华贵', gender: 'F' }, { char: '岩', meaning: '岩石坚毅', gender: 'M' },
    { char: '峰', meaning: '登峰造极', gender: 'M' }, { char: '崇', meaning: '崇高伟大', gender: 'M' },
    { char: '岚', meaning: '山岚缥缈', gender: 'F' }, { char: '峻', meaning: '峻岭崇山', gender: 'M' },
    { char: '维', meaning: '维系纽带', gender: 'M' }, { char: '伟', meaning: '伟大壮丽', gender: 'M' },
    { char: '威', meaning: '威武不屈', gender: 'M' }, { char: '韵', meaning: '韵味悠长', gender: 'F' },
    { char: '恩', meaning: '恩重如山', gender: 'N' }, { char: '怡', meaning: '怡然自得', gender: 'F' },
    { char: '永', meaning: '永恒不变', gender: 'M' }, { char: '勇', meaning: '勇往直前', gender: 'M' },
    { char: '远', meaning: '志向远大', gender: 'M' }, { char: '越', meaning: '超越自我', gender: 'M' },
    { char: '允', meaning: '允文允武', gender: 'M' }, { char: '圆', meaning: '圆满如意', gender: 'F' },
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
