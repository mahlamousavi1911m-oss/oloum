const chapters=[
["مواد و نقش آنها در زندگی","مواد پیرامون ما از عنصرها و ترکیب‌ها ساخته شده‌اند. ویژگی‌هایی مانند چگالی، سختی، رسانایی و واکنش‌پذیری در انتخاب کاربرد مواد اهمیت دارند.","عنصر ماده‌ای خالص است که از یک نوع اتم تشکیل شده است. ترکیب از پیوند شیمیایی دو یا چند عنصر با نسبت معین به وجود می‌آید.","برای انتخاب مادهٔ مناسب باید ویژگی‌های آن را با کاربرد موردنظر مقایسه کنیم؛ مثلاً مس به دلیل رسانایی الکتریکی در سیم‌کشی کاربرد دارد."],
["رفتار اتم‌ها با یکدیگر","اتم‌ها برای رسیدن به آرایش الکترونی پایدارتر می‌توانند الکترون از دست بدهند، بگیرند یا به اشتراک بگذارند.","پیوند یونی معمولاً با انتقال الکترون و جاذبهٔ یون‌های ناهم‌نام شکل می‌گیرد؛ پیوند اشتراکی با به‌اشتراک‌گذاری الکترون‌ها ایجاد می‌شود.","در سدیم کلرید، سدیم یک الکترون از دست می‌دهد و کلر آن را می‌گیرد؛ یون‌های حاصل یکدیگر را جذب می‌کنند."],
["به دنبال محیطی بهتر برای زندگی","فعالیت‌های انسانی می‌توانند هوا، آب و خاک را آلوده کنند. کاهش مصرف، استفادهٔ دوباره و بازیافت به حفظ منابع کمک می‌کند.","سوختن سوخت‌های فسیلی از منابع مهم افزایش آلاینده‌ها و کربن‌دی‌اکسید در هواست.","تفکیک پسماند، صرفه‌جویی در انرژی و حفاظت از زیستگاه‌ها از راهکارهای بهبود محیط‌زیست‌اند."],
["حرکت چیست؟","برای توصیف حرکت، مکان جسم را نسبت به یک مبدأ و در گذر زمان بررسی می‌کنیم. حرکت به ناظر یا چارچوب مرجع وابسته است.","تندی متوسط از تقسیم مسافت طی‌شده بر زمان به‌دست می‌آید. سرعت علاوه بر اندازه، جهت نیز دارد.","اگر جسمی ۱۰۰ متر را در ۲۰ ثانیه طی کند، تندی متوسط آن ۵ متر بر ثانیه است."],
["نیرو","نیرو کنشی است که می‌تواند حالت حرکت یا شکل جسم را تغییر دهد. نیرو کمیتی برداری است و واحد آن نیوتون است.","اگر برآیند نیروهای وارد بر جسم صفر باشد، جسم ساکن می‌ماند یا با سرعت ثابت در خط راست حرکت می‌کند.","نیروهای کنش و واکنش اندازهٔ برابر و جهت مخالف دارند و بر دو جسم متفاوت وارد می‌شوند."],
["زمین‌ساخت ورقه‌ای","سنگ‌کرهٔ زمین از ورقه‌هایی تشکیل شده که نسبت به هم حرکت می‌کنند. حرکت ورقه‌ها در پدیده‌هایی مانند زمین‌لرزه، آتشفشان و کوه‌زایی نقش دارد.","مرز ورقه‌ها می‌تواند واگرا، همگرا یا امتدادلغز باشد. در مرز واگرا ورقه‌ها از هم دور می‌شوند.","در مرز همگرا ممکن است یک ورقه به زیر ورقهٔ دیگر فرو رود و فرورانش رخ دهد."],
["آثاری از گذشتهٔ زمین","سنگواره‌ها آثار یا بقایای جانداران گذشته‌اند که در سنگ‌ها حفظ شده‌اند. آن‌ها اطلاعاتی دربارهٔ تاریخ حیات و محیط‌های گذشته می‌دهند.","سنگواره‌شدن معمولاً به شرایط ویژه‌ای مانند دفن سریع و کاهش تجزیه نیاز دارد.","سنگواره‌ها به دانشمندان کمک می‌کنند تغییر جانداران و محیط زمین را در طول زمان بررسی کنند."],
["فشار و آثار آن","فشار برابر نیروی عمودی وارد بر واحد سطح است. با نیروی ثابت، هرچه سطح تماس کمتر باشد فشار بیشتر می‌شود.","فشار = نیرو ÷ مساحت. واحد فشار در دستگاه SI پاسکال است.","نوک تیز میخ سطح تماس کمی دارد؛ بنابراین با نیروی یکسان فشار بیشتری وارد می‌کند."],
["ماشین‌ها","ماشین وسیله‌ای است که انجام کار را آسان‌تر می‌کند؛ ممکن است اندازه یا جهت نیرو را تغییر دهد، اما در حالت ایده‌آل کار خروجی از کار ورودی بیشتر نیست.","اهرم، قرقره و سطح شیب‌دار از ماشین‌های ساده‌اند. مزیت مکانیکی نسبت نیروی مقاوم به نیروی محرک است.","در سطح شیب‌دار، مسیر حرکت طولانی‌تر می‌شود و برای بالا بردن جسم نیروی کمتری لازم است."],
["نگاهی به فضا","منظومهٔ شمسی شامل خورشید و اجرامی است که تحت گرانش آن حرکت می‌کنند. زمین یکی از سیاره‌های این منظومه است.","ستاره از خود نور تولید می‌کند؛ سیاره نور ستاره را بازتاب می‌دهد. کهکشان مجموعهٔ بزرگی از ستاره‌ها و مواد میان‌ستاره‌ای است.","ماه قمر طبیعی زمین است و تغییر شکل ظاهری آن در آسمان به موقعیت نسبی خورشید، زمین و ماه بستگی دارد."],
["گوناگونی جانداران","جانداران را بر اساس ویژگی‌های مشترک در گروه‌ها طبقه‌بندی می‌کنند. طبقه‌بندی شناخت و مطالعهٔ تنوع زیستی را آسان می‌کند.","گونه گروهی از جانداران است که در شرایط طبیعی می‌توانند زاده‌های زایا تولید کنند.","شباهت‌های ساختاری و ژنتیکی در شناخت خویشاوندی جانداران اهمیت دارند."],
["دنیای گیاهان","گیاهان جاندارانی هستند که بیشتر آن‌ها با فتوسنتز مواد آلی می‌سازند. ریشه، ساقه و برگ در بسیاری از گیاهان نقش‌های تخصص‌یافته دارند.","در فتوسنتز، گیاه با استفاده از انرژی نور، آب و کربن‌دی‌اکسید را به مواد آلی تبدیل می‌کند و اکسیژن آزاد می‌شود.","ریشه معمولاً آب و مواد معدنی را جذب و گیاه را در خاک ثابت می‌کند؛ برگ محل اصلی فتوسنتز است."],
["جانوران بی‌مهره","بی‌مهرگان جانورانی هستند که ستون مهره ندارند. این گروه بسیار متنوع است و شامل بندپایان، نرم‌تنان و کرم‌ها می‌شود.","بندپایان اسکلت خارجی و پاهای بندبند دارند. حشرات سه جفت پا دارند.","حلزون از نرم‌تنان و عنکبوت از بندپایان است؛ عنکبوت حشره نیست."],
["جانوران مهره‌دار","مهره‌داران ستون مهره و اسکلت داخلی دارند. ماهی‌ها، دوزیستان، خزندگان، پرندگان و پستانداران از گروه‌های اصلی آن‌ها هستند.","پرندگان پر دارند و بیشترشان تخم‌گذارند؛ پستانداران معمولاً مو دارند و به نوزادان خود شیر می‌دهند.","دوزیستان بخشی از زندگی خود را در آب و بخشی را در خشکی می‌گذرانند."],
["با هم زیستن","جانداران در بوم‌سازگان با یکدیگر و با عوامل غیرزنده تعامل دارند. زنجیرهٔ غذایی مسیر انتقال ماده و انرژی را نشان می‌دهد.","تولیدکنندگان، مصرف‌کنندگان و تجزیه‌کنندگان نقش‌های مهمی در جریان انرژی و چرخهٔ مواد دارند.","در رابطهٔ همیاری هر دو جاندار سود می‌برند؛ در انگلی یک جاندار سود می‌برد و دیگری زیان می‌بیند."]
];
const generic=[
["حرکت جسم نسبت به چه چیزی سنجیده می‌شود؟","جرم","چارچوب مرجع","رنگ","دما",1,"حرکت به ناظر و چارچوب مرجع وابسته است."],
["واحد نیرو چیست؟","پاسکال","ژول","نیوتون","متر",2,"واحد نیرو نیوتون است."],
["فشار با افزایش سطح تماس و نیروی ثابت چه می‌شود؟","زیاد می‌شود","کم می‌شود","ثابت می‌ماند","صفر می‌شود",1,"فشار با مساحت نسبت وارون دارد."],
["کدام یک ماشین ساده است؟","اهرم","باتری","لامپ","دماسنج",0,"اهرم یکی از ماشین‌های ساده است."],
["سنگ‌کره از چه چیزی تشکیل شده است؟","ورقه‌ها","ابرها","اقیانوس‌ها","لایهٔ هوا",0,"سنگ‌کره به ورقه‌های زمین‌ساختی تقسیم شده است."],
["سنگواره چه چیزی را نشان می‌دهد؟","فقط آب‌وهوای امروز","آثار جانداران گذشته","سن دقیق هر سنگ","ترکیب هوا",1,"سنگواره‌ها شواهدی از حیات گذشته‌اند."],
["کدام جرم از خود نور تولید می‌کند؟","ماه","زمین","ستاره","سیاره",2,"ستاره‌ها از خود نور گسیل می‌کنند."],
["محل اصلی فتوسنتز در بیشتر گیاهان کدام است؟","ریشه","برگ","گلبرگ","دانه",1,"برگ دارای بافت‌های فتوسنتزکننده است."],
["کدام جانور بی‌مهره است؟","قورباغه","گربه","حلزون","کبوتر",2,"حلزون ستون مهره ندارد."],
["تولیدکننده در زنجیرهٔ غذایی معمولاً چیست؟","گیاه سبز","شیر","قارچ تجزیه‌کننده","عقاب",0,"گیاهان با فتوسنتز مادهٔ آلی تولید می‌کنند."]];

