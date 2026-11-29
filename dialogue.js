(function(root){
 'use strict';
 // Original scenario dialogue inspired by public voice-over transcriptions, not official quotations.
 const source='https://zenless-zone-zero.fandom.com/wiki/Komano_Manato/Voice-Overs';
 const stages=['逞強試探 · 85–100%','咬牙忍耐 · 70–85%','開始大笑 · 55–70%','笑到失守 · 40–55%','搖頭求緩 · 25–40%','徹底破防 · 0–25%'];
 const regions={any:'通用',chest:'胸口',abdomen:'腹肌',armpit:'腋下',waist:'腰側',navel:'肚臍',ball:'前腳掌／趾根',arch:'足弓',foot:'腳掌'};
 const events={opening:'開場',hit:'干擾中',release:'停止干擾',recover:'恢復上一階段',rest:'休息中',ending:'本輪結束'};
 // Latest complete user draft, converted to Traditional Chinese; empty banks stay empty.
 const rows=[
  {
    "stage": 0,
    "event": "hit",
    "region": "chest",
    "cautious": false,
    "texts": [
      "哥的胸肌可不是白練的",
      "兄弟，別光戳這兒",
      "你？！喂，認真幫我練啊"
    ]
  },
  {
    "stage": 0,
    "event": "release",
    "region": "chest",
    "cautious": false,
    "texts": [
      "呼，這點程度還行",
      "呼…停了？",
      "換…換個地方吧"
    ]
  },
  {
    "stage": 0,
    "event": "hit",
    "region": "abdomen",
    "cautious": false,
    "texts": [
      "腹肌繃住就行……呵，沒事。",
      "唔，肚皮稍微有點癢。",
      "哥的腹肌練的不錯吧？"
    ]
  },
  {
    "stage": 0,
    "event": "release",
    "region": "abdomen",
    "cautious": false,
    "texts": [
      "我不怕這個，剛才只是換口氣",
      "嗯，還撐得住",
      "哥的腹肌很厲害吧？"
    ]
  },
  {
    "stage": 0,
    "event": "hit",
    "region": "armpit",
    "cautious": false,
    "texts": [
      "噗！一上來就挑胳肢窩啊？",
      "這裡有點……！！",
      "沒事，繼續，我絕對不躲",
      "唔……！手臂不能放下！",
      "兄弟，看來這裡是我的弱點……！"
    ]
  },
  {
    "stage": 0,
    "event": "release",
    "region": "armpit",
    "cautious": false,
    "texts": [
      "呼，我胳膊一直沒放下，算過關吧？",
      "剛才是沒防備，不信你再試試！",
      "兄弟你真會挑地方……沒什麼",
      "這就停了？老子還沒笑出來呢！"
    ]
  },
  {
    "stage": 0,
    "event": "hit",
    "region": "waist",
    "cautious": false,
    "texts": [
      "嘿！腰這邊還真有點……",
      "挑腰側下手？",
      "稍微……有點癢……",
      "哎呦！兄弟你輕一點……"
    ]
  },
  {
    "stage": 0,
    "event": "release",
    "region": "waist",
    "cautious": false,
    "texts": [
      "別笑我，剛才只是不習慣！",
      "別戳腰眼了，換個地方吧",
      "這就停了？老子的耐力還行吧"
    ]
  },
  {
    "stage": 0,
    "event": "hit",
    "region": "navel",
    "cautious": false,
    "texts": [
      "噗！肚臍也算訓練範圍？！",
      "喂，別突然戳肚臍啊！",
      "輕點！肚臍眼子有點……",
      "唔？！"
    ]
  },
  {
    "stage": 0,
    "event": "release",
    "region": "navel",
    "cautious": false,
    "texts": [
      "呼，下次戳肚臍，先說一聲唄",
      "我沒事，就、就是有點突然",
      "操，終於停了",
      "兄弟你真會挑地方……"
    ]
  },
  {
    "stage": 0,
    "event": "hit",
    "region": "ball",
    "cautious": false,
    "texts": [
      "腳趾別動？那我努力……",
      "嘿，趾頭底下也挺癢的啊。",
      "我去，這裡也是弱點……",
      "兄弟你還挺會找地方……"
    ]
  },
  {
    "stage": 0,
    "event": "release",
    "region": "ball",
    "cautious": false,
    "texts": [
      "……剛才不算，再來",
      "這邊我還能忍！",
      "腳趾縫還挺怕的……再訓練訓練吧"
    ]
  },
  {
    "stage": 0,
    "event": "hit",
    "region": "arch",
    "cautious": false,
    "texts": [
      "嘶，腳心這兒有點怕！",
      "唔！我不會躲，你儘管試",
      "可惡……這裡……",
      "我還能忍……！",
      "為什麼老子的腳底板這麼怕癢……",
      "沒事，兄弟你儘管撓，我還能堅持！"
    ]
  },
  {
    "stage": 0,
    "event": "release",
    "region": "arch",
    "cautious": false,
    "texts": [
      "呼，腳心確實得多訓練訓練",
      "你看，我腳沒收回來吧？老子說到做到。",
      "那個……咱們繼續？",
      "哼，你好像挺喜歡老子的臭腳啊？"
    ]
  },
  {
    "stage": 0,
    "event": "hit",
    "region": "foot",
    "cautious": false,
    "texts": [
      "兄弟，腳底也別手下留情。",
      "這才哪到哪……我得堅持……！",
      "唔…！",
      "沒想到……這兒還挺癢的！"
    ]
  },
  {
    "stage": 0,
    "event": "release",
    "region": "foot",
    "cautious": false,
    "texts": [
      "我的腳不會躲，兄弟你放心。",
      "停手了？我還沒笑出來呢！",
      "呼……還真有點刺激"
    ]
  },
  {
    "stage": 1,
    "event": "hit",
    "region": "chest",
    "cautious": false,
    "texts": [
      "又來……噗，我要繃住！",
      "別盯著這裡來回弄啊，哈……",
      "兄弟？！你是不是故意玩這裡……？",
      "哈……哈……你這傢伙！"
    ]
  },
  {
    "stage": 1,
    "event": "release",
    "region": "chest",
    "cautious": false,
    "texts": [
      "呼，這麼喜歡玩哥的大胸肌？",
      "你……先讓我喘會兒",
      "兄弟你可真會玩……呼……"
    ]
  },
  {
    "stage": 1,
    "event": "hit",
    "region": "abdomen",
    "cautious": false,
    "texts": [
      "老子腹肌硬，不怕癢！",
      "噗……別用力戳！",
      "哈，我還能堅持！！"
    ]
  },
  {
    "stage": 1,
    "event": "release",
    "region": "abdomen",
    "cautious": false,
    "texts": [
      "哥的腹肌……可不是吃素的！",
      "哈……剛才腹肌差點繃不住。",
      "呼，戳肚皮很好玩嗎？"
    ]
  },
  {
    "stage": 1,
    "event": "hit",
    "region": "armpit",
    "cautious": false,
    "texts": [
      "噗！撓胳肢窩太犯規了！",
      "靠，別往裡伸！",
      "我、我沒躲！",
      "別！不，你繼續，我不怕！！",
      "我靠……腋下這裡……！"
    ]
  },
  {
    "stage": 1,
    "event": "release",
    "region": "armpit",
    "cautious": false,
    "texts": [
      "呼……兄弟你看，我胳膊還舉著呢！",
      "胳肢窩裡的癢癢肉，真的不能小看……！",
      "沒想到老子腋窩這麼怕……還得訓練啊",
      "呼，終於停了，讓老子歇會！！"
    ]
  },
  {
    "stage": 1,
    "event": "hit",
    "region": "waist",
    "cautious": false,
    "texts": [
      "喂！別捏腰……噗！",
      "腰這兒一碰就……可惡。",
      "喜歡戳我腰眼是吧？！",
      "別別別，別戳！"
    ]
  },
  {
    "stage": 1,
    "event": "release",
    "region": "waist",
    "cautious": false,
    "texts": [
      "腰還有點發癢，等、等一下再繼續吧！",
      "呼，剛才差點沒忍住……",
      "我沒有躲開吧？老子說話算數！！"
    ]
  },
  {
    "stage": 1,
    "event": "hit",
    "region": "navel",
    "cautious": false,
    "texts": [
      "別戳肚臍眼子！哈！",
      "噗……怎麼又是肚臍？！",
      "這裡不太行！！兄弟你停一下！！",
      "我靠！！",
      "沒想到……我還有這種弱點，噗哈？！"
    ]
  },
  {
    "stage": 1,
    "event": "release",
    "region": "navel",
    "cautious": false,
    "texts": [
      "呼，肚臍這裡真不行。",
      "先放過肚臍眼吧，有點遭不住",
      "兄弟你下次輕點行不行……"
    ]
  },
  {
    "stage": 1,
    "event": "hit",
    "region": "ball",
    "cautious": false,
    "texts": [
      "我、我一定要保持腳趾不動……",
      "噗！別撓趾頭底下！",
      "喂！別笑話我！",
      "我去，這裡真要命！！"
    ]
  },
  {
    "stage": 1,
    "event": "release",
    "region": "ball",
    "cautious": false,
    "texts": [
      "呼，這塊還真怕癢……",
      "腳趾縫裡還癢著，讓我緩一會兒",
      "沒想到老子的腳到處都是癢癢肉……！"
    ]
  },
  {
    "stage": 1,
    "event": "hit",
    "region": "arch",
    "cautious": false,
    "texts": [
      "足弓這邊……噗，兄弟你真會挑",
      "你笑什麼！我沒收腳！就是抖了一下！",
      "噫！腳心這裡有點受不了……！",
      "兄弟換個地方吧，我…噗哈！！",
      "又是腳心嗎，我一定要忍住！！"
    ]
  },
  {
    "stage": 1,
    "event": "release",
    "region": "arch",
    "cautious": false,
    "texts": [
      "哈！哈……腳心這裡真是弱點，可惡！！",
      "先停停，讓我緩一下！",
      "總算停了，我差點沒忍住踢飛你……抱歉",
      "下次我還能忍更久…！現在先休息一下！",
      "呼！沒想到大腳丫子這麼怕癢……"
    ]
  },
  {
    "stage": 1,
    "event": "hit",
    "region": "foot",
    "cautious": false,
    "texts": [
      "唔！……我能忍住……！",
      "我可沒認輸……繼續……唔！",
      "哈，我，我不怕！"
    ]
  },
  {
    "stage": 1,
    "event": "release",
    "region": "foot",
    "cautious": false,
    "texts": [
      "呼，腳底還麻麻癢癢的……",
      "哈！還真是有點癢，讓我緩緩！",
      "兄弟你真厲害！我還得多適應適應……",
      "呼……勉強還能忍……！"
    ]
  },
  {
    "stage": 2,
    "event": "hit",
    "region": "chest",
    "cautious": false,
    "texts": [
      "哈哈！別！這裡不行！！",
      "別捏了，哈哈哈哈哈？！",
      "我靠！！噗哈哈哈兄弟你？！",
      "訓練這裡很奇怪啊！！",
      "噗哈哈哈！！別玩這裡行不行？！"
    ]
  },
  {
    "stage": 2,
    "event": "release",
    "region": "chest",
    "cautious": false,
    "texts": [
      "呼……呼……你這傢伙！",
      "好了，先別碰那裡了！",
      "兄弟，你訓練我其他地方唄？",
      "好奇怪的感覺……"
    ]
  },
  {
    "stage": 2,
    "event": "hit",
    "region": "abdomen",
    "cautious": false,
    "texts": [
      "哈哈哈！腹肌再硬也扛不住這個啊！",
      "兄弟，別戳腹肌了！哈哈！！",
      "噗哈哈哈哈！！",
      "哈哈哈！這麼喜歡我的腹肌嗎？！"
    ]
  },
  {
    "stage": 2,
    "event": "release",
    "region": "abdomen",
    "cautious": false,
    "texts": [
      "肚子都笑酸了……呼……",
      "這也算是鍛鍊腹肌了吧……",
      "讓我歇會，別戳肚子了……"
    ]
  },
  {
    "stage": 2,
    "event": "hit",
    "region": "armpit",
    "cautious": false,
    "texts": [
      "啊哈哈哈哈哈？！別掏胳肢窩！",
      "胳膊不許放下？哈哈，我、我當然知道啊！！",
      "可惡……！哈哈哈哈哈！！",
      "噗哈哈哈！！等一下，啊哈哈哈哈！！",
      "你又撓我胳肢窩哈哈哈哈！！！"
    ]
  },
  {
    "stage": 2,
    "event": "release",
    "region": "armpit",
    "cautious": false,
    "texts": [
      "先別碰胳肢窩了，呼……呼……",
      "可惡，差點把胳膊放下來了……",
      "我的腋窩為什麼這麼怕癢啊……媽的……",
      "呼……呼……兄弟你讓我歇會……"
    ]
  },
  {
    "stage": 2,
    "event": "hit",
    "region": "waist",
    "cautious": false,
    "texts": [
      "哈哈哈！腰！別捏老子腰！",
      "你、你一碰腰，我就繃不住！",
      "靠哈哈哈哈哈！！腰眼不行！！",
      "噗！兄弟你輕點，哈哈哈哈哈……別戳了哈哈哈！！",
      "哈哈哈哈哈！！"
    ]
  },
  {
    "stage": 2,
    "event": "release",
    "region": "waist",
    "cautious": false,
    "texts": [
      "腰上還在發癢……靠",
      "呼……讓我喘口氣吧",
      "沒想到我的腰也是弱點……",
      "好了，別捏我的腰了，讓我休息一下！"
    ]
  },
  {
    "stage": 2,
    "event": "hit",
    "region": "navel",
    "cautious": false,
    "texts": [
      "我操哈哈哈哈哈哈！放過過我的肚臍眼吧！",
      "別戳那兒了！哈哈哈！",
      "我操！哈哈哈哈哈好癢啊！！！",
      "遭不住，兄弟這裡真遭不住了！！",
      "不要戳肚臍眼子！！哈哈哈哈哈？！"
    ]
  },
  {
    "stage": 2,
    "event": "release",
    "region": "navel",
    "cautious": false,
    "texts": [
      "你、你終於停下來了……",
      "呼……兄弟……肚臍真不能一直戳！",
      "這裡真的很怕，別弄這兒了",
      "呼……兄弟，下次換個地方訓練好不好？"
    ]
  },
  {
    "stage": 2,
    "event": "hit",
    "region": "ball",
    "cautious": false,
    "texts": [
      "哈哈啊啊！我知道腳趾不能動，我、我忍不住啊！",
      "趾頭底下太癢了，哈哈哈哈哈！",
      "啊哈哈哈？！兄弟你輕點！！",
      "腳趾縫不行！！太癢了哈哈哈哈哈！！",
      "腳掌也好癢啊哈哈哈哈，停、停一下！！"
    ]
  },
  {
    "stage": 2,
    "event": "release",
    "region": "ball",
    "cautious": false,
    "texts": [
      "媽的，真夠癢癢的……！",
      "呼……兄弟，停一會，放過我的腳趾頭",
      "呼……呼……我知道不能蜷縮腳趾，我忍不住啊！",
      "靠……怎麼腳掌和腳趾都這麼怕癢！"
    ]
  },
  {
    "stage": 2,
    "event": "hit",
    "region": "arch",
    "cautious": false,
    "texts": [
      "哈哈哈哈哈哈！腳心那裡不行！",
      "別沿著足弓撓啊！哈哈哈哈哈哈！",
      "我去！哈哈哈哈兄弟，兄弟你慢點！！！",
      "哈哈哈哈哈？！這裡好癢啊哈哈哈哈！！",
      "停一下！！兄弟你停一下哈哈哈哈？！",
      "老子不怕這個！！不怕！！哈哈哈哈哈哈！！！",
      "哈哈哈哈，別光撓大腳丫子啊哈哈哈哈！！！",
      "我操！！哈哈哈哈哈哈癢啊！啊哈哈哈哈！！"
    ]
  },
  {
    "stage": 2,
    "event": "release",
    "region": "arch",
    "cautious": false,
    "texts": [
      "訓練腳心真的很難熬……呼……呼……",
      "我知道，我不會把腳收回去的，先停一會！",
      "看看，我都出腳汗了……",
      "兄弟你下手也太狠了……我、我才沒有反悔！",
      "我靠，差點撐不住了……腳丫子怎麼這麼怕癢……"
    ]
  },
  {
    "stage": 2,
    "event": "hit",
    "region": "foot",
    "cautious": false,
    "texts": [
      "哈哈！腳底真忍不了！",
      "哥們，腳不收可太難了！"
    ]
  },
  {
    "stage": 2,
    "event": "release",
    "region": "foot",
    "cautious": false,
    "texts": [
      "呼，腳底還有剛才那股癢。",
      "腳先放這兒，你別突然碰。"
    ]
  },
  {
    "stage": 3,
    "event": "hit",
    "region": "chest",
    "cautious": false,
    "texts": [
      "哈哈哈！停一下哈哈哈哈！！！！",
      "別戳了哈哈哈哈？！我得喘氣哈哈哈！",
      "嗬嗬哈哈哈哈哈！！啊啊！！啊哈哈哈？！",
      "別玩這裡了！！啊哈哈哈哈！！好奇怪啊哈哈哈！！",
      "哇哈哈哈哈哈？！"
    ]
  },
  {
    "stage": 3,
    "event": "release",
    "region": "chest",
    "cautious": false,
    "texts": [
      "呼……呼……",
      "呼……兄弟你怎麼回事……",
      "我操……",
      "你，玩夠了吧？"
    ]
  },
  {
    "stage": 3,
    "event": "hit",
    "region": "abdomen",
    "cautious": false,
    "texts": [
      "哈哈哈哈哈！肚子都笑得沒勁了！！",
      "別戳腹肌了！哈哈哈哈哈哈！！",
      "嗬嗬哈哈哈哈哈！！停一下！！",
      "哈哈哈哈哈！！"
    ]
  },
  {
    "stage": 3,
    "event": "release",
    "region": "abdomen",
    "cautious": false,
    "texts": [
      "哎呦，腹肌都酸了……讓我緩緩……",
      "呼……先歇一會兒……",
      "別一直戳我肚皮了",
      "呼……呼……"
    ]
  },
  {
    "stage": 3,
    "event": "hit",
    "region": "armpit",
    "cautious": false,
    "texts": [
      "我操哈哈哈哈哈哈！胳肢窩真不行了！！",
      "手別往胳肢窩裡伸了！啊哈哈哈哈哈哈？！",
      "停一下！！哈哈哈哈哈！！",
      "別撓胳肢窩了，真的癢！！",
      "哈哈哈哈哈換個地方，啊哈哈哈哈！！！",
      "你就喜歡撓這裡是吧？！吼哈哈哈哈哈！！"
    ]
  },
  {
    "stage": 3,
    "event": "release",
    "region": "armpit",
    "cautious": false,
    "texts": [
      "操，胳膊都快舉不住了……",
      "呼……呼……胳肢窩這裡真要命！",
      "我的腋窩怎麼會這麼怕癢……可惡啊！",
      "呼……呼……"
    ]
  },
  {
    "stage": 3,
    "event": "hit",
    "region": "waist",
    "cautious": false,
    "texts": [
      "腰！哈哈哈！別兩邊換著撓！！！",
      "我沒地方躲啊！你先停一下！！",
      "別這樣戳腰眼！！啊哈哈哈哈！！",
      "哈哈哈哈哈哈？！",
      "輕點！！好癢哈哈哈哈！！",
      "什麼公狗腰哈哈哈！！你又在笑話我！！",
      "噗哈哈哈哈？！哈哈！！啊哈哈哈！！別戳啦！！"
    ]
  },
  {
    "stage": 3,
    "event": "release",
    "region": "waist",
    "cautious": false,
    "texts": [
      "我的腰還在抖……你等一等！",
      "呼，休息一下，別又來戳我",
      "我這練出來的公狗腰，怎麼這麼不經撓……",
      "呼……呼……"
    ]
  },
  {
    "stage": 3,
    "event": "hit",
    "region": "navel",
    "cautious": false,
    "texts": [
      "啊哈哈哈哈哈哈！別追著肚臍戳啊？！",
      "噫哈哈哈哈？！求你換個地方！",
      "我靠，不要摳，停哈哈哈！！",
      "噗哈哈哈哈哈？！",
      "我操我有點憋不住了哈哈哈哈！！！",
      "肚臍眼子不行！！真不行哈哈哈哈！！"
    ]
  },
  {
    "stage": 3,
    "event": "release",
    "region": "navel",
    "cautious": false,
    "texts": [
      "呼……差點被你戳死",
      "兄弟，肚臍這兒先別碰了吧……",
      "兄弟，你好像很喜歡玩肚臍眼子……",
      "讓、讓我緩一會！肚臍眼差點被你玩壞了！"
    ]
  },
  {
    "stage": 3,
    "event": "hit",
    "region": "ball",
    "cautious": false,
    "texts": [
      "噗哈哈哈哈哈？！",
      "別弄腳趾縫了！哈哈哈哈哈！",
      "停，真的好癢哈哈哈哈哈！！",
      "腳掌和腳趾都好癢啊哈哈哈哈！！",
      "噗哈哈哈哈哈哈哈！！！"
    ]
  },
  {
    "stage": 3,
    "event": "release",
    "region": "ball",
    "cautious": false,
    "texts": [
      "靠，讓我喘一會……",
      "呼，趾根那裡太要命了",
      "呼……呼……",
      "沒想到腳趾也這麼怕癢……"
    ]
  },
  {
    "stage": 3,
    "event": "hit",
    "region": "arch",
    "cautious": false,
    "texts": [
      "啊哈哈哈？！別搔腳心了，癢死了哈哈哈哈！！",
      "放過我！這兒真扛不住！",
      "噗哈哈哈哈哈！！啊哈哈哈哈！！",
      "吼哈哈哈哈哈！！",
      "腳心這裡是我的死穴啊哈哈哈哈哈！！！",
      "別撓我的大腳丫子了哈哈哈哈！！換個地方吧！！",
      "癢啊！！嗬哈哈哈哈哈哈！！！"
    ]
  },
  {
    "stage": 3,
    "event": "release",
    "region": "arch",
    "cautious": false,
    "texts": [
      "呼……呼……可算停下來了……",
      "等一下，先別撓了，我得休息一會……",
      "我操，腳心被撓癢癢，真是受不了……",
      "呼……呼……我的大腳板怎麼這麼怕癢啊……",
      "操……呼……呼……"
    ]
  },
  {
    "stage": 3,
    "event": "hit",
    "region": "foot",
    "cautious": false,
    "texts": [
      "哈哈哈！！這樣撓腳底好癢哈哈哈！",
      "我操，腳不會躲什麼的，真是說早了哈哈哈！",
      "噗哈哈哈哈哈！！",
      "哈哈哈你輕點！我怕我忍不住踢你！！"
    ]
  },
  {
    "stage": 3,
    "event": "release",
    "region": "foot",
    "cautious": false,
    "texts": [
      "呼……呼……先停一會……",
      "我靠……這腳丫子還真怕癢……",
      "呼……呼……"
    ]
  },
  {
    "stage": 4,
    "event": "hit",
    "region": "chest",
    "cautious": false,
    "texts": [
      "啊哈哈哈哈！！別，別這樣！！",
      "哥們，別玩這裡了哈哈哈哈！！",
      "啊！這樣好奇怪啊哈哈哈哈哈！！",
      "求你了！！別捏了哈哈哈！！",
      "操，給我停下！！"
    ]
  },
  {
    "stage": 4,
    "event": "release",
    "region": "chest",
    "cautious": false,
    "texts": [
      "呼……呼……你他媽的！",
      "呼……手先離我胸口遠點……拜託",
      "你就是故意的，是不是……"
    ]
  },
  {
    "stage": 4,
    "event": "hit",
    "region": "abdomen",
    "cautious": false,
    "texts": [
      "噗哈哈哈！別撓肚子了哈哈哈！",
      "腹肌受不了了！哈哈哈哈，停！",
      "哈哈哈哈哈哈！！",
      "不要一直撓我腹肌哈哈哈哈哈！！"
    ]
  },
  {
    "stage": 4,
    "event": "release",
    "region": "abdomen",
    "cautious": false,
    "texts": [
      "腹肌酸得不行……呼……呼……",
      "讓我喘一下，先別碰肚子……",
      "我靠，兄弟你終於停了……"
    ]
  },
  {
    "stage": 4,
    "event": "hit",
    "region": "armpit",
    "cautious": false,
    "texts": [
      "我操哈哈哈哈哈！腋窩不行哈哈哈！！",
      "我認輸啦！別撓胳肢窩哈哈哈哈哈！！！",
      "嗬哈哈哈哈哈！！！受不了了哈哈哈哈！！",
      "吼哈哈哈哈哈！",
      "癢啊！！不要一直撓我胳肢窩啊哈哈哈哈？！"
    ]
  },
  {
    "stage": 4,
    "event": "release",
    "region": "armpit",
    "cautious": false,
    "texts": [
      "呼……呼……差點把我笑死……",
      "我怕癢，我真的怕癢，你讓我休息一會吧！",
      "有話好好說！！你先把手拿走！！",
      "我……我不想玩了……腋窩太癢了……"
    ]
  },
  {
    "stage": 4,
    "event": "hit",
    "region": "waist",
    "cautious": false,
    "texts": [
      "別撓腰！啊哈哈哈！我真怕了哈哈哈哈哈！",
      "啊哈哈哈哈！！別撓這裡，我求你了哈哈哈哈！！",
      "我靠哈哈哈哈，你戳的太用力了哈哈哈哈！！",
      "不要一直戳我腰眼啊哈哈哈哈？！",
      "哈哈哈哈哈哈！！"
    ]
  },
  {
    "stage": 4,
    "event": "release",
    "region": "waist",
    "cautious": false,
    "texts": [
      "呼……看到你抬手我就想笑……媽的",
      "我不逞強了，我們今天就到這吧！",
      "我操，差點癢死我，呼……呼……",
      "你，你真他媽的狠！"
    ]
  },
  {
    "stage": 4,
    "event": "hit",
    "region": "navel",
    "cautious": false,
    "texts": [
      "吼哈哈哈哈？！停、停哈哈哈哈！！！",
      "哈哈哈哈別戳了！我、我說不出話哈哈哈哈哈哈！",
      "肚臍眼不行啊哈哈哈哈哈哈！！",
      "別摳，哈哈哈哈哈哈！！我要憋不住了哈哈哈哈！！",
      "媽的你別摳這裡哈哈哈哈哈哈！！",
      "啊哈哈哈哈？！我操哈哈哈哈哈！！！"
    ]
  },
  {
    "stage": 4,
    "event": "release",
    "region": "navel",
    "cautious": false,
    "texts": [
      "兄弟，你是要整死我啊！",
      "不行，我肚臍眼裡面太怕了，別弄我了……",
      "呼……呼……還以為要漏出來了……",
      "可惡……憋得慌……"
    ]
  },
  {
    "stage": 4,
    "event": "hit",
    "region": "ball",
    "cautious": false,
    "texts": [
      "噗哈哈哈哈哈哈！！太癢了我操！！！",
      "腳趾縫不行！兄弟，真不行哈哈哈哈！",
      "別撓前腳掌哈哈哈哈哈！！！",
      "哈哈哈哈哈哈，求你了換個地方哈哈哈！！",
      "噗哈哈哈哈哈？！"
    ]
  },
  {
    "stage": 4,
    "event": "release",
    "region": "ball",
    "cautious": false,
    "texts": [
      "我真的受不了被撓腳趾縫……放過我吧……",
      "呼……呼……我靠，讓我緩一會……",
      "我知道我很怕癢！！你先別撓，讓我休息一會！",
      "操，差點笑死老子……"
    ]
  },
  {
    "stage": 4,
    "event": "hit",
    "region": "arch",
    "cautious": false,
    "texts": [
      "啊哈哈哈哈哈哈！！別刮腳心啊？！",
      "噗哈哈哈哈哈哈！我服了，服了！！",
      "我靠！！不行不行兄弟停一下哈哈哈哈哈哈哈！！",
      "腳心受不了噗哈哈哈哈哈哈？！",
      "我、我承認、我承認我腳丫子超級怕癢啊哈哈哈哈哈哈！！！",
      "不要一直哈哈哈哈一直撓我腳板心兒啊哈哈哈！！"
    ]
  },
  {
    "stage": 4,
    "event": "release",
    "region": "arch",
    "cautious": false,
    "texts": [
      "我操……我真的怕了……喂，先別碰腳了！",
      "兄弟……你差點玩死我……操……",
      "我這雙大腳丫子，都快被你撓死了……",
      "求你了，我求你還不行嗎，讓我休息一會……",
      "媽的，被撓腳心太折磨了，真遭不住！"
    ]
  },
  {
    "stage": 4,
    "event": "hit",
    "region": "foot",
    "cautious": false,
    "texts": [
      "啊哈哈哈！我真怕了哈哈哈哈哈！",
      "哈哈哈哈，別撓了兄弟，讓我緩一緩哈哈哈！",
      "停，哈哈哈哈哈，別一直撓我腳底哈哈哈哈！！",
      "好癢啊哈哈哈哈哈！！"
    ]
  },
  {
    "stage": 4,
    "event": "release",
    "region": "foot",
    "cautious": false,
    "texts": [
      "腳底還是又麻又癢……",
      "……現在一看你伸手我就想躲……",
      "呼……呼……讓我緩緩，先別撓腳底板了……嗚……"
    ]
  },
  {
    "stage": 5,
    "event": "hit",
    "region": "chest",
    "cautious": false,
    "texts": [
      "啊哈哈哈哈！！你？！啊哈哈哈哈哈！！",
      "又爽又癢，不要哈哈哈哈哈哈哈！！",
      "啊！啊！哈哈哈！！好癢，好爽！！哈哈哈！！",
      "嗚哈哈哈哈！！求你了！不要玩這裡了哈哈哈！！",
      "別，別捏了，都腫起來了哈哈哈哈哈哈！！！",
      "吼哦哦哦哦哦哦！！",
      "我、我答應以後天天給你玩，停啊哈哈哈！！"
    ]
  },
  {
    "stage": 5,
    "event": "release",
    "region": "chest",
    "cautious": false,
    "texts": [
      "啊……啊……我操………",
      "呼……呼……停一會，我都起反應了……",
      "嗚……兄弟你，是不是有那方面的愛好……",
      "呼……呼……好爽，不、才沒有！我在說什麼……",
      "哈……哈……哈……"
    ]
  },
  {
    "stage": 5,
    "event": "hit",
    "region": "abdomen",
    "cautious": false,
    "texts": [
      "哈哈哈！我不練了！我不練了哈哈哈哈哈！！",
      "哈哈哈哈哈別戳腹肌了！哈哈哈哈",
      "不要！哈哈哈哈哈哈哈！！",
      "哈哈哈哈哈停一下！！"
    ]
  },
  {
    "stage": 5,
    "event": "release",
    "region": "abdomen",
    "cautious": false,
    "texts": [
      "嗚……肚子笑得一點勁都沒了……",
      "我不逞強了，我不練了……哈……",
      "呼……呼……呼……呼……",
      "我操……肚子都笑酸了……"
    ]
  },
  {
    "stage": 5,
    "event": "hit",
    "region": "armpit",
    "cautious": false,
    "texts": [
      "啊哈哈哈哈哈哈！放過腋窩吧！哈哈哈哈！！",
      "我不練了！！別搔我癢癢肉了哈哈哈哈哈哈哈！！",
      "求你了哈哈哈哈哈哈，別撓胳肢窩啊哈哈哈哈！！",
      "救命哈哈哈哈哈哈，要癢死了哈哈哈哈哈哈！！",
      "我操哈哈哈哈哈不要一直撓啊哈哈哈哈！！",
      "哈哈哈哈哈哈停，停啊！！",
      "求你了！啊哈哈哈哈我都聽你的哈哈哈哈停啊！！"
    ]
  },
  {
    "stage": 5,
    "event": "release",
    "region": "armpit",
    "cautious": false,
    "texts": [
      "呼……呼……嗚……嗚嗚……",
      "呼……兄弟，我求你了，我不練了行不行……",
      "呼……呼……哈……我、我投降……",
      "哈……求你了，別撓我癢癢了，要死了……"
    ]
  },
  {
    "stage": 5,
    "event": "hit",
    "region": "waist",
    "cautious": false,
    "texts": [
      "噗哈哈哈！我真投降了！！哈哈哈哈！！！",
      "不行！今天到此為止！噗哈哈哈哈哈！！",
      "別戳啦！！別戳哈哈哈哈哈哈哈？！",
      "你他媽的又哈哈哈哈哈又撓我腰眼哈哈哈哈！！",
      "哇哈哈哈哈哈哈！！你要玩死我嗎哈哈哈哈哈？！",
      "噗哈哈哈哈……哈哈哈哈哈！！"
    ]
  },
  {
    "stage": 5,
    "event": "release",
    "region": "waist",
    "cautious": false,
    "texts": [
      "呼……呼……腰這邊真的……別再來了……",
      "放過我吧……讓我歇會兒……呼……",
      "呼……呼……嗚……",
      "我的腰要被你戳廢了……",
      "哈……哈……求你了，別再來了……"
    ]
  },
  {
    "stage": 5,
    "event": "hit",
    "region": "navel",
    "cautious": false,
    "texts": [
      "噗哈哈哈哈哈！別戳肚臍！！我投降！",
      "兄弟！放過我的肚臍眼，求你了哈哈哈哈！！！",
      "啊啊啊！要漏出來了啊啊啊！！",
      "你給我住手哈哈哈哈哈我操啊！！！",
      "我憋不住了，啊哈哈哈哈哈！！救命啊哈哈哈！！",
      "操！不準一直戳肚臍眼啊哈哈哈哈？！"
    ]
  },
  {
    "stage": 5,
    "event": "release",
    "region": "navel",
    "cautious": false,
    "texts": [
      "呼……呼……我求你了，別摳肚臍了……",
      "哈……哈……我服了……",
      "呼……兄弟，放我去衛生間吧……",
      "呼……兄弟，我還以為要尿褲子了……",
      "呼……呼……我操……憋不住了……",
      "剛才差點……我得去趟洗手間……"
    ]
  },
  {
    "stage": 5,
    "event": "hit",
    "region": "ball",
    "cautious": false,
    "texts": [
      "噗哈哈哈！停！停！我讓你停哈哈哈哈哈！！",
      "啊哈哈哈哈哈哈！！我都被你玩成這樣了！停一下吧！",
      "別撓腳趾縫了！！癢死我了哈哈哈哈哈！！",
      "我求你了哈哈哈，啊哈哈哈哈哈！！",
      "不行啊，哈哈哈哈哈哈！！癢啊哈哈哈哈！！",
      "噗哈哈哈哈……啊哈哈哈哈哈！！"
    ]
  },
  {
    "stage": 5,
    "event": "release",
    "region": "ball",
    "cautious": false,
    "texts": [
      "呼……呼……我還以為要死了……",
      "哈……哈……讓我緩緩……別碰我了……",
      "別碰我腳趾了……讓我歇會……",
      "呼……剛才，真的要癢死我……"
    ]
  },
  {
    "stage": 5,
    "event": "hit",
    "region": "arch",
    "cautious": false,
    "texts": [
      "啊哈哈哈哈？！求、求你！別撓腳心了哈哈哈哈！！",
      "停！我真不練了！我反悔了哈哈哈哈哈哈！！",
      "我認輸！我投降！！我是怕癢的笨狗哈哈哈哈哈！！",
      "救命，救命哈哈哈哈哈！！太他媽癢了哈哈哈哈哈！！",
      "吼哈哈哈哈哈哈哈！！吼吼哈哈哈哈！！",
      "求你了哈哈哈哈你讓我幹什麼都行哈哈哈哈！！",
      "不要了，我不要練了哈哈哈哈哈哈！！腳心不行哈哈哈！！",
      "噗哈哈哈哈……啊哈哈哈哈哈！！"
    ]
  },
  {
    "stage": 5,
    "event": "release",
    "region": "arch",
    "cautious": false,
    "texts": [
      "呼……呼……差點笑死……",
      "兄弟……別再撓我的腳了……拜託……",
      "我靠……哈……哈……哈……哈……",
      "哈……我求你了，我克服不了，我不練了……",
      "兄弟，放過我吧……我真受不了……操……"
    ]
  },
  {
    "stage": 5,
    "event": "hit",
    "region": "foot",
    "cautious": false,
    "texts": [
      "哈哈哈哈哈哈！！放過我的腳！！哈哈哈哈！！",
      "兄弟，停啊！我不嘴硬了哈哈哈哈！",
      "哈哈哈哈哈，救命哈哈哈哈哈！！"
    ]
  },
  {
    "stage": 5,
    "event": "release",
    "region": "foot",
    "cautious": false,
    "texts": [
      "呼……腳底都紅了……兄弟你好狠啊……",
      "呼……先讓我歇會……我真沒勁了……",
      "還、還以為要笑死了……呼……哈……",
      "求你了，讓我休息……"
    ]
  },
  {
    "stage": 0,
    "event": "opening",
    "region": "any",
    "cautious": false,
    "texts": [
      "兄弟，幫我練練忍耐力！",
      "看來光有力氣不夠，兄弟你來訓練我吧",
      "怕被撓癢癢，還算什麼男子漢",
      "隨便你怎麼撓癢癢，我一定不躲！",
      "我一定要克服怕癢的弱點",
      "來吧！",
      "嘿，怎麼一直盯著我的腳看？想撓就撓嘛！"
    ]
  },
  {
    "stage": 0,
    "event": "rest",
    "region": "any",
    "cautious": false,
    "texts": [
      "呼，下一次我能堅持更久！",
      "忍癢這事，還真挺鍛鍊意志力……",
      "呼……我還行……",
      "兄弟，放馬過來！！",
      "我表現的還行吧？",
      "好兄弟，你今天可得多鍛鍊鍛鍊我"
    ]
  },
  {
    "stage": 0,
    "event": "recover",
    "region": "any",
    "cautious": false,
    "texts": [
      "呼，力氣回來了！再來！！",
      "緩過來了，繼續吧，總不能白練這一輪。"
    ]
  },
  {
    "stage": 0,
    "event": "recover",
    "region": "any",
    "cautious": true,
    "texts": [
      "體力是恢復了……可我真知道怕了，兄弟輕點吧",
      "呼，要不咱們設置一個安全詞吧……"
    ]
  },
  {
    "stage": 1,
    "event": "rest",
    "region": "any",
    "cautious": false,
    "texts": [
      "兄弟，你還挺會撓人癢癢的，怎麼練的？",
      "我沒事，我正調整呼吸呢。",
      "呼……怎麼，不繼續撓了？",
      "幸好今天有你……我都不知道自己有這麼多弱點……",
      "這點小困難還攔不住老子，還早得很呢"
    ]
  },
  {
    "stage": 1,
    "event": "recover",
    "region": "any",
    "cautious": false,
    "texts": [
      "呼，體力恢復了不少…剛才就是不習慣，我還能扛",
      "力氣回來點了，還能再撐一會兒！繼續吧！"
    ]
  },
  {
    "stage": 1,
    "event": "recover",
    "region": "any",
    "cautious": true,
    "texts": [
      "能喘過來氣了……我、我真有點怕這個。",
      "呼，好多了。你小子，難道很喜歡看我求饒？"
    ]
  },
  {
    "stage": 2,
    "event": "rest",
    "region": "any",
    "cautious": false,
    "texts": [
      "呼……明明老子一身肌肉！怎麼會怕癢啊，可惡！！",
      "先休息一會，讓我做好心理準備……",
      "兄弟我承認我是有點怕癢……但是我還能堅持！",
      "媽的，怎麼會全身都有癢癢肉呢，這要是傳出去……",
      "我剛才那是沒適應，一會你繼續，我保證表現的更好！",
      "今天被你訓練的事情，幫我保密啊"
    ]
  },
  {
    "stage": 2,
    "event": "recover",
    "region": "any",
    "cautious": false,
    "texts": [
      "總算喘勻點了……兄弟，你別笑話我啊。",
      "呼，好些了，我準備好了，你……你下次輕點"
    ]
  },
  {
    "stage": 2,
    "event": "recover",
    "region": "any",
    "cautious": true,
    "texts": [
      "總算緩過來點……剛才是真的受不了了…",
      "呼……呼……我還好，要、要不我們明天再繼續唄？"
    ]
  },
  {
    "stage": 3,
    "event": "rest",
    "region": "any",
    "cautious": false,
    "texts": [
      "呼……我得好好緩一下，先等會……",
      "靠…老子好像真的很怕癢……",
      "呼……呼……兄弟，要不今天先練到這兒吧？",
      "媽的……差點笑岔氣……"
    ]
  },
  {
    "stage": 3,
    "event": "recover",
    "region": "any",
    "cautious": false,
    "texts": [
      "呼……好點了，讓我多歇一會兒",
      "呼……別突然伸手啊，我有點怕了"
    ]
  },
  {
    "stage": 3,
    "event": "recover",
    "region": "any",
    "cautious": true,
    "texts": [
      "媽的，差點玩死我……你先等會啊！",
      "呼……呼……讓我多休息一會，求你了"
    ]
  },
  {
    "stage": 4,
    "event": "rest",
    "region": "any",
    "cautious": false,
    "texts": [
      "呼、呼……這比健身還累……操",
      "兄弟，這個訓練太折磨人了……",
      "我求你了，下次輕點，我有點遭不住……",
      "呼……呼……呼……呼……",
      "先讓我……緩一會……差點笑死……",
      "你手一動，我就緊張……"
    ]
  },
  {
    "stage": 4,
    "event": "recover",
    "region": "any",
    "cautious": false,
    "texts": []
  },
  {
    "stage": 4,
    "event": "recover",
    "region": "any",
    "cautious": true,
    "texts": [
      "媽的，癢癢肉還真是我的死穴……我、我有點不想練了……",
      "呼……稍微能喘上來了……剛才真受不了，你也太狠了！"
    ]
  },
  {
    "stage": 5,
    "event": "rest",
    "region": "any",
    "cautious": false,
    "texts": [
      "我不行了……我真不行了……",
      "呼……呼……媽的……呼……",
      "求你了兄弟……放過我，放過我吧……",
      "呼……呼……嗚……",
      "我反悔好不好……我不想訓練耐力了……",
      "我求你了……我真求你了……這太可怕了……",
      "兄弟，先讓我去趟衛生間……我……"
    ]
  },
  {
    "stage": 5,
    "event": "recover",
    "region": "any",
    "cautious": false,
    "texts": []
  },
  {
    "stage": 5,
    "event": "recover",
    "region": "any",
    "cautious": true,
    "texts": [
      "呼……呼……我感覺……今天練到位了……",
      "我、我不逞強了！！咱不練了行不行……"
    ]
  },
  {
    "stage": 5,
    "event": "ending",
    "region": "any",
    "cautious": false,
    "texts": [
      "好好好，我認輸。謝了，兄弟……下次別讓我一上來就說大話。",
      "今天到這兒吧……忍癢這事，得慢慢練。讓我先歇會兒。"
    ]
  }
];
 function tier(stamina){const p=stamina/2;return p>85?0:p>70?1:p>55?2:p>40?3:p>25?4:5;}
 function create({random=Math.random}={}){
  const HIT_INTERVAL=2, RELEASE_DELAY=0, RELEASE_DURATION=6, RELEASE_INTERVAL=3, REST_INTERVAL=4, OPENING_INTERVAL=4;
  let time=0,lastSpeak=-99,lastTouch=-99,lastRegion='any',previousTier=0,active=false,everTouched=false,releaseAt=null,releaseUntil=null,restAt=null,idleNotBefore=0,openingAt=4,pendingHit=false,pendingRecover=null,lastLineEnd=0,peak=0,entries=[],lane=1,lastEvent=null,ended=false,wasFull=true;
  const previous=new Map();
  const normalize=text=>text.normalize('NFKC').replace(/[\s\p{P}]/gu,'');
  function emit(event,stage,region='any',urgent=false){
   const cautious=event==='recover'&&peak>=4;
   const bank=rows.find(r=>r.stage===stage&&r.event===event&&r.region===region&&r.cautious===cautious);
   const texts=bank?.texts.filter(t=>t.trim())||[];
   if(entries.some(e=>time<e.start+e.duration)||!texts.length||(!urgent&&time-lastSpeak<HIT_INTERVAL))return false;
   // Remember displayed lines only, and exclude the last line across all banks.
   const key=rows.indexOf(bank),old=previous.get(key);
   const candidates=texts.filter(t=>normalize(t)!==normalize(lastEvent?.text||''));
   if(!candidates.length)return false;
   const fresh=candidates.filter(t=>normalize(t)!==old),pool=fresh.length?fresh:candidates;
   const text=pool[Math.floor(random()*pool.length)];
   previous.set(key,normalize(text));lastSpeak=time;lastEvent={event,stage,region,cautious,text,time};
   const entry={...lastEvent,start:time,duration:event==='opening'?2.8:region==='navel'?1.65:1.55,lane:lane*=-1};
   entries=[entry];lastLineEnd=time+entry.duration;
   return true;
  }
  function reset(){time=0;lastSpeak=-99;lastTouch=-99;lastRegion='any';previousTier=0;active=false;everTouched=false;releaseAt=null;releaseUntil=null;restAt=null;idleNotBefore=0;openingAt=OPENING_INTERVAL;pendingHit=false;pendingRecover=null;lastLineEnd=0;peak=0;entries=[];lane=1;lastEvent=null;ended=false;wasFull=true;previous.clear();emit('opening',0,'any',true);}
  function visible(){return entries.some(e=>time<e.start+e.duration);}
  function endContact(){
   if(!active)return;
   active=false;pendingHit=false;pendingRecover=null;
   releaseUntil=time+RELEASE_DURATION;
   releaseAt=Math.max(time+RELEASE_DELAY,lastLineEnd);
   restAt=Math.max(releaseUntil,lastLineEnd)+REST_INTERVAL;idleNotBefore=restAt;
  }
  function hit(game,region,critical){
   if(game.state!=='playing')return;
   const s=tier(game.stamina);lastTouch=time;lastRegion=regions[region]?region:'chest';peak=Math.max(peak,s);
   if(!active)pendingHit=true;
   active=true;everTouched=true;releaseAt=null;releaseUntil=null;restAt=null;idleNotBefore=0;pendingRecover=null;
   // A state-entry line waits for the visible line; repeated hits use the normal CD.
   if(!visible()){emit('hit',s,lastRegion,pendingHit);pendingHit=false;}
   previousTier=s;
  }
  // Use the same one-second interaction grace period as the animation model.
  function step(game,dt,touching=game.held){
   if(!['playing','dropping','won'].includes(game.state))return;
   time+=dt;entries=entries.filter(e=>time-e.start<e.duration);
   if(game.state==='won'){
    pendingHit=false;pendingRecover=null;releaseAt=null;releaseUntil=null;restAt=null;
    if(!ended&&!visible()){emit('ending',5,'any',true);ended=true;}return;
   }
   if(game.state==='dropping'){pendingHit=false;pendingRecover=null;releaseAt=null;releaseUntil=null;restAt=null;return;}
   const s=tier(game.stamina);peak=Math.max(peak,s);
   if(!touching)endContact();
   if(active){
    if(pendingHit&&!visible()){emit('hit',s,lastRegion,true);pendingHit=false;}
   }else if(!everTouched){
    if(time>=openingAt&&!visible()){emit('opening',0,'any',true);openingAt=time+OPENING_INTERVAL;}
   }else{
    const recovered=s<previousTier||(game.stamina>=200&&!wasFull);
    // Keep only current state intent, never queue text from an old stage.
    if(pendingRecover!==null&&pendingRecover!==s)pendingRecover=null;
    if(recovered){pendingRecover=s;restAt=Math.max(time,lastLineEnd,idleNotBefore);}
    if(releaseUntil!==null){
     if(time<releaseUntil){
      if(releaseAt!==null&&time>=releaseAt&&!visible()){
       const spoke=emit('release',s,lastRegion,true);
       releaseAt=(spoke?lastLineEnd:time)+RELEASE_INTERVAL;
       restAt=Math.max(releaseUntil,lastLineEnd)+REST_INTERVAL;idleNotBefore=restAt;
      }
     }else{
      releaseAt=null;releaseUntil=null;
      restAt=Math.max(restAt||0,lastLineEnd+REST_INTERVAL);
     }
    }
    if(releaseUntil===null&&!visible()){
     // Recovery also waits for the post-release cooldown, and never cuts a line.
     if(pendingRecover!==null&&time>=restAt){
      emit('recover',s,'any',true);pendingRecover=null;restAt=Math.max(time,lastLineEnd)+REST_INTERVAL;
     }else if(pendingRecover===null&&time>=restAt){
      emit('rest',s,'any',true);restAt=Math.max(time,lastLineEnd)+REST_INTERVAL;
     }
    }
   }
   wasFull=game.stamina>=200;previousTier=s;
  }
  function draw(ctx,anchor={x:128,y:85}){
   ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
   for(const e of entries){
    const age=time-e.start,intense=e.stage>=4||e.region==='navel';
    const size=(e.region==='navel'?12.5:e.region==='armpit'?11:10.5)*(1+(intense?.1:.04)*Math.max(0,1-age/.18));
    // Keep dialogue on one line above the head; fit its entrance size to the viewport.
    const text=(window.MANATO_I18N?.translate(e.text)||e.text).replace(/[\r\n]+/g,' ');
    const maxSize=(e.region==='navel'?12.5:e.region==='armpit'?11:10.5)*(1+(intense?.1:.04));
    ctx.font=`800 ${maxSize}px "Microsoft JhengHei", "PingFang TC", sans-serif`;
    const measured=ctx.measureText(text).width,fit=Math.min(1,244/Math.max(1,measured));
    const halfWidth=measured*fit/2;
    ctx.font=`800 ${size*fit}px "Microsoft JhengHei", "PingFang TC", sans-serif`;
    const x=Math.max(6+halfWidth,Math.min(250-halfWidth,e.lane<0?112:144));
    const y=6+maxSize*fit/2+Math.max(0,9-Math.min(age,1.5)*6);
    ctx.globalAlpha=Math.max(0,Math.min(1,age/.07)*Math.min(1,(e.duration-age)/.4));
    ctx.lineWidth=2.8;ctx.strokeStyle='#271c35';ctx.fillStyle=e.event==='release'?'#bd8bff':e.event==='rest'||e.event==='recover'?(e.stage>=4?'#ba8bff':'#ff7082'):['#ffe58a','#ffd15c','#ff9458','#ff526c','#d17aff','#d17aff'][e.stage];
    ctx.strokeText(text,x,y);ctx.fillText(text,x,y);
   }ctx.restore();
  }
  return {reset,hit,endContact,step,draw,snapshot:()=>({time,lastTouch,lastRegion,peak,lastEvent,active,everTouched,releaseAt,releaseUntil,restAt,openingAt,pendingHit,pendingRecover,lastLineEnd,entries:entries.map(e=>({...e}))})};
 }
 const api={rows,stages,regions,events,source,tier,create};if(typeof module!=='undefined')module.exports=api;else root.SeatedDialogue=api;
})(typeof window==='undefined'?globalThis:window);
