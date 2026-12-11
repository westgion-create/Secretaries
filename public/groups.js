// Forms growth groups. The group count is set for up to 200 people (about 22 groups); beyond 200, groups grow past 10 (up to 12) before any new group is added.
// Forms growth groups. Each group has one focus area, about 8 learners weak in it, and 2 strong peer guides.
// Mixing rule: avoid two people from the same chapter (strongly) and from the same zone (less strongly).
function lows(s){var m=Math.min.apply(0,s),r=[];s.forEach(function(v,j){if(v===m)r.push(j)});return r}
function formGroups(D,A){
 var N=D.length;if(!N)return [];
 var ps=D.slice().sort(function(a,b){return a.phone<b.phone?-1:1}),need=A.map(function(){return 0});
 ps.forEach(function(p){var l=lows(p.s),b=l[0];l.forEach(function(j){if(need[j]<need[b])b=j});p.w=b;need[b]++;p.ch=(p.chapter||"").toLowerCase().replace(/\s+/g," ").trim()});
 var B=Math.min(N,200),G=Math.max(Math.ceil(B/10),Math.round(B/9),Math.ceil(N/12)),cap=Math.ceil(N/G),al=A.map(function(){return 0}),gs=[],g,k,r;
 for(g=0;g<G;g++){var b=0,bv=-1;need.forEach(function(c,j){var v=c/(al[j]+1);if(v>bv){bv=v;b=j}});al[b]++;gs.push({f:b,mp:[],lc:0})}
 var un=ps.slice();
 function cost(g,p){var c=0;g.mp.forEach(function(q){if(p.ch&&q.ch===p.ch)c+=100;if(q.zone===p.zone)c+=10});return c}
 function take(g,pool,ex){var b=null,bc=1e9;pool.forEach(function(p){var c=cost(g,p)+ex(p);if(c<bc){bc=c;b=p}});if(b){g.mp.push(b);un.splice(un.indexOf(b),1)}}
 // 1) peer guides first, so strong people are not all used up as learners
 gs.forEach(function(g){for(k=0;k<2&&g.mp.length<cap;k++){
  var pool=un.filter(function(p){return p.w!==g.f&&p.s[g.f]===3});if(!pool.length)pool=un.filter(function(p){return p.w!==g.f&&p.s[g.f]>=2});if(!pool.length)pool=un.filter(function(p){return p.w!==g.f});if(!pool.length)pool=un;
  take(g,pool,function(p){return -p.s[g.f]*5})}});
 // 2) learners, one per group per round so groups of the same focus share people fairly
 var lq=Math.max(1,cap-2);
 for(r=0;r<cap;r++)gs.forEach(function(g){if(g.mp.length<cap&&g.mp.length<lq+2&&g.lc<lq)take(g,un.filter(function(p){return p.w===g.f}),function(p){return p.s[g.f]}),g.lc++});
 un.slice().forEach(function(p){var o=gs.filter(function(g){return g.mp.length<cap});if(!o.length)o=gs;var b=null,bc=1e9;
  o.forEach(function(g){var c=cost(g,p)+(g.f===p.w?-5:0)+g.mp.length*3;if(c<bc){bc=c;b=g}});b.mp.push(p);un.splice(un.indexOf(p),1)});
 return gs.filter(function(g){return g.mp.length}).map(function(g){return {f:g.f,m:g.mp.map(function(p){return p.phone})}});
}
if(typeof module!=="undefined")module.exports={formGroups:formGroups,lows:lows};
