const PATH = '穿搭素材图/';
const WINDOW_PATH = '衣柜橱窗图/';
const img = (path) => encodeURI(path);
const play = (path) => ({ assets: [PATH + path] });
const layerNumberFromPath = (path) => {
  const match = path.match(/(?:^|\/)(\d+)_/);
  return match ? Number(match[1]) : null;
};
const zIndexForAsset = (path, item = null) => {
  const layer = layerNumberFromPath(path);
  // 独角兽上衣含有需要盖住头发的前襟装饰，是 6 层素材的单独例外。
  if (layer === 6 && item?.aboveHair) return 95;
  // 文档例外：儿童节、金枪鱼、韩服的下装必须压在同套上衣之上。
  if (layer === 7 && item?.front) return 65;
  // 1 号图层在最上，11 号图层在最下；每层预留 10 个层级便于插入例外。
  return layer === null ? 0 : 120 - layer * 10;
};
const shouldRaiseBottom = (_top, bottom) => Boolean(bottom?.front);
const byKey = (items) => Object.fromEntries(items.map((item) => [item.key, item]));
const paired = (key, name, folder, base) => ({ key, name, preview: WINDOW_PATH + folder + '/' + base + 'h.png', variants: { h: play(folder === 'c_发型橱窗' ? '3_发型/' + base + 'h.png' : '5_表情/' + base + 'h.png'), z: play(folder === 'c_发型橱窗' ? '3_发型/' + base + 'z.png' : '5_表情/' + base + 'z.png') } });
const outfitFile = (base, type) => {
  const suffix = type === 'top' ? 's' : 'x';
  if (/^(A|AA)_dsylm$|^(B|BB)_festa$/.test(base)) return `${base} ${suffix}.png`;
  if (/^(C|CC)_hps$/.test(base)) return `${base.replace('hps', type === 'top' ? 'hps' : 'hpx')}.png`;
  return `${base}${suffix}.png`;
};

