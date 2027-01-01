const placementGroups = {
   basic: {
    label: "基本設置",
    items: [
     "random","ReducedLuck","Chaos12","cluster","FractalIslands","noDiagonal","noOrthogonal","UniqueShape","noThree","Path","NoIsolated","Continent","Lightning","NoiseStructure","SpiderWeb","MaximumDistance","RangeDistance","IceCrack","Line"

    ]
  },
  limit: {
    label: "制限設置",
    items: [
      "pair","rowcolfixed","bridge","ThreeInRow","QuadrantEqual","RowConnectedWith3x3","ColorBalanced","NoTouch","Cluster4Isolated","TetrisMino","SigmaCluster","SigmaLine","RowConnected","CrossBridgeSimple","CrossFive"

    ]
  },
  Prohibited: {
    label: "禁止設置",
    items: [
      "ReducedLuck","noDiagonal","noOrthogonal","noThree","UniqueShape","NoIsolated"

    ]
  },
  lump: {
    label: "固まり設置",
    items: [
"Continent","Path","cluster","FractalIslands","NoIsolated","Cluster4Isolated","TetrisMino","SigmaCluster","SigmaLine","Line"

    ]
  },
  Equal: {
    label: "規則設置",
    items: [
"rowcolfixed","bridge","RowConnected","ThreeInRow","QuadrantEqual","ColorBalanced","pair","RowConnectedWith3x3","SigmaLine","CrossBridgeSimple"

    ]
  },
  unique: {
    label: "外見設置",
    items: [
  "Lightning","SpiderWeb","NoiseStructure","IceCrack"

    ]
  },
  Beginner: {
    label: "初心者向け",
    items: [
   "NoTouch","random","RowConnected","ReducedLuck","QuadrantEqual","ColorBalanced","Cluster4Isolated","pair","MaximumDistance","Line","CrossFive"

    ]
  },
  Intermediate: {
    label: "中級者向け",
    items: [
   "Chaos12","NoiseStructure","noDiagonal","noOrthogonal","UniqueShape","NoIsolated","Continent","rowcolfixed","ThreeInRow","TetrisMino","SigmaLine","RowConnectedWith3x3","IceCrack","CrossBridgeSimple"

    ]
  },
  Advanced: {
    label: "上級者向け",
    items: [
  "cluster","FractalIslands","Path","Lightning","SpiderWeb","bridge","SigmaCluster","RangeDistance"

    ]
  },
  householdOne:{
    label: "1世代",
    items:["random","cluster","noDiagonal","noOrthogonal","noThree","Path","NoIsolated","Continent","SpiderWeb","Lightning","pair","rowcolfixed","bridge","ColorBalanced","ThreeInRow","QuadrantEqual","TetrisMino"
,]
  },
  householdTwo:{
    label: "2世代",
    items:["ReducedLuck","Chaos12","FractalIslands","UniqueShape","NoiseStructure","RowConnectedWith3x3","Cluster4Isolated","SigmaCluster","SigmaLine","RowConnected"
,]
  },
    householdThre:{
    label: "3世代",
    items:["MaximumDistance","RangeDistance","IceCrack","Line","CrossBridgeSimple","CrossFive"
]
  },
  Recruitment:{
   label: "採用",
    items:["MaximumDistance",
    
    ]
  },
  Rejected:{
   label: "不採用",
    items:["MaximumDistance",
    
    ]
  }



}
const exploreGroups = {
  basic: {
    label: "基本探索",
    items: [
"normal8","big25","big49","Normal8torus","knight","queen","UntilMine5x5","Cross1","Cross2","Alternating","colorAxis","colorAxisDiagonal","Ring","Diamond2","Diamond3","Global","FourLeafSearch","Straightpenetration","Eagle","Ship","Buffalo","CrossStencil"

    ]
  },
  special: {
    label: "特殊探索",
    items: [
"untilMine","expandUntilMine","ExpandUntil2MinesTriangle","RippleChain","Ripple","SquareMineCount","DiamondMineCount","DensityConnected","RadiusByDisplay","ShogiPiece","ChessPiece","FairyChess","EvenOdd"

    ]
  },
  immutable: {
    label: "不変探索",
    items: [
"clusterDetect","StraightLine","RippleImmutable","UntilMine5x5Immutable","RandomBlindSpot","CrossBlindSpot","EvenOddImmutable"

    ]
  },
  square: {
    label: "正方形探索",
    items: [
"normal8","big25","big49","Normal8torus","RandomBlindSpot","RippleChain","SquareMineCount","Alternating","EvenOdd","EvenOddImmutable"

    ]
  },
  rectangle:{
    label: "長方形探索",
    items: [
"Cross1","Cross2","CrossBlindSpot","colorAxis","colorAxisDiagonal","StraightLine","Alternating","Eagle","Ship","EvenOdd","EvenOddImmutable","Straightpenetration"

    ]
  },
  chess: {
    label: "チェス探索",
    items: [
"knight","queen","UntilMine5x5","untilMine","UntilMine5x5Immutable","Straightpenetration","ChessPiece","FairyChess","Eagle","Ship","Buffalo","ShogiPiece"

    ]
  },
  eccentric: {
    label: "異形探索",
    items: [
"Ring","Diamond2","Diamond3","DiamondMineCount","expandUntilMine","ExpandUntil2MinesTriangle","Ripple","RippleImmutable","clusterDetect","FourLeafSearch","DensityConnected","RadiusByDisplay","CrossStencil"

    ]
  },
  Beginner: {
    label: "初心者向け",
    items: [
    "Cross1","Cross2","normal8","UntilMine5x5","untilMine"
    ]
  },
  Intermediate: {
    label: "中級者向け",
    items: [
    "big25","Normal8torus","Alternating","knight","queen","Ring","Diamond2","expandUntilMine",
    "Ripple","SquareMineCount","UntilMine5x5Immutable"
    ]
  },
  Advanced: {
    label: "上級者向け",
    items: [
      "big49","colorAxis","colorAxisDiagonal","Diamond3","ExpandUntil2MinesTriangle","RippleChain",
      "DiamondMineCount","StraightLine","clusterDetect","RippleImmutable","RandomBlindSpot","CrossBlindSpot","Global"
    ]
  },
  householdOne:{
    label: "1世代",
    items:["normal8","big25","knight","queen","Cross1","Cross2","colorAxis","colorAxisDiagonal","Ring","Diamond2","Global","untilMine","expandUntilMine","ExpandUntil2MinesTriangle","RippleChain","Ripple","SquareMineCount"

    ]
  },
  householdTwo:{
    label: "2世代",
    items:["big49","Normal8torus","UntilMine5x5","Diamond3","StraightLine","RippleImmutable","UntilMine5x5Immutable","RandomBlindSpot","CrossBlindSpot"

    ]
  },    householdThre:{
    label: "3世代",
    items:["FourLeafSearch","Straightpenetration","DensityConnected","RadiusByDisplay","ShogiPiece","ChessPiece","FairyChess","Eagle","Ship","Buffalo","CrossStencil","EvenOdd","EvenOddImmutable"

]
  },
  Recruitment:{
   label: "採用",
    items:["normal8"
,
    
    ]
  },
  Rejected:{
   label: "不採用",
    items:["normal8"
,
    
    ]
  }

};
const numberGroups = {
  basic: {
    label: "基本表示",
    items: [
      "total","qmark","HalfMineReveal","fuzzy","colorDiff","ColorWeight","ClusterQuantity","mod3","mod10","Percent","EvenOdd","Odd","prime","PrimeOnly","distanceSum","distanceProduct","NearestTwoProduct","Perimeter","ScanFourDirection","VerticalBiasDiff","HorizontalBiasDiff","Orderliness","NeighborAverage","Median","CompositeCell","CompositeCell5","CompositeCell2"

    ]
  },
  multi: {
    label: "数多表示",
    items: [
     "colorSplit","cluster","clusterMazMin","range3","decompose","TruthLie","CompositeComplex","ScanRatioinfluence","ScanVerticalRatio","VerticalSplit","HorizontalSplit","BiasDiff","ManhattanVector","ManhattanBiasDiff"

    ]
  },
  mathematics: {
    label: "数学表示",
    items: [
      "total","mod3","mod10","Percent","EvenOdd","Odd","prime","PrimeOnly","decompose","CompositeComplex","Orderliness"

    ]
  },
  distance: {
    label: "距離表示",
    items: [
      "distanceSum","distanceProduct","NearestTwoProduct","ManhattanVector","ManhattanBiasDiff",

    ]
  },
  statistics: {
    label: "統計表示",
    items: [
      "NeighborAverage","Median"
    ]
  },
  colors: {
    label: "色表示",
    items: [
      "colorSplit","colorDiff","ColorWeight"
    ]
  },
  lumps: {
    label: "固まり表示",
    items: [
      "cluster","clusterMazMin","ClusterQuantity","Perimeter"

    ]
  },
  unique: {
    label: "個性的な表示",
    items: [
      "qmark","HalfMineReveal","fuzzy","range3","TruthLie","CompositeCell","CompositeCell5","CompositeCell2",

    ]
  },
  position: {
    label: "位置表示",
    items: [
      "VerticalSplit","HorizontalSplit","ScanRatioinfluence","ScanVerticalRatio","VerticalBiasDiff","HorizontalBiasDiff","BiasDiff","ScanFourDirection",

    ]
  },
  difference: {
    label: "差分表示",
    items: [
      "colorDiff","VerticalBiasDiff","HorizontalBiasDiff","BiasDiff","ManhattanBiasDiff",

    ]
  },
  Beginner: {
    label: "初心者向け",
    items: [
      "total","colorSplit","cluster","VerticalSplit","HorizontalSplit","mod10",

    ]
  },
  Intermediate: {
    label: "中級者向け",
    items: [
  "fuzzy","ColorWeight","ClusterQuantity","clusterMazMin","Percent","EvenOdd","Odd","prime","PrimeOnly","distanceProduct","NearestTwoProduct","Perimeter","ScanFourDirection","CompositeComplex","decompose","TruthLie","ManhattanVector","CompositeCell2",

    ]
  },
  Advanced: {
    label: "上級者向け",
    items: [
      "qmark","HalfMineReveal","colorDiff","VerticalBiasDiff","HorizontalBiasDiff","BiasDiff","ManhattanBiasDiff","ScanRatioinfluence","ScanVerticalRatio","mod3","Percent","range3","Orderliness","CompositeCell5","CompositeCell","NeighborAverage","Median",

    ]
  },
  random:{
        label: "ランダム項目",
        items: [
          "CompositeCell2","CompositeCell5","CompositeCell","total","fuzzy","colorDiff","ColorWeight","ClusterQuantity","mod3","NearestTwoProduct","Perimeter","VerticalBiasDiff","HorizontalBiasDiff"
        ]
  },
    householdOne:{
        label: "1世代",
        items: ["total","qmark","fuzzy","colorDiff","ColorWeight","colorSplit","cluster","clusterMazMin","ClusterQuantity","mod3","mod10","range3","decompose","distanceSum","distanceProduct","NearestTwoProduct","TruthLie"

        ]
    },
    householdTwo:{
        label: "2世代",
        items:["HalfMineReveal","Percent","EvenOdd","Odd","prime","PrimeOnly","Perimeter","ScanFourDirection","VerticalBiasDiff","HorizontalBiasDiff","Orderliness","Median","CompositeComplex","ScanRatioinfluence","ScanVerticalRatio","VerticalSplit","HorizontalSplit"

        ]
    }

};
const placementJP = {
  //"基本設置"
  random:"ランダム",
  ReducedLuck:"運排除",
  Chaos12:"運のみ",
  cluster:"クラスター",
  FractalIslands:"フラクタル島",
  noDiagonal:"斜め禁止",
  noOrthogonal:"縦横禁止",
  UniqueShape:"複製禁止",
  noThree:"3連禁止",
  Path:"道",
  NoIsolated:"孤立禁止",
  Continent:"大陸",
  Lightning:"稲妻",
  NoiseStructure:"構造物",
  SpiderWeb:"蜘蛛の巣",
  MaximumDistance:"最大距離制限",
  RangeDistance:"距離制限",
  IceCrack:"氷裂",
  Line:"一本道",


//"制限設置
  pair:"ペア",
  rowcolfixed:"行・列固定",
  bridge:"ブリッジ",
  ThreeInRow:"3連のみ",
  QuadrantEqual:"4分割",
  RowConnectedWith3x3:"3x3接続",
  ColorBalanced:"色ごと",
  NoTouch:"ぼっち",
  Cluster4Isolated:"4近傍孤立",
  TetrisMino:"テトリスミノ",
  SigmaCluster:"シグマ固まり",
  SigmaLine:"シグマ直線",
  RowConnected:"行連結",
  CrossBridgeSimple:"十字ブリッジ",
  CrossFive:"十字",


}
const exploreJP = {
  normal8: "8方向(3×3)",
  big25: "8方向(5×5)",
  big49: "8方向(7×7)",
  Normal8torus: "8方向(3×3,トーラス)",
  
  knight: "ナイト",
  queen: "クイーン",
  UntilMine5x5: "クイーン(2)",
  Cross1: "十字架(1)",
  Cross2: "十字架(2)",
  Alternating: "十字架,8方向交互に",
  colorAxis: "縦横に交互に",
  colorAxisDiagonal: "縦横,斜めに交互に",
  Ring: "リング",
  Diamond2: "菱形(2)",
  Diamond3: "菱形(3)",
  Global: "全範囲",
  FourLeafSearch:"四つ葉",
  Straightpenetration:"ルーク",
  Eagle:"イーグル",
  Ship:"船",
  CrossStencil:"十字ステンシル",
  Buffalo:"バッファロー",
  

  // 特殊探索
  untilMine: "クイーン状に発見まで",
  expandUntilMine: "波紋状に発見まで",
  ExpandUntil2MinesTriangle: "三角状に発見まで(2)",
  RippleChain: "地雷から地雷に接続",
  Ripple: "地雷数による波紋",
  SquareMineCount: "地雷数による正方形(2)",
  DiamondMineCount: "地雷数による菱形(+2)",
DensityConnected:"トーラス地雷接続",
RadiusByDisplay:"ランダムで波紋状に拡張",
ShogiPiece:"将棋の駒",
ChessPiece:"チェス",
FairyChess:"フェアリーチェス",
EvenOdd:"ランダムで8方向,十字架",


  // 不変探索
  clusterDetect: "固まり検出α",
  StraightLine: "直線状に発見までα",
  RippleImmutable: "地雷数による波紋α",
  UntilMine5x5Immutable: "クイーン状に発見までα(2)",
  RandomBlindSpot:"8方向(3×3,盲点)",
  CrossBlindSpot:"十字架(2,盲点)",
  EvenOddImmutable:"ランダムで8方向,十字架α",

};
// 表示ルール分類
const numberJP = {
  total: "総数",
  qmark: "上位クエスチョン",
  HalfMineReveal:"下限クエスチョン",
  fuzzy: "ファジー",
  colorDiff: "色別の差",
  ColorWeight: "色別加重",
  ClusterQuantity: "固まり個数",
  mod3: "余り3",
  mod10: "余り10",
  Percent: "割合",
  EvenOdd: "偶数",
  Odd: "奇数",
  prime: "素数",
  PrimeOnly: "素数以外",
  distanceSum: "距離の合計",
  distanceProduct: "距離の積",
  NearestTwoProduct: "2点からの距離",
  Perimeter: "外周長",
  ScanFourDirection: "4方向の監視",
  VerticalBiasDiff: "上下の差",
  HorizontalBiasDiff: "左右の差",
  Orderliness: "秩序",
  NeighborAverage: "周りの平均値",
  Median:"周りの中央値",
  CompositeCell:"10種ランダム",
  CompositeCell5:"5種ランダム",
  CompositeCell2:"2種ランダム",
  // 数多
  colorSplit: "色別",
  cluster: "固まり",
  clusterMazMin: "固まり最大 最小",
  range3: "3区間まとめ表示",
  decompose: "分解",
  TruthLie: "真偽",
  CompositeComplex: "複合",
  ScanRatioinfluence: "左右の監視",
  ScanVerticalRatio: "上下の監視",
  VerticalSplit: "上下",
  HorizontalSplit: "左右",
  BiasDiff: "上下左右の差",
  ManhattanVector: "縦横の距離",
  ManhattanBiasDiff:"縦横の差"
};
const placementOrder = {
    standard: ["basic", "limit"],
  genre:     ["Prohibited", "lump","Equal","unique"], // ジャンル順
  difficulty:  ["Beginner", "Intermediate", "Advanced"],
  generation:["householdOne","householdTwo","householdThre"],
  beginner:  ["Beginner"],
  intermediate:  ["Intermediate"],
  advanced:  ["Advanced"],
  RandomItem: ["basic", "limit"],
   Nextwork:["Recruitment","Rejected"],

}
// 並び替えプリセット（optgroup の順番）
const exploreOrder = {
  standard: ["basic", "special", "immutable"],
  genre:    ["square", "rectangle", "chess","eccentric"], // ジャンル順
    generation:["householdOne","householdTwo","householdThre"],
  difficulty:["Beginner", "Intermediate", "Advanced"],// 難易度順（例）
    beginner:  ["Beginner"],
  intermediate:  ["Intermediate"],
  advanced:  ["Advanced"],
  RandomItem: ["basic", "special", "immutable"],
    Nextwork:["Recruitment","Rejected"],
};

