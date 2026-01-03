
import { HikingSpot } from './types';

const REGIONS = ['西湖区', '西湖风景区', '余杭区', '萧山区', '临安区', '富阳区', '桐庐县', '建德市', '淳安县', '滨江区'];

const EXPERIENCE_TEMPLATES = [
  "真的太好拍了！📸 周末带娃来这里简直是满分体验。一路上都是绿意，宝贝在小溪边抓到了小鱼，开心坏了！记得给娃带双备用的袜子哦～🧦",
  "避开人群的绝美秘境！🌲 这里的竹林太治愈了，空气清新到想打包带走。小朋友一路上都在认植物，完全没有喊累。五星推荐！⭐⭐⭐⭐⭐",
  "如果你想找一个能遛娃又能看落日的地方，选这里没错。🌅 山顶的视野绝了，宝贝说他看到了整个世界的尽头。一定要带上相机！📷",
  "这里的坡度非常友好，即便是3岁的萌娃也能轻松handle。山脚下的咖啡店也很适合休息，妈妈们也可以美美地喝个下午茶。☕🍰",
  "非常有挑战性的一条线，建议5岁以上的宝贝尝试。虽然有点累，但登顶那一刻的成就感是无价的！宝贝一路上表现得像个小超人。🦸‍♂️",
];

const HIGHLIGHTS_POOL = ['绝美溯溪', '天然氧吧', '避暑圣地', '古道探秘', '摄影大片', '亲子互动', '茶田风光', '落日余晖'];

const generateRoutes = (): HikingSpot[] => {
  const baseNames = ['九溪', '宝石山', '云栖', '径山', '大奇山', '天目山', '湘湖', '午潮山', '灵隐', '梅家坞', '龙井', '玉皇山', '万松岭', '十里琅珰', '栖霞岭'];
  
  const routes: HikingSpot[] = [];
  
  for (let i = 1; i <= 100; i++) {
    const baseName = baseNames[(i - 1) % baseNames.length];
    const region = REGIONS[i % REGIONS.length];
    const difficulty = i % 5 === 0 ? '挑战' : i % 3 === 0 ? '中等' : '简单';
    
    // 为每个地点生成5张不同的图片
    const images = Array.from({ length: 5 }, (_, idx) => 
      `https://picsum.photos/seed/hz-hiking-${i}-${idx}/1000/800`
    );
    
    routes.push({
      id: i.toString(),
      name: `${baseName}${i > baseNames.length ? '·深度游' + Math.ceil(i/baseNames.length) : ''}`,
      region: region,
      distance: `${5 + (i % 50)}km`,
      duration: `${20 + (i % 80)}min`,
      difficulty: difficulty,
      highlights: [
        HIGHLIGHTS_POOL[i % HIGHLIGHTS_POOL.length],
        HIGHLIGHTS_POOL[(i + 1) % HIGHLIGHTS_POOL.length],
        '周末去哪儿'
      ],
      description: `杭州周末遛娃圣地！这里的${baseName}风景如画，是妈妈圈里口碑超赞的一条路线。✨`,
      childFriendlyReasons: [
        "路面平稳，宝贝跑跑跳跳也不怕。👟",
        "沿途有很多长椅，累了随时可以休息。🥤",
        "不仅能爬山，还能近距离观察大自然。🐜"
      ],
      experience: EXPERIENCE_TEMPLATES[i % EXPERIENCE_TEMPLATES.length],
      rating: 4 + (i % 2 === 0 ? 1 : 0),
      imageUrls: images
    });
  }
  
  return routes;
};

export const HIKING_SPOTS: HikingSpot[] = generateRoutes();

export const SAFETY_TIPS = [
  "随身携带驱蚊水和防晒霜。☀️",
  "给孩子多准备一套衣服，防止出汗感冒或玩水弄湿。👕",
  "带足充足的饮用水和简单的小零食补充体力。🍭",
  "出发前检查天气，山间天气变化快。⛈️",
  "教会孩子‘爱护自然，不留垃圾’。♻️"
];
