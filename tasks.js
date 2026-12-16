(() => {
  const tiles = document.querySelector('.tiles')
  if (!tiles) return
  const panel = document.createElement('div')
  panel.className = 'needs'
  tiles.before(panel)
  const issues = {
    print:'廚房沒出單', pay:'不確定有沒有收款成功', lock:'訂單或桌位出現鎖頭',
    menu:'商品在菜單上找不到', invoice:'退款後發票怎麼辦？', label:'商品貼紙沒印出來'
  }
  // Each choice links to a question or a public manager chapter.
  const pages = {
    start:['第一次使用','從開班到關帳，依營業順序閱讀。',{A8:'開帳與開班',A1:'第一筆訂單',A3:'查看未結訂單',C2:'交接班報表',C1:'核對開關帳報表'}],
    daily:['日常營業','選擇手邊要處理的工作。',{A1:'下單與結帳',A9:'查看桌位',A4:'處理預訂單',A5:'查掛帳',A6:'找歷史訂單',A8:'交班與關帳',C5:'看今日營收'}],
    setup:['設定門市','選擇要調整的項目。',{D1:'新增或修改商品',D2:'設定時段菜單',D3:'桌位與低消',F3:'付款方式',F6:'線上接單',G1:'會員紅利',H1:'操作員',devices:'印表機'}],
    help:['我遇到問題','選最接近的情況。',issues],
    print:['廚房沒出單','哪些訂單沒有印出工作單？',{devices:'整台都沒出紙，或還不確定',item:'只有部分商品漏印',area:'只有特定桌位、外帶或外送漏印',online:'只有線上訂單沒印'}],
    devices:['門市用哪一種印表機？','依機型查看對應的檢查方式。',{cloud:'雲端印表機',local:'區域網路或藍牙',E4:'iMin 內建',E5:'Sunmi 內建',E8:'自助機內建',E:'不確定，先看印表機總覽'}],
    cloud:['雲端印表機沒有出紙','本版的「列印測試頁」按鈕沒有作用。請用門市允許的既有單據核對，避免重複收款或重開發票。',{E1:'查看雲端印表機設定'}],
    local:['先確認測試頁有沒有出紙','按一次「列印測試頁」，等候畫面提示並確認實際出紙。',{paper:'顯示成功，但沒有紙',E2:'顯示失敗，查看連線設定',item:'有出紙，部分商品漏印',area:'有出紙，部分桌位漏印'}],
    paper:['確認出紙機台','先確認是哪一台印表機出紙，再查紙卷、上蓋及連線。',{E2:'查看測試與排查'}],
    item:['核對工作單商品','請店長確認已開啟對應工作單，再核對「列印商品選擇」與列印張數。',{E1:'雲端印表機',E2:'區域網路或藍牙',E4:'iMin 內建',E5:'Sunmi 內建'}],
    area:['核對列印區域','請店長核對指定桌位。外帶或外送沒有桌號時，檢查「沒有桌號的訂單也要列印」。',{E1:'雲端印表機',E2:'區域網路或藍牙',D3:'核對桌位設定'}],
    online:['核對線上訂單列印時機','確認門市設定在接單後或結帳歸檔後列印，再比對這筆訂單的進度。',{F6:'查看線上接單設定',area:'只有無桌號訂單漏印'}],
    pay:['先確認交易狀態','付款結果不明時，先別重複收款。核對原訂單與付款紀錄。',{A6:'查歷史訂單',A3:'查未結訂單',F3:'核對支付設定'}],
    lock:['先確認開帳與開班狀態','請店長查看當前班別，再回原畫面確認。',{A8:'查看開帳與開班',A3:'未結訂單',A9:'座位列表'}],
    menu:['在哪裡找不到商品？','依使用的菜單查看設定。',{D1:'POS 商品',D2:'時段菜單',D8:'舊版 LINE 菜單'}],
    invoice:['分開核對退款與發票','先查原訂單的退款紀錄，再核對發票狀態。',{A6:'歷史訂單',F5:'發票設定'}],
    label:['先分辨缺少的貼紙','記下品項、時間、桌號或外帶，以及缺的是商品貼紙或整單規格貼紙，避免重送整張訂單。',{E3:'貼紙機設定',E6:'核對版型',E7:'查看標貼列印'}]
  }
  function render() {
    let path = location.hash.slice(1).split('/')
    const functions = path[0]==='functions'
    if (!['help','start','daily','setup'].includes(path[0]) ||
        !path.every((key,i)=>Object.hasOwn(pages,key) && (!i || Object.hasOwn(pages[path[i-1]][2],key)))) path=[]
    tiles.hidden = !functions
    const tab = (id,name,on)=>'<a href="#'+id+'" '+(on?'aria-current="page"':'')+'>'+name+'</a>'
    let html='<nav aria-label="首頁導覽方式">'+tab('tasks','依需求找',!functions)+tab('functions','依功能找',functions)+'</nav>'
    function links(options) {
      return '<div class="choices">'+Object.entries(options).map(([key,label])=>{
        const chapter=/^[A-H]\d*$/.test(key)
        const url=chapter?key[0]+'/'+(key.length>1?key+'/':''):'#'+(path.length?path:['help']).concat(key).join('/')
        return '<a href="'+url+'">'+(chapter?'<b>'+key+'</b>':'')+label+'</a>'
      }).join('')+'</div>'
    }
    if (!functions && !path.length) {
      html+='<section><a href="#help" class="issueTitle">我遇到問題 <small>查看全部問題 →</small></a>'+links(issues)+'</section>'
      html+='<div class="routes">'+[['start','第一次使用','開班、下單到交班'],['daily','日常營業','查訂單、掛帳與營收'],['setup','設定門市','商品、設備與付款方式']].map(([id,title,desc])=>'<a href="#'+id+'"><strong>'+title+'</strong>'+desc+'</a>').join('')+'</div>'
    } else if (!functions) {
      const [title,hint,options]=pages[path.at(-1)]
      html+='<section><a href="#'+(path.slice(0,-1).join('/')||'tasks')+'">← '+(path.length>1?'上一步':'需求首頁')+'</a><h2>'+title+'</h2><p>'+hint+'</p>'+links(options)+'</section>'
      if(path[0]==='help' && path.length>1) html+='<details><summary>還沒解決？聯絡客服前先準備</summary>記下發生時間、操作步驟、設備型號與畫面提示。截圖請遮住個資和付款資訊，再透過門市既有管道聯絡客服。</details>'
    }
    panel.innerHTML=html
  }
  render()
  window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)})
})()