const numberOrder = {
  standard: ["basic", "multi"],
  genre:    ["mathematics", "distance", "statistics","colors","lumps","position","difference","unique"],
    generation:["householdOne","householdTwo"],
  difficulty:  ["Beginner","Intermediate", "Advanced" ],// 必要なら変更
    beginner:  ["Beginner"],
  intermediate:  ["Intermediate"],
  advanced:  ["Advanced"],
  RandomItem: ["random"],
    Nextwork:["Recruitment","Rejected"],
};
function rebuildSelect(selectId, groups, order, dictJP) {
  const sel = document.getElementById(selectId);
  if (!sel) return;

  sel.innerHTML = "";

  order.forEach(groupKey => {
    const g = groups[groupKey];
    if (!g) return;

    const og = document.createElement("optgroup");
    og.label = g.label;

    g.items.forEach(value => {
      const opt = document.createElement("option");
      opt.value = value;
      opt.textContent = dictJP[value] || value;
      og.appendChild(opt);
    });

    sel.appendChild(og);
  });
}
document.getElementById("ruleSort").addEventListener("change", e => {
  const mode = e.target.value;

  rebuildSelect("placement", placementGroups, placementOrder[mode], placementJP);
  rebuildSelect("explore", exploreGroups, exploreOrder[mode], exploreJP);
  rebuildSelect("number", numberGroups, numberOrder[mode], numberJP);
});