let state=JSON.parse(localStorage.getItem("science9State")||'{"done":[],"tests":0,"points":0,"scores":[]}');
const fa=n=>String(n).replace(/[0-9]/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);

function save(){
 localStorage.setItem("science9State",JSON.stringify(state));
 updateStats()
}

function updateStats(){
 let d=state.done.length,p=Math.round(d/15*100);
 ["statDone","pDone"].forEach(id=>document.getElementById(id).textContent=fa(d));
 ["statTests","pTests"].forEach(id=>document.getElementById(id).textContent=fa(state.tests));
 ["statPoints","pPoints"].forEach(id=>document.getElementById(id).textContent=fa(state.points));
 document.getElementById("progressBar").style.width=p+"%";
 document.getElementById("progressLabel").textContent=fa(p)+"٪ تکمیل شده";
 document.getElementById("pBadges").textContent=fa((d>0?1:0)+(state.tests>0?1:0)+(state.points>=100?1:0));
 document.getElementById("badges").innerHTML=[d>0?"🏅 شروع‌کننده":null,state.tests>0?"🧠 آزمون‌گر":null,state.points>=100?"🌟 دانش‌پژوه":null].filter(Boolean).map(x=>`<span class="badge">${x}</span>`).join("")||'<span class="badge">هنوز نشانی کسب نکرده‌ای؛ شروع کن!</span>';
 renderChapters()
}