const catalog = {
  head: { label: '头饰', multi: false, items: [
    { key: 'adventure', name: '冒险岛', preview: WINDOW_PATH + 'a_头饰橱窗/冒险岛.png', ...play('1_头饰/冒险岛.png') }, { key: 'woot', name: '窝头 RJ', preview: WINDOW_PATH + 'a_头饰橱窗/窝头rj.png', ...play('1_头饰/窝头rj.png') }, { key: 'alpaca', name: '羊驼帽', preview: WINDOW_PATH + 'a_头饰橱窗/羊驼帽.png', ...play('1_头饰/羊驼帽.png') },
    { key: 'childhood', name: '儿童节', preview: WINDOW_PATH + 'a_头饰橱窗/FF_儿童节.png', ...play('9_后层/F_儿童节.png'), set: 'childhood' }, { key: 'navy', name: '海军', preview: WINDOW_PATH + 'a_头饰橱窗/GG_海军.png', ...play('1_头饰/G_海军.png'), set: 'navy' },
    { key: 'hanbok', name: '韩服', preview: WINDOW_PATH + 'a_头饰橱窗/HH_韩服.png', assets: [PATH + '9_后层/H_韩服后.png', PATH + '4_中层/H_韩服中.png', PATH + '1_头饰/H_韩服前.png'], set: 'hanbok' }, { key: 'cowboy', name: '牛仔', preview: WINDOW_PATH + 'a_头饰橱窗/LL_牛仔.png', ...play('9_后层/L_牛仔.png'), set: 'cowboy' },
    { key: 'runwild', name: '跑野粉帽', preview: WINDOW_PATH + 'a_头饰橱窗/MM_跑野粉帽.png', ...play('1_头饰/M_跑野粉帽.png'), set: 'runwild' }, { key: 'astronaut', name: '宇航员', preview: WINDOW_PATH + 'a_头饰橱窗/WW_宇航员.png', ...play('1_头饰/W_宇航员.png'), set: 'astronaut' }
  ] },
  accessory: { label: '配饰', multi: true, items: [
    { key: 'hamster', name: '仓鼠耳', preview: WINDOW_PATH + 'b_配饰橱窗/仓鼠耳h.png', variants: { h: { preview: WINDOW_PATH + 'b_配饰橱窗/仓鼠耳h.png', assets: [PATH + '4_中层/仓鼠耳h后.png', PATH + '2_配饰/仓鼠耳h前.png'] }, z: { preview: WINDOW_PATH + 'b_配饰橱窗/仓鼠耳z.png', assets: [PATH + '4_中层/仓鼠耳z后.png', PATH + '2_配饰/仓鼠耳z前.png'] } } },
    { key: 'earring', name: '耳饰', preview: WINDOW_PATH + 'b_配饰橱窗/耳饰.png', ...play('2_配饰/耳饰.png') }, { key: 'headset', name: '耳麦', preview: WINDOW_PATH + 'b_配饰橱窗/粉色耳麦.png', swatches: [{ value:'h', label:'粉色', className:'pink' }, { value:'z', label:'蓝色', className:'blue' }], variants: { h: { preview: WINDOW_PATH + 'b_配饰橱窗/粉色耳麦.png', assets: [PATH + '4_中层/粉色耳机 中.png', PATH + '2_配饰/粉色话筒.png'] }, z: { preview: WINDOW_PATH + 'b_配饰橱窗/蓝色耳麦.png', assets: [PATH + '4_中层/蓝色耳机 中.png', PATH + '2_配饰/蓝色话筒.png'] } } },
    { key: 'high', name: '高啾啾', preview: WINDOW_PATH + 'b_配饰橱窗/高啾啾h.png', variants: { h: { preview: WINDOW_PATH + 'b_配饰橱窗/高啾啾h.png', assets: [PATH + '4_中层/高啾啾h 后.png', PATH + '2_配饰/高啾啾h 前.png'] }, z: { preview: WINDOW_PATH + 'b_配饰橱窗/高啾啾z.png', assets: [PATH + '4_中层/高啾啾z 后.png', PATH + '2_配饰/高啾啾z 前.png'] } } },
    { key: 'bow', name: '绿色蝴蝶结', preview: WINDOW_PATH + 'b_配饰橱窗/绿色蝴蝶结.png', ...play('2_配饰/绿色蝴蝶结.png') },
    { key: 'blush', name: '腮红', preview: WINDOW_PATH + 'b_配饰橱窗/腮红.png', ...play('2_配饰/腮红.png') }, { key: 'glasses', name: '眼镜', preview: WINDOW_PATH + 'b_配饰橱窗/眼镜.png', ...play('2_配饰/眼镜.png') }, { key: 'tail-stud', name: '眼尾钉', preview: WINDOW_PATH + 'b_配饰橱窗/眼尾钉.png', ...play('2_配饰/眼尾钉.png') },
    { key: 'long-earring', name: '长耳饰', preview: WINDOW_PATH + 'b_配饰橱窗/长耳饰.png', ...play('2_配饰/长耳饰.png') },
    { key: 'mid', name: '中啾啾', preview: WINDOW_PATH + 'b_配饰橱窗/中啾啾h.png', variants: { h: { preview: WINDOW_PATH + 'b_配饰橱窗/中啾啾h.png', assets: [PATH + '4_中层/中啾啾h 后.png', PATH + '2_配饰/中啾啾h 前.png'] }, z: { preview: WINDOW_PATH + 'b_配饰橱窗/中啾啾z.png', assets: [PATH + '4_中层/中啾啾z 后.png', PATH + '2_配饰/中啾啾z 前.png'] } } }, { key: 'manservant', name: '男仆配饰', preview: WINDOW_PATH + 'b_配饰橱窗/KK_男仆.png', ...play('2_配饰/K_男仆.png'), set: 'manservant', egg: 'manservant' },
    { key: 'rabbit', name: '兔男郎配饰', preview: WINDOW_PATH + 'b_配饰橱窗/SS_兔男郎.png', ...play('2_配饰/S_兔男郎.png'), set: 'rabbit', egg: 'rabbit' }
  ] },
  hair: { label: '发型', multi: false, items: [
    paired('halfback', '半背头', 'c_发型橱窗', '半背头'), paired('slick', '背头', 'c_发型橱窗', '背头'), paired('side', '侧分', 'c_发型橱窗', '侧分'), paired('bigcurl', '大卷', 'c_发型橱窗', '大卷'), paired('short', '短发', 'c_发型橱窗', '短发'), paired('bracket', '括号刘海', 'c_发型橱窗', '括号'),
    { key: 'apple', name: '苹果头', preview: WINDOW_PATH + 'c_发型橱窗/苹果头.png', ...play('3_发型/苹果头.png'), set: 'apple' }, paired('straight', '顺毛', 'c_发型橱窗', '顺毛'), paired('smallcurl', '小卷', 'c_发型橱窗', '小卷'), { key: 'headband', name: '中分发带', preview: WINDOW_PATH + 'c_发型橱窗/中分发带.png', ...play('3_发型/中分发带.png'), set: 'graffiti' },
    paired('center', '中分卷', 'c_发型橱窗', '中分卷'), { key: 'purple', name: '紫顺发', preview: WINDOW_PATH + 'c_发型橱窗/紫顺发.png', ...play('3_发型/紫顺发.png'), set: 'unicorn' },
    { key: 'dope', name: 'Dope', preview: WINDOW_PATH + 'c_发型橱窗/dope h.png', variants: { h: play('3_发型/dope h.png'), z: play('3_发型/dope z.png') } }
  ] },
  face: { label: '表情', multi: false, items: [paired('closed', '闭眼', 'd_表情橱窗', '闭眼'), paired('smug', '臭屁脸', 'd_表情橱窗', '臭屁脸'), paired('naughty', '调皮', 'd_表情橱窗', '调皮'), paired('formula', '公式脸', 'd_表情橱窗', '公式脸'), paired('shy', '害羞', 'd_表情橱窗', '害羞'), paired('angry', '生气', 'd_表情橱窗', '生气'), paired('smile', '笑', 'd_表情橱窗', '笑')] },
  top: { label: '上衣', multi: false, items: [] }, bottom: { label: '下装', multi: false, items: [] }
};
const outfitRows = [['dsylm','A_dsylm','AA_dsylm'],['festa','B_festa','BB_festa'],['hp','C_hps','CC_hps'],['winter','D_冬日','DD_冬日'],['unicorn','E_独角兽','EE_独角兽'],['childhood','F_儿童节','FF_儿童节'],['navy','G_海军','GG_海军'],['hanbok','H_韩服','HH_韩服'],['butterfly','I_蝴蝶','II_蝴蝶'],['tuna','J_金枪鱼','JJ_金枪鱼'],['manservant','K_男仆','KK_男仆'],['cowboy','L_牛仔','LL_牛仔'],['runwild','M_跑野粉帽','MM_跑野粉帽'],['runjin','N_跑珍','NN_跑珍'],['apple','O_苹果头','OO_苹果头'],['snake','P_蛇西装','PP_蛇西装'],['childsuit','Q_童年西装','QQ_童年西装'],['graffiti','R_涂鸦','RR_涂鸦'],['rabbit','S_兔男郎','SS_兔男郎'],['doctor','T_医生','TT_医生'],['hug','V_拥抱','VV_拥抱'],['astronaut','W_宇航员','WW_宇航员']];
catalog.top.items = outfitRows.map(([key, actual, preview]) => ({ key, name: preview.slice(3).replace('sylm','DSYLM'), preview: WINDOW_PATH + `e_上衣橱窗/${outfitFile(preview, 'top')}`, ...play(`6_上衣/${outfitFile(actual, 'top')}`), set: key, egg: ['hp','manservant','rabbit'].includes(key) ? key : null, aboveHair: key === 'unicorn', extra: key === 'hp' ? [PATH + '9_后层/C1_hp后内布.png'] : key === 'unicorn' ? [PATH + '9_后层/E1_独角兽后紫布.png'] : key === 'childhood' ? [PATH + '4_中层/F_儿童节领带.png'] : key === 'doctor' ? [PATH + '9_后层/T1_医生s后.png'] : [] }));
catalog.bottom.items = outfitRows.filter(([key]) => key !== 'hp').map(([key, actual, preview]) => ({ key, name: preview.slice(3).replace('sylm','DSYLM'), preview: WINDOW_PATH + `f_下装橱窗/${outfitFile(preview, 'bottom')}`, ...play(`7_下装/${outfitFile(actual, 'bottom')}`), set: key, egg: ['manservant','rabbit'].includes(key) ? key : null, front: ['childhood','tuna','hanbok'].includes(key) }));
const eggHeadwear = [
  { key:'manservant', name:'男仆头饰', preview:WINDOW_PATH+'a_头饰橱窗/KK_男仆.png', ...play('1_头饰/K_男仆.png'), set:'manservant', egg:'manservant' },
  { key:'rabbit', name:'兔男郎头饰', preview:WINDOW_PATH+'a_头饰橱窗/SS_兔男郎.png', ...play('1_头饰/S_兔男郎.png'), set:'rabbit', egg:'rabbit' }
];
catalog.accessory.items = catalog.accessory.items.filter((item)=>!['manservant','rabbit'].includes(item.key));
catalog.head.items.push(...eggHeadwear);
const addedTopLayers = { winter: '4_中层/D_冬日围巾.png', hanbok: '4_中层/Hh_韩服s.png' };
Object.entries(addedTopLayers).forEach(([key,path]) => { const item=catalog.top.items.find((entry)=>entry.key===key); item.extra=[...(item.extra||[]),PATH+path]; });
const renamedLooks = { snake: '18MGA', doctor: 'dope' };
Object.entries(renamedLooks).forEach(([key,name]) => { catalog.top.items.find((item)=>item.key===key).name=name; catalog.bottom.items.find((item)=>item.key===key).name=name; });
const shuffledItems = (items) => {
  const result=[...items];
  for(let index=result.length-1;index>0;index--){const swapIndex=Math.floor(Math.random()*(index+1));[result[index],result[swapIndex]]=[result[swapIndex],result[index]];}
  return result;
};
catalog.top.items=shuffledItems(catalog.top.items);
catalog.bottom.items=shuffledItems(catalog.bottom.items);
Object.values(catalog).forEach((group) => { group.index = byKey(group.items); });