// ====== 画面サイズをボードサイズに合わせる ======
const colorMap = {
  red:    [255, 0, 0],
  purple: [128, 0, 128],
  blue:   [0, 0, 255],
  yellow: [255, 255, 0],
  green:  [0, 128, 0],
  white:  [255, 255, 255],
  black:  [0, 0, 0]
};
const drawManager = {
  canvas: document.getElementById("drawLayer"),
  ctx: null,
  drawing: false,
  mode: "open",
  color: "red",
  width: 2,
    touchTimer: null,



  init() {
    this.ctx = this.canvas.getContext("2d");
    this.bindEvents();
  },

  bindEvents() {
    this.canvas.addEventListener("mousedown", this.onStart.bind(this));
    this.canvas.addEventListener("mousemove", this.onMove.bind(this));
    document.addEventListener("mouseup", this.onEnd.bind(this));

    this.canvas.addEventListener("touchstart", this.onTouchStart.bind(this));
    this.canvas.addEventListener("touchmove", this.onTouchMove.bind(this));
    this.canvas.addEventListener("touchend", this.onEnd.bind(this));
  },

  onStart(e) {
    if (!["pen", "eraser", "colorEraser"].includes(this.mode)) return;
    const { x, y } = this.getPos(e);
    this.drawing = true;
    this.ctx.beginPath();
    this.ctx.moveTo(x, y);
  },

  onMove(e) {
    if (!this.drawing) return;
    const { x, y } = this.getPos(e);
    if (this.mode === "colorEraser") {
      this.eraseColorAt(x, y);
      return;
    }
    this.ctx.lineWidth = this.width;
    this.ctx.lineCap = "round";
    this.ctx.globalCompositeOperation = this.mode === "eraser" ? "destination-out" : "source-over";
    this.ctx.strokeStyle = this.color;
    this.ctx.lineTo(x, y);
    this.ctx.stroke();
  },

onTouchStart(e) {
  /*
  if (e.touches.length >= 2) {
    // ★ キャンバスを一時的に無効化してスクロールを許可
    this.canvas.style.pointerEvents = "none";
    this.drawing = false;
    console.log("2本指以上",e.touches.length);
    //return;
    }*/
   
   
   
   // ★ モード判定をタッチ側でも行う
   if (!["pen", "eraser", "colorEraser"].includes(this.mode)) {
     // this.drawing = false;
    // return;
    }
    
    const touch = e.touches[0];
    const { x, y } = this.getPos(touch);
    this.canvas.style.pointerEvents = "auto";
    
    this.drawing = true;
    this.ctx.beginPath();
  this.ctx.moveTo(x, y);
 if (e.touches.length = 1) {
  console.log("1本指",e.touches.length);
  //e.preventDefault();
  }else{
this.drawing = false;
this.canvas.style.pointerEvents = "none";
  //e.preventDefault();
  }

},



onTouchMove(e) {

  
  // 2本指 → スクロール・ズーム
  if (e.touches.length >= 2) {
    this.drawing = false;
    //console.log("2本指",e.touches.length);
    //return;
    // preventDefault しない
  }
  // 描画中のみ描く
  if (!this.drawing){ console.log("描画中",e.touches.length);return;}
  
  const touch = e.touches[0];
  const { x, y } = this.getPos(touch);

  // ★ 色消しゴム（特定色だけ消す）
  if (this.mode === "colorEraser") {
    this.eraseColorAt(x, y);
      if (e.touches.length = 1) {e.preventDefault();}
    return;
  }

  // ★ 消しゴム（透明で消す）
  if (this.mode === "eraser") {
    this.ctx.lineWidth = this.width;
    this.ctx.lineCap = "round";
    this.ctx.globalCompositeOperation = "destination-out";
    this.ctx.lineTo(x, y);
    this.ctx.stroke();
    if (e.touches.length = 1) {e.preventDefault();}
    return;
  }

  // ★ ペン（通常描画）
  if (this.mode === "pen") {
    this.ctx.lineWidth = this.width;
    this.ctx.lineCap = "round";
    this.ctx.globalCompositeOperation = "source-over";
    this.ctx.strokeStyle = this.color;
    this.ctx.lineTo(x, y);
    this.ctx.stroke();
 if (e.touches.length = 1) {
  console.log("1本指",e.touches.length);
  e.preventDefault();
  }
    return;
  }
},

onEnd() {
  this.drawing = false;

  // ★ 指が離れたらキャンバスを元に戻す
  this.canvas.style.pointerEvents = (this.mode === "open") ? "none" : "auto";

  if (this.touchTimer) clearTimeout(this.touchTimer);
},

  getPos(e) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  },

  eraseColorAt(x, y) {
    const radius = this.width;
    const img = this.ctx.getImageData(x - radius, y - radius, radius * 2, radius * 2);
    const data = img.data;
    const [rT, gT, bT] = colorMap[this.color];

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      if (colorDistance(r, g, b, rT, gT, bT) < 40) data[i + 3] = 0;
    }

    this.ctx.putImageData(img, x - radius, y - radius);
  },
  clearAll() {
  this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
},