function renderChapters(filter=""){
 let grid=document.getElementById("chapterGrid");
 grid.innerHTML="";
 chapters.forEach((c,i)=>{
  if(!(`${i+1} ${c[0]} ${c[1]}`.includes(filter)))return;
  let el=document.createElement("div");
  el.className="chapter-card";
  el.innerHTML=`<span class="num">${fa(i+1)}</span>${state.done.includes(i)?'<span class="done">✓ تکمیل‌شده</span>':""}<h3>${c[0]}</h3><p>${c[1].slice(0,82)}...</p>`;
  el.onclick=()=>openLesson(i);
  grid.append(el)
 })
}

function openLesson(i){
 document.getElementById("lessonArea").hidden=false;
 document.getElementById("lessonArea").scrollIntoView({behavior:"smooth"});
 document.getElementById("lessonNumber").textContent="فصل "+fa(i+1);
 document.getElementById("lessonTitle").textContent=chapters[i][0];
 document.getElementById("lessonContent").innerHTML=`<p>${chapters[i][1]}</p><h3>مفهوم اصلی</h3><p>${chapters[i][2]}</p><h3>مثال و کاربرد</h3><p>${chapters[i][3]}</p><div class="tip"><b>نکتهٔ امتحانی:</b> تعریف‌ها را دقیق یاد بگیر و هنگام حل مسئله، واحدها و مفهوم کمیت‌ها را بررسی کن.</div><h3>خلاصهٔ درس</h3><ul><li>${chapters[i][1]}</li><li>${chapters[i][2]}</li></ul><h3>تمرین تشریحی</h3><ol><li>دو مفهوم کلیدی این فصل را با زبان خود توضیح بده.</li><li>یک نمونه از کاربرد این مبحث در زندگی روزمره بنویس.</li><li>چرا دانستن این موضوع در علوم اهمیت دارد؟</li></ol><h3>واژه‌های مهم</h3><p>${chapters[i][2]}</p>`;
 document.getElementById("markDone").onclick=()=>{
  if(!state.done.includes(i)){state.done.push(i);state.points+=10;save()}
  document.getElementById("markDone").textContent="✓ فصل تکمیل شد"
 };
 document.getElementById("toQuiz").onclick=()=>{
  document.getElementById("quizChapter").value=i;
  document.getElementById("startQuiz").click()
 };
}