const sets = [
  ['dsylm','DSYLM',{hair:'side',top:'dsylm',bottom:'dsylm'}],['festa','Festa',{hair:'smallcurl',top:'festa',bottom:'festa'}],['hp','HP',{top:'hp',bottom:'doctor'}],['winter','冬日',{hair:'center',top:'winter',bottom:'winter'}],['unicorn','独角兽',{hair:'purple',top:'unicorn',bottom:'unicorn'}],['childhood','儿童节',{hair:'straight',head:'childhood',top:'childhood',bottom:'childhood'}],['navy','海军',{hair:'slick',head:'navy',top:'navy',bottom:'navy'}],['hanbok','韩服',{hair:'straight',head:'hanbok',top:'hanbok',bottom:'hanbok'}],['butterfly','蝴蝶',{hair:['straight','slick'],top:'butterfly',bottom:'butterfly'},{hair:'h'}],['tuna','金枪鱼',{hair:'smallcurl',top:'tuna',bottom:'tuna'}],['manservant','男仆',{accessory:'manservant',top:'manservant',bottom:'manservant'}],['cowboy','牛仔',{hair:'bracket',head:'cowboy',top:'cowboy',bottom:'cowboy'}],['runwild','跑野',{hair:'straight',head:'runwild',top:'runwild',bottom:'runwild'}],['runjin','跑珍',{top:'runjin',bottom:'runjin'}],['apple','苹果头',{hair:'apple',top:'apple',bottom:'apple'}],['snake','蛇西装',{hair:'dope',top:'snake',bottom:'snake'}],['childsuit','童年西装',{hair:'short',top:'childsuit',bottom:'childsuit'}],['graffiti','涂鸦',{hair:'headband',top:'graffiti',bottom:'graffiti'}],['rabbit','兔男郎',{accessory:'rabbit',top:'rabbit',bottom:'rabbit'}],['doctor','医生',{hair:'dope',top:'doctor',bottom:'doctor'}],['hug','拥抱',{hair:'short',top:'hug',bottom:'hug'}],['astronaut','宇航员',{hair:'smallcurl',head:'astronaut',top:'astronaut',bottom:'astronaut'}]
].map(([key,name,needs,colors={}]) => ({key,name,needs,colors}));
Object.assign(sets.find((set)=>set.key==='snake'),{name:'18MGA'});
Object.assign(sets.find((set)=>set.key==='doctor'),{name:'dope'});
Object.assign(sets.find((set)=>set.key==='astronaut').needs,{hair:'bigcurl'});
sets.find((set)=>set.key==='astronaut').colors.hair='z';
['manservant','rabbit'].forEach((key)=>{const set=sets.find((entry)=>entry.key===key);delete set.needs.accessory;set.needs.head=key;});
const setLinks = {
  runjin: [
    { platform:'Ytb', url:'https://www.youtube.com/watch?v=vE2SuB_8z00&list=RDvE2SuB_8z00&start_radio=1' },
    { platform:'Bilibili', url:'https://www.bilibili.com/video/BV1VeQFBDEFK/?spm_id_from=333.1387.upload.video_card.click&vd_source=d99b77ec7da03097c4e129c9c43a021a' }
  ],
  butterfly: [
    { platform:'Ytb', url:'https://www.youtube.com/watch?v=UtpOCd916To&list=PLrLbO_XXMoN_GAApo4LJsEfIU8kJk1iav&index=85' },
    { platform:'微博', url:'https://weibo.com/7765092018/5369895934233969' }
  ],
  unicorn: [
    { platform:'Bilibili', url:'https://www.bilibili.com/video/BV1j64y1u7pn/?spm_id_from=333.337.search-card.all.click&vd_source=d99b77ec7da03097c4e129c9c43a021a' },
    { platform:'小红书', url:'https://小红书link.cn/o/AtXwyTClrlE' }
  ],
  festa: [
    { platform:'Ytb', url:'https://www.youtube.com/watch?v=v4UgpdzuCPU' },
    { platform:'Bilibili', url:'https://www.bilibili.com/video/BV1kuMHzNESS/?spm_id_from=333.337.search-card.all.click' }
  ],
  hanbok: [
    { platform:'Ytb', url:'https://www.youtube.com/watch?v=vLAINzgNKKc' },
    { platform:'小红书', url:'https://小红书link.cn/o/3w3JLhlhHAb' }
  ],
  tuna: [
    { platform:'Ytb', url:'https://www.youtube.com/watch?v=cQA7VKSvXFM&list=RDcQA7VKSvXFM&start_radio=1' },
    { platform:'Bilibili', url:'https://www.bilibili.com/video/BV1NL41177Ew/?spm_id_from=333.337.search-card.all.click' }
  ],
  astronaut: [
    { platform:'Ytb', url:'https://www.youtube.com/watch?v=c6ASQOwKkhk&list=RDc6ASQOwKkhk&start_radio=1' },
    { platform:'Bilibili', url:'https://www.bilibili.com/video/BV1xD4y1b7W7/?spm_id_from=333.337.search-card.all.click' }
  ],
  dsylm: [
    { platform:'Ytb', url:'https://www.youtube.com/watch?v=o7BcyAd6rqg&list=RDo7BcyAd6rqg&start_radio=1' },
    { platform:'Bilibili', url:'https://www.bilibili.com/video/BV1kjEWzeERK/?spm_id_from=333.337.search-card.all.click&vd_source=d99b77ec7da03097c4e129c9c43a021a' }
  ],
  winter: [
    { platform:'Bilibili', url:'https://bili2233.cn/J3cWZRa' },
    { platform:'小红书', url:'https://小红书link.cn/o/4cfPmpJUIhg' }
  ],
  snake: [
    { platform:'Ytb', url:'https://www.youtube.com/watch?v=dR39oVNGe54' },
    { platform:'Bilibili', url:'https://bilibili.com/video/BV1Yb411c7aH/?spm_id_from=333.337.search-card.all.click' }
  ],
  navy: [
    { platform:'Ytb', url:'https://www.youtube.com/watch?v=EX_adhquHc0' },
    { platform:'Bilibili', url:'https://www.bilibili.com/video/BV1WK41197ph/?spm_id_from=333.337.search-card.all.click&vd_source=d99b77ec7da03097c4e129c9c43a021a' }
  ],
  doctor: [
    { platform:'Ytb', url:'https://www.youtube.com/watch?v=H8lYMWZD5P8&list=RDH8lYMWZD5P8&start_radio=1' },
    { platform:'小红书', url:'https://小红书link.cn/o/1fCIpTm5MyC' }
  ],
  graffiti: [
    { platform:'Ytb', url:'https://www.youtube.com/watch?v=zpZQuLOugdI' },
    { platform:'Bilibili', url:'https://www.bilibili.com/video/BV1D441167C8/?spm_id_from=333.337.search-card.all.click&vd_source=d99b77ec7da03097c4e129c9c43a021a' }
  ],
  runwild: [
    { platform:'Ytb', url:'https://www.youtube.com/watch?v=uoHol5Dr_go&list=RDuoHol5Dr_go&start_radio=1' },
    { platform:'Bilibili', url:'https://www.bilibili.com/video/BV1fUmRYyE8j/?spm_id_from=333.337.search-card.all.click&vd_source=d99b77ec7da03097c4e129c9c43a021a' }
  ],
  childhood: [
    { platform:'Ytb', url:'https://www.youtube.com/watch?v=Dx_rvhYZlG0' },
    { platform:'Bilibili', url:'https://www.bilibili.com/video/BV1RDbr6nEZb/?spm_id_from=333.1387.upload.video_card.click&vd_source=d99b77ec7da03097c4e129c9c43a021a' }
  ],
  hug: [
    { platform:'Ytb', url:'https://www.youtube.com/watch?v=iWqK3zGOTyk' },
    { platform:'Bilibili', url:'https://bili2233.cn/eQWzl7v' }
  ],
  childsuit: [
    { platform:'Bilibili', url:'https://bili2233.cn/iInxLdE' }
  ],
  cowboy: [
    { platform:'Ytb', url:'https://www.youtube.com/watch?v=LcHcZMV9--M' },
    { platform:'Bilibili', url:'https://www.bilibili.com/video/BV1qikWBNEHi/?spm_id_from=333.1387.upload.video_card.click' }
  ],
  apple: [
    { platform:'Bilibili', url:'https://www.bilibili.com/video/BV1hw411f7va/?spm_id_from=333.337.search-card.all.click' }
  ]
};
const setsWithoutMediaPopup = new Set(['hp','manservant','rabbit']);
const eggInfo = {
  hp: { question:'最喜欢玩的游戏', options:['大富翁','冒险岛','贪吃蛇'], answer:'冒险岛' },
  manservant: { question:'最喜欢吃的食物', options:['水拌生鱼片','猪肉汤饭','薄荷巧克力'], answer:'水拌生鱼片' },
  rabbit: { question:'为宠物写的歌是', options:['Tonight','Epiphany','Awake'], answer:'Tonight' }
};
const bottomHints = {
  dsylm:'这个腰带好酷呀，似乎在某次solo主打mv中看见过?',
  festa:'很帅气的破洞裤，似乎是这两年某次周年庆物料中出现过?',
  winter:'很干净的白裤子，或许会适合冬天的氛围?',
  unicorn:'这个花纹很特殊呢，是什么动物呢?',
  childhood:'很可爱的背带裤红鞋子，似乎是防x幼儿园的衣服?',
  navy:'很帅气的白裤高筒靴，有种海军军官的气质呢~',
  hanbok:'好特殊的版型，或许是哪个民族的传统服饰?',
  butterfly:'浅蓝色牛仔裤，或许在阿x郎巡演上穿过?',
  tuna:'很方便活动的背带裤，或许会适合钓鱼穿?',
  manservant:'带花边的大腿环?究竟是什么穿搭啊喂!',
  cowboy:'很酷的全黑色下装，搭配红色的牛仔外套怎么样?',
  runwild:'好清爽的短裤白鞋，或许适合配白衬衫在海边度假?',
  runjin:'好明显的品牌logo，似乎在跑珍巡演上见过很多次呢!',
  apple:'牛仔裤配可爱的黄鞋子，或许会适合金发和白紫t恤?',
  snake:'很酷的全黑色下装，搭配有特殊图案的白衬衫黑领带怎么样?',
  childsuit:'灰格子西装裤，似乎在某人的童年照里见到过?',
  graffiti:'很基础的牛仔裤白鞋，或许会适合紫发和涂鸦短袖?',
  rabbit:'带兔尾巴的渔网袜，小孩儿不准看!',
  doctor:'很正式的西装裤，隐约听到了一声“绝了”…?，或许也会适合魔法元素~',
  hug:'很常见的牛仔裤黑鞋，似乎在某人刚退伍的活动上见过? 看着有种很温暖的感觉',
  astronaut:'有点美式的九分西装裤白袜黑皮鞋，或许会和“宇宙”“宇航员”相关?'
};
const state = { category:'head', page:0, head:null, accessory:[], accessoryColors:{}, hair:'side', hairColor:'h', face:'formula', faceColor:'h', top:null, bottom:null, unlocked:new Set(), lastMatch:null, activeEgg:null, eggAnswer:null };
const pageSize = 6; const $ = (id) => document.getElementById(id);
const faceSfx = { smug:'sfx-handsome', angry:'sfx-handsome', naughty:'sfx-handsome', formula:'sfx-pretty', closed:'sfx-pretty', shy:'sfx-pretty', smile:'sfx-hum' };
const stickerFiles = [
  ...['rj.png','rj开心.png','rj笑.png','rj星星眼.png','wooteo.png','爱心.png',
    '补丁.png','哈哈.png','花.png','沮丧.png','开心.png','乐符.png',
    '闪光.png','生气.png','问号.png','星星.png'].map(file => '主要贴纸/' + file),
  '2200226a767163b6a49f49a3fc7c61c8.png','2496.png','320a9179a3416fe532a18621a01cc233.png','54bad791eea56615ec69e7a6c7f1e04e.png','59167d03c5f53f55ad75a5d15f89b21c.png','5cc07f9a9951850fbe8259338f9559ae.png','69be10a212abcbfcc2afcbc637b2c835.png','820c5f83abf70f9dc2b9eac4b4fb4c52.png','880313e0c7e8bd3c4aaa262eeb441b00.png','8b9142b10c21f08ba52fde4899499110.png','a172caf9a9cf770be22177cb3cd32eec.png','a535075e37f930dc6aa6be630adfa1e9.png'];
