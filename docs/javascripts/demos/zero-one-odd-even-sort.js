// Demo: example 1,0,1,1,0 (n=5). Checked with check.py's rounds():
// r1 -> 01110, r2 -> 01101, r3 -> 01011, r4 -> 00111 (sorted after 4 rounds).
(function(){
  var root=document.getElementById('zero-one-odd-even-sort-demo'); if(!root||!window.pzDemo) return;
  var ja=(document.documentElement.lang||'').indexOf('ja')===0;
  function step(a,r){var b=a.slice();for(var i=r%2;i+1<b.length;i+=2)if(b[i]===1&&b[i+1]===0){b[i]=0;b[i+1]=1;}return b;}
  function sorted(a){for(var i=0;i+1<a.length;i++)if(a[i]>a[i+1])return false;return true;}
  function pairs(n,r){var p=[];for(var i=r%2;i+1<n;i+=2)p.push(i);return p;}
  var a=[1,0,1,1,0],n=5,r=0,frames=[];
  var L=ja?['ラウンド','状態','済','未']:['Round','State','sorted','not yet'];
  function st(a,r){return [[L[0],String(r)],[L[1],sorted(a)?L[2]:L[3]]];}
  frames.push({a:a,hl:[],caption:ja?'5枚の例 1,0,1,1,0。左が1・右が0の組だけを入れ替え、0がすべて1より左に来たらやめます。':'Example 1,0,1,1,0. Only pairs with 1 left and 0 right are swapped; stop when every 0 is left of every 1.',stats:st(a,0)});
  while(!sorted(a)){
    var p=pairs(n,r),odd=r%2;
    var sw=p.filter(function(i){return a[i]===1&&a[i+1]===0;}),keep=p.filter(function(i){return !(a[i]===1&&a[i+1]===0);});
    var cj='ラウンド'+(r+1)+'：組 '+p.map(function(i){return '('+i+','+(i+1)+')';}).join(' ')+' を調べます。'+(odd?'位置0は組に入らず動きません。':'')+(keep.length?'左が1・右が0でない組はそのままです。':'');
    var ce='Round '+(r+1)+': check pairs '+p.map(function(i){return '('+i+','+(i+1)+')';}).join(' ')+'.'+(odd?' Position 0 is in no pair and stays.':'')+(keep.length?' Pairs that are not 1-then-0 stay.':'');
    frames.push({a:a,hl:p,caption:ja?cj:ce,stats:st(a,r)});
    var b=step(a,r);r++;
    frames.push({a:b,hl:sw,caption:ja?'入れ替えた結果です（光っている組が入れ替わりました）。':'After the swaps (highlighted pairs were swapped).',stats:st(b,r)});
    a=b;
  }
  frames.push({a:a,hl:[],caption:ja?'並び終わりました。32通りの並べ方すべてで、ラウンド数はどう分かれるでしょうか。':'Sorted. Over all 32 arrangements, how are the numbers of rounds distributed?',stats:st(a,r),ms:4000});
  var stage=document.createElement('div');stage.className='oes-stage';stage.setAttribute('aria-hidden','true');
  function draw(f){stage.innerHTML='';var row=document.createElement('div');row.className='oes-row';
    f.a.forEach(function(v,i){var c=document.createElement('div');c.className='oes-card dm-oes-card'+(v?' oes-one':'');
      if(f.hl.some(function(j){return j===i||j+1===i;}))c.className+=' oes-pair';c.textContent=v;row.appendChild(c);});
    stage.appendChild(row);}
  window.pzDemo(root,{stage:stage,frames:frames,draw:draw});
})();