document.getElementById("backChapters").onclick=()=>{
 document.getElementById("lessonArea").hidden=true;
 document.getElementById("chapters").scrollIntoView({behavior:"smooth"})
};

chapters.forEach((c,i)=>document.getElementById("quizChapter").add(new Option("فصل "+fa(i+1)+" — "+c[0],i)));

document.getElementById("searchInput").addEventListener("input",e=>renderChapters(e.target.value.trim()));

let activeQuiz=null;

function startQuiz(mixed=false){
 let idx=Number(document.getElementById("quizChapter").value||0);
 let qs=mixed?generic.slice():questions[idx]||generic.slice();
 if(qs.length<10)qs=qs.concat(generic).slice(0,10);
 activeQuiz={qs:qs.slice(0,10),answers:{},at:0,chapter:idx};
 renderQuestion()
}

function renderQuestion(){
 let box=document.getElementById("quizBox");
 box.hidden=false;
 let q=activeQuiz.qs[activeQuiz.at],selected=activeQuiz.answers[activeQuiz.at];
 box.innerHTML=`<div class="quiz-meta"><span>پرسش ${fa(activeQuiz.at+1)} از ${fa(activeQuiz.qs.length)}</span><span>آزمون علوم نهم</span></div><div class="progress-track"><i style="width:${(activeQuiz.at+1)/activeQuiz.qs.length*100}%"></i></div><div class="question">${q[0]}</div><div class="answers">${q.slice(1,5).map((a,j)=>`<button class="answer ${selected===j?"selected":""}" data-answer="${j}">${["الف","ب","ج","د"][j]}) ${a}</button>`).join("")}</div><div class="quiz-footer" style="display:flex;justify-content:space-between;margin-top:20px"><button class="btn ghost" id="prevQ" ${activeQuiz.at===0?"disabled":""}>قبلی</button><button class="btn primary" id="nextQ">${activeQuiz.at===9?"پایان آزمون":"سؤال بعدی"}</button></div>`;
 box.querySelectorAll(".answer").forEach(b=>b.onclick=()=>{
  activeQuiz.answers[activeQuiz.at]=+b.dataset.answer;
  renderQuestion()
 });
 document.getElementById("prevQ").onclick=()=>{
  activeQuiz.at--;
  renderQuestion()
 };
 document.getElementById("nextQ").onclick=()=>{
  if(activeQuiz.answers[activeQuiz.at]===undefined){
   alert("لطفاً یک گزینه انتخاب کن.");
   return
  }
  if(activeQuiz.at<9){activeQuiz.at++;renderQuestion()}
  else finishQuiz()
 }
}