clearColor() {
  const [rT, gT, bT] = colorMap[this.color];
  const img = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
  const data = img.data;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i+1], b = data[i+2];
    if (colorDistance(r, g, b, rT, gT, bT) < 40) data[i+3] = 0;
  }

  this.ctx.putImageData(img, 0, 0);
}
};

function colorDistance(r1, g1, b1, r2, g2, b2) {
  return Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2);
}
document.querySelectorAll(".tool-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tool-btn").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    drawManager.mode = btn.dataset.tool;
    updateCanvasMode();
  });
});

document.querySelectorAll(".color-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".color-btn").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    drawManager.color = btn.dataset.color;
  });
});
document.getElementById("clearAll").addEventListener("click", () => drawManager.clearAll());
document.getElementById("clearColor").addEventListener("click", () => drawManager.clearColor());

function resizeCanvasToBoard() {
  const boardEl = document.getElementById("board");
  const canvas = drawManager.canvas;
  const ctx = drawManager.ctx;

  // ★ 1. 今の描画内容を保存
  const oldImage = ctx.getImageData(0, 0, canvas.width, canvas.height);

  // ★ 2. キャンバスのサイズを盤面に合わせて変更
  canvas.width  = boardEl.offsetWidth*1.4;
  canvas.height = boardEl.offsetHeight*1.4;

  // ★ 3. サイズ変更後は ctx がリセットされるので取り直す
  drawManager.ctx = canvas.getContext("2d");

  // ★ 4. 保存した画像を新しいサイズに描き戻す
  drawManager.ctx.putImageData(oldImage, 0, 0);
}
document.getElementById("widthSelect").addEventListener("change", e => {
  drawManager.width = +e.target.value;
});
function updateCanvasMode() {
  const canvas = document.getElementById("drawLayer");
  const pe = (drawManager.mode === "open") ? "none" : "auto";
  canvas.style.pointerEvents = pe;
}