let selectedSticker = null;
let savePreviewUrl = null;
function playSfx(id){const audio=$(id);if(!audio)return;audio.currentTime=0;audio.play().catch(()=>{});}
const selected = (category,key) => category === 'accessory' ? state.accessory.includes(key) : state[category] === key;
const categoryIsEmpty = (category) => category === 'accessory' ? state.accessory.length === 0 : state[category] == null;
const currentItem = (category) => category === 'accessory' ? state.accessory.map((key) => catalog[category].index[key]) : catalog[category].index[state[category]];
const isLocked = (item) => Boolean(item?.egg && !state.unlocked.has(item.egg));
const hasSetHint = (item) => sets.some((set) => Object.values(set.needs).some((need) => Array.isArray(need) ? need.includes(item.key) : need === item.key));
function renderTabs(){ $('category-tabs').innerHTML=Object.entries(catalog).map(([key,group])=>`<button class="category-tab ${key===state.category?'active':''}" data-category="${key}">${escapeHtml(t(group.label))}</button>`).join(''); }
function colorForItem(category,item){return category==='accessory'?(state.accessoryColors[item.key]||'h'):(state[category+'Color']||'h')}
function renderGrid(){
  const group=catalog[state.category],canClear=!['hair','face'].includes(state.category),displayItems=canClear?[{key:'__clear__',name:'清空',clear:true},...group.items]:group.items,total=Math.ceil(displayItems.length/pageSize),grid=$('item-grid');
  state.page=Math.min(state.page,total-1);
  grid.dataset.category=state.category;
  const visible=displayItems.slice(state.page*pageSize,state.page*pageSize+pageSize);
  grid.innerHTML=visible.map((item)=>{
    if(item.clear)return `<article class="closet-item clear-item ${categoryIsEmpty(state.category)?'selected':''}" data-key="__clear__"><button class="item-main" aria-label="清空${escapeHtml(t(group.label))}"><span class="clear-symbol">×</span></button></article>`;
    const variant=item.variants?colorForItem(state.category,item):null;
    const variantData=item.variants?.[variant];
    const source=item.variants?(variantData?.preview||item.preview.replace(/h\.png$/,`${variant}.png`)):item.preview;
    const locked=isLocked(item),hint=hasSetHint(item),swatches=item.swatches||[{value:'h',label:'黑色',className:'black'},{value:'z',label:'棕色',className:'brown'}];
    const itemName=state.category==='accessory'?`<span class="item-name">${escapeHtml(t(item.name))}</span>`:'';
    return `<article class="closet-item ${selected(state.category,item.key)?'selected':''} ${locked?'locked':''}" data-key="${item.key}"><button class="item-main" aria-label="选择${escapeHtml(t(item.name))}"><img src="${img(source)}" alt="${escapeHtml(t(item.name))}" loading="lazy" />${locked?'<span class="lock">🔒</span>':''}</button>${item.variants?`<div class="swatches">${swatches.map((swatch)=>`<button class="swatch ${swatch.className} ${variant===swatch.value?'chosen':''}" data-color="${swatch.value}" aria-label="${escapeHtml(t(swatch.label))}"></button>`).join('')}</div>`:''}${itemName}${hint?`<span class="set-hint">${escapeHtml(t('可搭配成套'))}</span>`:''}</article>`;
  }).join('');
  $('pager').hidden=total<=1;$('page-status').textContent=`${state.page+1} / ${total}`;$('previous-page').disabled=state.page===0;$('next-page').disabled=state.page===total-1;
}
function clearCategory(){if(state.category==='accessory'){state.accessory=[];state.accessoryColors={}}else state[state.category]=null;if(state.category==='bottom'){clearTimeout(bottomHintTimer);$('bottom-hint').classList.remove('show');$('bottom-hint').hidden=true}renderGrid();renderStage()}
function assetsFor(item,color){if(!item)return [];const variant=item.variants?item.variants[color]:item;return [...(variant.assets||[]),...(item.extra||[])];}function addLayer(path,order){const node=document.createElement('img');node.src=img(path);node.alt='';node.className='wear-layer';node.style.zIndex=String(order);$('layer-stack').append(node);}
function renderStage(){$('layer-stack').replaceChildren();const layers=[];const addAssets=(item,color,specialFront=false)=>assetsFor(item,color).forEach((path)=>layers.push({path,order:zIndexForAsset(path,{...item,front:specialFront})}));const head=currentItem('head'),hair=currentItem('hair'),face=currentItem('face'),top=currentItem('top'),bottom=currentItem('bottom');addAssets(head);currentItem('accessory').forEach((item)=>addAssets(item,colorForItem('accessory',item)));addAssets(bottom,null,shouldRaiseBottom(top,bottom));addAssets(top);addAssets(face,state.faceColor);addAssets(hair,state.hairColor);const model=PATH+'8_人模.png';layers.push({path:model,order:zIndexForAsset(model)});layers.sort((a,b)=>a.order-b.order).forEach(({path,order})=>addLayer(path,order));checkMatch();}
function matches(set){const piecesMatch=Object.entries(set.needs).every(([category,need])=>{const selectedKeys=category==='accessory'?state.accessory:[state[category]];return (Array.isArray(need)?need:[need]).some((key)=>selectedKeys.includes(key))});const colorsMatch=Object.entries(set.colors).every(([category,color])=>state[category+'Color']===color);return piecesMatch&&colorsMatch}function checkMatch(){const hint=$('match-hint'),found=sets.find(matches);if(!found){state.lastMatch=null;hint.textContent='';hint.hidden=true;return}hint.textContent=t('✦ 已凑齐「{setName}」套装！',{setName:t(found.name)});hint.hidden=false;if(state.lastMatch===found.key)return;state.lastMatch=found.key;playSfx('sfx-yay');if(!setsWithoutMediaPopup.has(found.key))showMatch(found)}
function showMatch(set){
  const links=setLinks[set.key]||[],container=$('media-links');
  $('match-title').textContent=t('你配成了「{setName}」套装！',{setName:t(set.name)});
  $('match-copy').textContent=t(links.length?'选择平台，跳转查看这套造型的对应舞台：':'这套造型暂时没有提供对应舞台链接。');
  container.replaceChildren(...links.map(({platform,url})=>{const anchor=document.createElement('a');anchor.className='media-platform-link';anchor.dataset.platform=platform;anchor.href=url;anchor.target='_blank';anchor.rel='noopener noreferrer';anchor.textContent=t(platform);return anchor}));
  $('media-notes').hidden=!links.length;
  $('match-dialog').showModal();
}
let bottomHintTimer;
function showBottomHint(item){
  const message=bottomHints[item.key];if(!message)return;
  const bubble=$('bottom-hint');clearTimeout(bottomHintTimer);bubble.textContent=t(message);bubble.hidden=false;
  requestAnimationFrame(()=>bubble.classList.add('show'));
  bottomHintTimer=setTimeout(()=>{bubble.classList.remove('show');setTimeout(()=>{if(!bubble.classList.contains('show'))bubble.hidden=true},250)},Math.max(2600,t(message).length*48));
}
function chooseItem(key){
  const group=catalog[state.category],item=group.index[key];if(isLocked(item))return openEgg(item.egg);
  if(group.multi)state.accessory=state.accessory.includes(key)?state.accessory.filter((itemKey)=>itemKey!==key):[...state.accessory,key];
  else if(state.category==='head'&&state.head===key)state.head=null;
  else state[state.category]=key;
  if(state.category==='face')playSfx(faceSfx[key]);
  if(state.category==='bottom')showBottomHint(item);
  renderGrid();renderStage();
}
function chooseColor(key,color){const group=catalog[state.category],item=group.index[key];if(isLocked(item))return openEgg(item.egg);if(group.multi){if(!state.accessory.includes(key))state.accessory=[...state.accessory,key];state.accessoryColors[key]=color}else{state[state.category]=key;state[state.category+'Color']=color}renderGrid();renderStage()}
function openEgg(key){
  const info=eggInfo[key];state.activeEgg=key;state.eggAnswer=null;$('egg-question').textContent=t(info.question);$('egg-feedback').textContent='';
  $('egg-options').innerHTML=info.options.map((option)=>`<button type="button" class="egg-option" data-answer="${escapeHtml(option)}">${escapeHtml(t(option))}</button>`).join('');
  $('egg-dialog').showModal();
}
function unlockEgg(){
  if(state.eggAnswer!==eggInfo[state.activeEgg].answer){$('egg-feedback').textContent=t("再试一次吧><");return}
  state.unlocked.add(state.activeEgg);$('egg-dialog').close();showToast('彩蛋装扮已解锁！');renderGrid();
}
function showToast(message){const toast=$('toast');toast.textContent=t(message);toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2400)}
function selectSticker(node){if(selectedSticker)selectedSticker.classList.remove('selected');selectedSticker=node;if(node)node.classList.add('selected')}
function updateStickerTransform(node){node.style.transform=`translate(-50%, -50%) scale(${node.dataset.scale}) rotate(${node.dataset.rotation}deg)`}
function addSticker(source){
  const sticker=document.createElement('img');sticker.src=img('贴纸（分享页装饰）/'+source);sticker.alt='装饰贴纸';sticker.className='placed-sticker';sticker.dataset.scale='1';sticker.dataset.rotation='0';sticker.style.left='50%';sticker.style.top='50%';updateStickerTransform(sticker);$('placed-stickers').append(sticker);selectSticker(sticker);
  sticker.addEventListener('pointerdown',(event)=>{event.preventDefault();selectSticker(sticker);sticker.setPointerCapture(event.pointerId);const area=$('finished-card').getBoundingClientRect();const move=(moveEvent)=>{sticker.style.left=`${Math.max(0,Math.min(100,(moveEvent.clientX-area.left)/area.width*100))}%`;sticker.style.top=`${Math.max(0,Math.min(100,(moveEvent.clientY-area.top)/area.height*100))}%`};const stop=()=>{sticker.removeEventListener('pointermove',move);sticker.removeEventListener('pointerup',stop);sticker.removeEventListener('pointercancel',stop)};sticker.addEventListener('pointermove',move);sticker.addEventListener('pointerup',stop);sticker.addEventListener('pointercancel',stop)});
}
function renderStickerTray(){$('sticker-tray').innerHTML=stickerFiles.map((file)=>`<button type="button" data-sticker="${file}" aria-label="添加贴纸"><img src="${img('贴纸（分享页装饰）/'+file)}" alt="" loading="lazy" /></button>`).join('')}
function prepareDecoration(){$('finished-layer-stack').innerHTML=$('layer-stack').innerHTML;$('game-shell').hidden=true;$('game-shell').setAttribute('aria-hidden','true');$('decorate-screen').hidden=false;$('decorate-screen').removeAttribute('aria-hidden');window.scrollTo({top:0,behavior:'smooth'})}
function finishLook(){playSfx('sfx-ta-da');prepareDecoration()}
async function imageReady(image){
  if(image.complete)return Boolean(image.naturalWidth);
  await new Promise((resolve)=>{
    const done=()=>{
      image.removeEventListener('load',done);
      image.removeEventListener('error',done);
      resolve();
    };
    image.addEventListener('load',done,{once:true});
    image.addEventListener('error',done,{once:true});
    if(image.complete)done();
  });
  return Boolean(image.naturalWidth);
}
function roundedRect(context,x,y,width,height,radius){context.beginPath();if(context.roundRect)context.roundRect(x,y,width,height,radius);else{context.moveTo(x+radius,y);context.arcTo(x+width,y,x+width,y+height,radius);context.arcTo(x+width,y+height,x,y+height,radius);context.arcTo(x,y+height,x,y,radius);context.arcTo(x,y,x+width,y,radius);context.closePath()}}
async function createFinishedLookBlob(){
  const card=$('finished-card'),cardRect=card.getBoundingClientRect(),ratio=Math.min(3,Math.max(2,window.devicePixelRatio||1)),canvas=document.createElement('canvas'),context=canvas.getContext('2d');
  canvas.width=Math.round(cardRect.width*ratio);canvas.height=Math.round(cardRect.height*ratio);context.scale(ratio,ratio);context.fillStyle='#fff';context.fillRect(0,0,cardRect.width,cardRect.height);
  $('save-to-album').textContent=t("正在绘制图层…");
  const layerImages=[...$('finished-layer-stack').querySelectorAll('img')];await Promise.all(layerImages.map(imageReady));
  for(const image of layerImages){if(!image.naturalWidth)continue;const bounds=image.getBoundingClientRect();context.drawImage(image,bounds.left-cardRect.left,bounds.top-cardRect.top,bounds.width,bounds.height)}
  const placedStickers=[...$('placed-stickers').querySelectorAll('.placed-sticker')];await Promise.all(placedStickers.map(imageReady));
  for(const sticker of placedStickers){if(!sticker.naturalWidth)continue;const x=parseFloat(sticker.style.left)/100*cardRect.width,y=parseFloat(sticker.style.top)/100*cardRect.height,scale=Number(sticker.dataset.scale),rotation=Number(sticker.dataset.rotation)*Math.PI/180,width=sticker.offsetWidth*scale,height=sticker.offsetHeight*scale;context.save();context.translate(x,y);context.rotate(rotation);context.drawImage(sticker,-width/2,-height/2,width,height);context.restore()}
  const label=$('finished-card').querySelector('.finished-card-label'),labelRect=label.getBoundingClientRect(),labelWidth=labelRect.width,labelHeight=labelRect.height,labelX=labelRect.left-cardRect.left+labelWidth/2,labelY=labelRect.top-cardRect.top+labelHeight/2;context.save();context.translate(labelX,labelY);context.rotate(4*Math.PI/180);roundedRect(context,-labelWidth/2,-labelHeight/2,labelWidth,labelHeight,10);context.fillStyle='#fffdf5';context.fill();context.lineWidth=2;context.strokeStyle='#614b45';context.stroke();context.fillStyle='#614b45';context.textAlign='center';context.textBaseline='middle';context.font='700 10px sans-serif';context.fillText('MIRACLE',0,-7);context.font='800 14px sans-serif';context.fillText('JIN',0,8);context.restore();
  context.lineWidth=3;context.strokeStyle='#614b45';roundedRect(context,1.5,1.5,cardRect.width-3,cardRect.height-3,29);context.stroke();
  $('save-to-album').textContent=t("正在编码图片…");
  const dataUrl=canvas.toDataURL('image/png'),base64=dataUrl.slice(dataUrl.indexOf(',')+1),binary=atob(base64),bytes=new Uint8Array(binary.length);for(let index=0;index<binary.length;index++)bytes[index]=binary.charCodeAt(index);return new Blob([bytes],{type:'image/png'});
}
function finishedLookFileName(){return `奇迹珍珍-今日造型-${new Date().toISOString().slice(0,10)}.png`}
function showSaveDialog(blob){if(savePreviewUrl)URL.revokeObjectURL(savePreviewUrl);savePreviewUrl=URL.createObjectURL(blob);$('save-preview').src=savePreviewUrl;const link=$('confirm-download');link.href=savePreviewUrl;link.download=finishedLookFileName();$('save-dialog').showModal()}
async function saveFinishedLook(){
  const button=$('save-to-album');button.disabled=true;button.textContent=t("图片生成中…");
  try{
    if(location.protocol==='file:'){showToast('请双击“本地启动游戏.bat”打开网页后再保存');return}
    const blob=await createFinishedLookBlob();
    showSaveDialog(blob);showToast('图片已生成，请点击“下载 PNG 到本地”')
  }catch(error){console.error(error);showToast(error.name==='SecurityError'?'浏览器阻止了图片导出，请使用本地启动器打开':'图片保存失败，请刷新页面后重试')}
  finally{button.disabled=false;button.textContent=t("保存到相册")}
}
function createPetals(){const field=$('petal-field');for(let i=0;i<20;i++){const petal=document.createElement('i');petal.className='petal';petal.style.setProperty('--petal-left',`${Math.random()*100}%`);petal.style.setProperty('--petal-size',`${9+Math.random()*13}px`);petal.style.setProperty('--petal-opacity',(.45+Math.random()*.45).toFixed(2));petal.style.setProperty('--petal-duration',`${7+Math.random()*7}s`);petal.style.setProperty('--petal-delay',`${-Math.random()*14}s`);petal.style.setProperty('--petal-drift',`${-80+Math.random()*160}px`);field.append(petal)}}
function enterGame(){const cover=$('cover-screen'),game=$('game-shell');game.hidden=false;game.removeAttribute('aria-hidden');document.body.classList.remove('cover-active');cover.classList.add('leaving');startBgm(false);setTimeout(()=>{cover.hidden=true},600)}
function resetLook(){Object.assign(state,{head:null,accessory:[],accessoryColors:{},hair:'side',hairColor:'h',face:'formula',faceColor:'h',top:null,bottom:null,page:0,lastMatch:null,eggAnswer:null});clearTimeout(bottomHintTimer);$('bottom-hint').classList.remove('show');$('bottom-hint').hidden=true;renderGrid();renderStage();showToast('已恢复初始皮肤')}
$('category-tabs').addEventListener('click',(event)=>{const button=event.target.closest('[data-category]');if(!button)return;state.category=button.dataset.category;state.page=0;renderTabs();renderGrid()});
$('item-grid').addEventListener('click',(event)=>{const card=event.target.closest('[data-key]');if(!card)return;if(card.dataset.key==='__clear__')return clearCategory();const color=event.target.closest('[data-color]')?.dataset.color;color?chooseColor(card.dataset.key,color):chooseItem(card.dataset.key)});
$('egg-options').addEventListener('click',(event)=>{const option=event.target.closest('[data-answer]');if(!option)return;state.eggAnswer=option.dataset.answer;$('egg-options').querySelectorAll('.egg-option').forEach((button)=>button.classList.toggle('selected',button===option));$('egg-feedback').textContent=''});
$('previous-page').onclick=()=>{state.page--;renderGrid()};$('next-page').onclick=()=>{state.page++;renderGrid()};$('reset-look').onclick=resetLook;$('finish-look').onclick=finishLook;$('character-voice').onclick=()=>playSfx('sfx-hum');document.querySelectorAll('[data-close-dialog]').forEach((button)=>button.onclick=()=>button.closest('dialog').close());$('unlock-egg').onclick=unlockEgg;
$('back-to-game').onclick=()=>{$('decorate-screen').hidden=true;$('decorate-screen').setAttribute('aria-hidden','true');$('game-shell').hidden=false;$('game-shell').removeAttribute('aria-hidden');window.scrollTo({top:0,behavior:'smooth'})};
$('sticker-tray').addEventListener('click',(event)=>{const button=event.target.closest('[data-sticker]');if(button)addSticker(button.dataset.sticker)});
$('save-to-album').onclick=saveFinishedLook;
$('confirm-download').onclick=()=>showToast('下载已开始，请查看浏览器下载记录');
document.querySelector('.sticker-tools').addEventListener('click',(event)=>{const action=event.target.closest('[data-sticker-action]')?.dataset.stickerAction;if(!action||!selectedSticker)return showToast('请先选择一张贴纸');if(action==='delete'){selectedSticker.remove();selectSticker(null);showToast('已删除所选贴纸');return}let scale=Number(selectedSticker.dataset.scale),rotation=Number(selectedSticker.dataset.rotation);if(action==='grow')scale=Math.min(3,scale+.15);if(action==='shrink')scale=Math.max(.35,scale-.15);if(action==='rotate-right')rotation+=15;if(action==='rotate-left')rotation-=15;selectedSticker.dataset.scale=String(scale);selectedSticker.dataset.rotation=String(rotation);updateStickerTransform(selectedSticker)});
async function startBgm(showError=false){const audio=$('bgm');try{await audio.play();$('music-toggle').classList.add('playing');$('music-toggle').setAttribute('aria-label','暂停背景音乐');return true}catch{if(showError)showToast('请再次点击以播放背景音乐');return false}}
function armAutoplayFallback(){const resume=()=>{startBgm(false);document.removeEventListener('pointerdown',resume);document.removeEventListener('keydown',resume)};document.addEventListener('pointerdown',resume,{once:true});document.addEventListener('keydown',resume,{once:true})}
async function initializeBgm(){const audio=$('bgm');audio.defaultMuted=false;audio.muted=false;const started=await startBgm(false);if(!started)armAutoplayFallback()}
$('music-toggle').onclick=async()=>{const audio=$('bgm');if(audio.paused)await startBgm(true);else{audio.pause();$('music-toggle').classList.remove('playing');$('music-toggle').setAttribute('aria-label','播放背景音乐')}};$('start-game').onclick=enterGame;createPetals();renderTabs();renderGrid();renderStage();renderStickerTray();if(document.readyState==='complete')initializeBgm();else window.addEventListener('load',initializeBgm,{once:true});

window.addEventListener('game-language-change',()=>{renderTabs();renderGrid();checkMatch();});