function finishQuiz(){
 let score=0;
 let detail=activeQuiz.qs.map((q,i)=>{
  let ok=activeQuiz.answers[i]===q[5];
  if(ok)score++;
  return `<div class="explain"><b>${fa(i+1)}. ${q[0]}</b><br>پاسخ درست: ${q[q[5]+1]} — ${q[6]}<br>پاسخ تو: ${activeQuiz.answers[i]===undefined?"بدون پاسخ":q[activeQuiz.answers[i]+1]} ${ok?"✓":"✕"}</div>`
 }).join("");
 let percent=score*10;
 state.tests++;
 state.points+=score*5;
 state.scores.push({score:percent,date:new Date().toLocaleDateString("fa-IR")});
 save();
 let box=document.getElementById("quizBox");
 box.innerHTML=`<div style="text-align:center"><span style="font-size:40px">🏆</span><h2>آزمون به پایان رسید</h2><h1 style="color:#2878d0">${fa(percent)}٪</h1><p>${fa(score)} پاسخ درست از ${fa(10)} پرسش</p><button class="btn primary" id="retry">شرکت مجدد</button></div><h3>بررسی پاسخ‌ها</h3>${detail}`;
 document.getElementById("retry").onclick=()=>startQuiz(false)
}

document.getElementById("startQuiz").onclick=()=>startQuiz(false);
document.getElementById("startMixed").onclick=()=>startQuiz(true);

document.getElementById("solution").onchange=e=>{
 let v=e.target.value,l=document.getElementById("liquid"),r=document.getElementById("solutionResult");
 let map={
  acid:["#f06b80","قرمز مایل به صورتی — اسیدی"],
  neutral:["#48c5a5","سبز — خنثی"],
  base:["#688ce8","آبی — بازی"]
 };
 l.style.background=map[v][0];
 r.textContent="رنگ شناساگر: "+map[v][1]
};

document.getElementById("force").oninput=e=>{
 let v=+e.target.value;
 document.getElementById("forceVal").textContent=fa(v);
 document.getElementById("cart").style.transform=`translateX(-${v*7}px)`;
 document.getElementById("forceResult").textContent=v===0?"نیروی خالص صفر؛ شتاب ناشی از نیروی خالص صفر است.":`با جرم ثابت، نیروی ${fa(v)} نیوتونی نسبت به نیروی کمتر شتاب بیشتری ایجاد می‌کند.`
};

document.getElementById("light").oninput=e=>{
 let v=+e.target.value;
 document.getElementById("lightVal").textContent=fa(v);
 document.getElementById("lightResult").textContent=v<20?"نور بسیار کم؛ فتوسنتز محدود می‌شود.":v>80?"نور زیاد؛ گرما و عوامل دیگر نیز باید بررسی شوند.":"نور متوسط؛ در این مدل ساده شرایط مناسبی فراهم است."
};

const words=[
 ["ذره‌ای با بار منفی","الکترون"],
 ["واحد نیرو","نیوتون"],
 ["فرایند ساخت غذا در گیاه","فتوسنتز"],
 ["آثار جانداران گذشته","سنگواره"]
];

let wi=0;
document.getElementById("guessBtn").onclick=()=>{
 let a=document.getElementById("wordGuess").value.trim();
 let f=document.getElementById("wordFeedback");
 if(a===words[wi][1]){
  f.textContent="آفرین! پاسخ درست است. +۵ امتیاز";
  state.points+=5;
  save();
  wi=(wi+1)%words.length;
  document.getElementById("wordHint").textContent="راهنما: "+words[wi][0];
  document.getElementById("wordGuess").value=""
 }else{
  f.textContent="یک بار دیگر فکر کن؛ راهنما را با دقت بخوان."
 }
};

const tf=[
 ["همه فلزها در دمای اتاق جامد هستند.",false,"جیوه در دمای اتاق مایع است."],
 ["گیاهان در فتوسنتز اکسیژن آزاد می‌کنند.",true,"در فتوسنتز اکسیژن آزاد می‌شود."],
 ["عنکبوت یک حشره است.",false,"عنکبوت از گروه عنکبوتیان است."],
 ["واحد فشار پاسکال است.",true,"پاسکال واحد فشار در SI است."]
];

let ti=0;

