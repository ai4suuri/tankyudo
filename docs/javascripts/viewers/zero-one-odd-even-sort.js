// Viewer: toggle 0/1 cards, step rounds. Core step() checked against check.py (n=3 all 8 cases).
(function(){
  var root=document.getElementById('zero-one-odd-even-sort-viewer'); if(!root) return;
  var ja=(document.documentElement.lang||'').indexOf('ja')===0;
  var T=ja?{n:'枚数',r:'ラウンド',st:'状態',ok:'並び済み',ng:'未完了',hint:'カードを押すと0と1が入れ替わります。「1ラウンド」で次の組を調べます。',step:'1ラウンド',reset:'最初から',minus:'枚数−',plus:'枚数+',next:'次の組',card:'位置'}
         :{n:'Cards',r:'Rounds',st:'State',ok:'sorted',ng:'not yet',hint:'Click a card to flip 0/1. "One round" checks the next set of pairs.',step:'One round',reset:'Restart',minus:'Cards −',plus:'Cards +',next:'next pairs',card:'position'};
  function sorted(a){for(var i=0;i+1<a.length;i++)if(a[i]>a[i+1])return false;return true;}
  function step(a,r){var b=a.slice();for(var i=r%2;i+1<b.length;i+=2)if(b[i]===1&&b[i+1]===0){b[i]=0;b[i+1]=1;}return b;}
  var n=6,init=[1,1,0,1,0,0],cur,r;
  function reset(){cur=init.slice();r=0;render();}
  root.innerHTML='';
  var stats=document.createElement('div');stats.className='vw-stats';stats.setAttribute('aria-live','polite');
  var stage=document.createElement('div');stage.className='vw-stage oes-stage';
  var hint=document.createElement('div');hint.className='vw-hint';hint.textContent=T.hint;
  var ctr=document.createElement('div');ctr.className='vw-controls';
  var row1=document.createElement('div');row1.className='vw-row';
  function btn(t,f){var b=document.createElement('button');b.className='vw-btn';b.textContent=t;b.setAttribute('aria-label',t);b.onclick=f;row1.appendChild(b);return b;}
  btn(T.step,function(){if(!sorted(cur)){cur=step(cur,r);r++;render();}});
  btn(T.reset,reset);
  btn(T.minus,function(){if(n>2){n--;init=init.slice(0,n);reset();}});
  btn(T.plus,function(){if(n<9){n++;init.push(0);reset();}});
  ctr.appendChild(row1);
  root.append(stats,stage,hint,ctr);
  function render(){
    stats.textContent=T.n+': '+n+'　'+T.r+': '+r+'　'+T.st+': '+(sorted(cur)?T.ok:T.ng);
    stage.innerHTML='';var row=document.createElement('div');row.className='oes-row';
    var s=r%2;
    cur.forEach(function(v,i){var c=document.createElement('button');c.className='oes-card'+(v?' oes-one':'');
      if(i>=s&&((i-s)%2===0?i+1<n:true)&&!sorted(cur))c.className+=' oes-pair';
      c.textContent=v;c.setAttribute('aria-label',T.card+' '+i+': '+v);
      c.onclick=function(){init=cur.slice();init[i]=1-init[i];reset();};row.appendChild(c);});
    var lab=document.createElement('div');lab.className='oes-label';
    lab.textContent=T.next+': '+(s===0?'(0,1),(2,3),…':'(1,2),(3,4),…');
    stage.append(row,lab);
  }
  if(window.ResizeObserver)new ResizeObserver(function(){}).observe(stage);
  reset();
})();