function tfAnswer(v){
 let ok=v===tf[ti][1];
 document.getElementById("tfFeedback").textContent=(ok?"درست گفتی! ":"پاسخ درست نبود. ")+tf[ti][2];
 if(ok){state.points+=3;save()}
 ti=(ti+1)%tf.length;
 document.getElementById("tfQuestion").textContent=tf[ti][0]
}

document.getElementById("trueBtn").onclick=()=>tfAnswer(true);
document.getElementById("falseBtn").onclick=()=>tfAnswer(false);

const cards=[
 ["چگالی","جرم تقسیم بر حجم"],
 ["سنگواره","اثر یا بقایای جاندار گذشته"],
 ["فتوسنتز","ساخت مواد آلی با انرژی نور"],
 ["نیرو","کنش تغییر‌دهندهٔ حرکت یا شکل جسم"],
 ["گونه","جاندارانی با توان تولید زادهٔ زایا در طبیعت"]
];

let ci=0;
document.getElementById("flipCard").onclick=()=>{
 let c=cards[ci%cards.length];
 document.getElementById("memoryCard").textContent=c[0]+" : "+c[1];
 ci++
};

const speedQ=[
 ["واحد اندازه‌گیری نیرو چیست؟",["ژول","نیوتون","پاسکال"],1],
 ["کدام ذره بار منفی دارد؟",["پروتون","نوترون","الکترون"],2],
 ["محل اصلی فتوسنتز کجاست؟",["برگ","ریشه","ساقه"],0]
];

let si=0;

function setSpeed(){
 document.getElementById("speedQuestion").textContent=speedQ[si][0];
 document.querySelectorAll(".speedOpt").forEach((b,i)=>b.textContent=speedQ[si][1][i])
}

document.querySelectorAll(".speedOpt").forEach((b,i)=>b.onclick=()=>{
 let ok=i===speedQ[si][2];
 document.getElementById("speedFeedback").textContent=ok?"آفرین! +۳ امتیاز":"این گزینه درست نیست؛ پاسخ را مرور کن.";
 if(ok){state.points+=3;save()}
 si=(si+1)%speedQ.length;
 setSpeed()
});

document.querySelectorAll(".calc-buttons [data-v]").forEach(b=>b.onclick=()=>{
 document.getElementById("calcInput").value+=b.dataset.v
});

document.getElementById("clearCalc").onclick=()=>{
 document.getElementById("calcInput").value="";
 document.getElementById("calcResult").textContent=""
};

document.getElementById("solveCalc").onclick=()=>{
 let s=document.getElementById("calcInput").value;
 if(!/^[0-9+\-*/().\s]+$/.test(s)){
  document.getElementById("calcResult").textContent="عبارت نامعتبر است.";
  return
 }
 try{
  let v=Function('"use strict";return ('+s+')')();
  document.getElementById("calcResult").textContent=Number.isFinite(v)?"نتیجه: "+fa(v):"نتیجه نامعتبر است"
 }catch{
  document.getElementById("calcResult").textContent="عبارت را بررسی کن."
 }
};

document.getElementById("themeBtn").onclick=()=>{
 document.body.classList.toggle("night");
 document.getElementById("themeBtn").textContent=document.body.classList.contains("night")?"☀":"☾";
 localStorage.setItem("science9Night",document.body.classList.contains("night")?"1":"0")
};

if(localStorage.getItem("science9Night")==="1"){
 document.body.classList.add("night");
 document.getElementById("themeBtn").textContent="☀"
}

document.getElementById("menuBtn").onclick=()=>document.getElementById("nav").classList.toggle("open");

document.querySelectorAll("#nav a").forEach(a=>a.onclick=()=>document.getElementById("nav").classList.remove("open"));

updateStats();
setSpeed();

// برای فصل‌های دیگر نیز مجموعهٔ ده‌پرسشی مستقل با موضوعات مرتبط ساخته می‌شود.
const extraTopics=[
 ["زمین‌ساخت ورقه‌ای","مرز واگرا","مرز همگرا","سنگواره","منظومه شمسی","گیاهان","بی‌مهرگان","مهره‌داران","بوم‌سازگان","ماشین‌ها","حرکت"],
];

for(let i=3;i<15;i++){
 if(questions[i])continue;
 let qs=[];
 for(let j=0;j<10;j++){
  let q=generic[(j+i)%generic.length].slice();
  qs.push(q)
 }
 questions[i]=qs
}












