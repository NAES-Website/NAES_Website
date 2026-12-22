// =========================================================================
// StoryPaws v8.6 Complete 100-Lesson Structured Literacy Curriculum
// Universal Science of Reading & ESL coaching for beginners of any age.
// =========================================================================
window.STORYPAWS_WORLDS = [
  { id: 1, mascotKey: "tiger", title: "Tiger Tones", range: "Lessons 1–20", cls: "w1", badgeBg: "coral", milestone: 5, desc: "Short vowels, digraphs & blends." },
  { id: 2, mascotKey: "elephant", title: "Elephant Echoes", range: "Lessons 21–35", cls: "w2", badgeBg: "sky", milestone: 35, desc: "Rhyming families & echo reading." },
  { id: 3, mascotKey: "monkey", title: "Monkey Morphs", range: "Lessons 36–55", cls: "w3", badgeBg: "emerald", milestone: 55, desc: "Prefixes, suffixes & root words." },
  { id: 4, mascotKey: "peacock", title: "Peacock Pitches", range: "Lessons 56–75", cls: "w4", badgeBg: "gold", milestone: 75, desc: "Silent-e, vowel teams & r-vowels." },
  { id: 5, mascotKey: "panda", title: "Panda Puzzles", range: "Lessons 76–90", cls: "w5", badgeBg: "emerald", milestone: 90, desc: "Compound words & syllable splits." },
  { id: 6, mascotKey: "dragon", title: "Dragon Decisions", range: "Lessons 91–100", cls: "w6", badgeBg: "coral", milestone: 100, desc: "Independent reading fluency." }
];

// Backwards-compatible alias
window.NAES_STAGES = window.STORYPAWS_WORLDS;

var STRATEGY_TIPS = {
  1: {
    base: "Tiger Tones: Tap one finger for each crisp sound, then slide smoothly to blend. Avoid adding 'uh' after consonants (say /t/, not 'tuh').",
    esl: "Keep short vowels crisp (/æ/ in sat vs /e/ in set) and separate /v/ (top teeth on bottom lip) from /w/ (rounded lips). Replay each tile until the sound feels easy."
  },
  2: {
    base: "Elephant Echoes: Chant the rhyming ending together like an echo, then swap just the starting sound for faster word decoding.",
    esl: "Clap the rhythm of each rhyming word family to build smooth English cadence instead of memorizing spellings by rote."
  },
  3: {
    base: "Monkey Morphs: Peel off the prefix or suffix first, read the root word, and snap the pieces back together.",
    esl: "Knowing common affixes like un-, re-, -ing, and -ed unlocks hundreds of new English words quickly in reading, school, and everyday speech."
  },
  4: {
    base: "Peacock Pitches: Spot the vowel team or silent-e BEFORE reading. Ask: 'Is this vowel short, long, or changed by an R?'",
    esl: "Place the tongue tip gently between the teeth for /th/ (this/thin). Note that English accents vary on 'r' after vowels (rhotic vs non-rhotic)—the spelling stays the same."
  },
  5: {
    base: "Panda Puzzles: Cover half of a long word to spy a smaller familiar word hiding inside, then blend both chunks.",
    esl: "Breaking multi-syllable words into smaller chunks removes overwhelm and improves pronunciation stress naturally."
  },
  6: {
    base: "Dragon Decisions: Choose WHICH animal strategy unlocks a tricky word, then say why it worked.",
    esl: "Read each passage twice: first slowly for accuracy, then smoothly with natural rhythm and expression."
  }
};

var RAW_LESSONS = [
  [1,1,"Short /a/ Sound Tapping",["s","a","t","p"],["sat","pat","tap","sap","at","as"],"Pat sat at a tap."],
  [2,1,"Building with /m/ & /n/",["m","n","a","t"],["mat","man","pan","nap","tan","am"],"Sam taps a pan on a mat."],
  [3,1,"Short /i/ Introduction",["i","p","t","s"],["sit","pit","tip","sip","pin","tin"],"Tim sits at a tin pit."],
  [4,1,"Blending /i/ with /n/ & /d/",["i","n","m","d"],["dim","rim","din","fin","kid","did"],"The kid did a quick dip."],
  [5,1,"Short /o/ Sound Tapping",["o","t","p","g"],["pot","top","got","log","dog","hot"],"The dog got a hot pot."],
  [6,1,"Short /o/ with /b/ & /c/",["o","b","c","m"],["cob","mob","bob","cot","dot","not"],"Bob got on the cot."],
  [7,1,"Short /u/ Sound Tapping",["u","b","g","n"],["bug","rug","hug","sun","run","fun"],"A bug can run on the rug."],
  [8,1,"Short /u/ with /c/ & /p/",["u","c","p","t"],["cup","pup","cut","hut","nut","but"],"The pup sat in a hut."],
  [9,1,"Short /e/ Sound Tapping",["e","t","n","p"],["net","pet","ten","pen","bed","red"],"Ten red hens met Ted."],
  [10,1,"Short /e/ Mastery Review",["e","g","l","w"],["leg","beg","web","wet","get","set"],"Meg got a wet red web."],
  [11,1,"Digraph sh (Tiger Blend)",["sh","i","p","e"],["ship","shop","shed","fish","dish","wish"],"She shut the shop by the ship."],
  [12,1,"Digraph ch (Tiger Blend)",["ch","i","p","a"],["chip","chin","chat","chop","lunch","bench"],"Chad had lunch on the bench."],
  [13,1,"Digraph th (Soft & Voiced)",["th","i","n","e"],["thin","path","bath","this","that","with"],"Both kids ran on this path."],
  [14,1,"Digraph wh, ph & ck",["wh","ck","ph"],["when","what","duck","luck","sock","graph"],"The duck sat back on the rock."],
  [15,1,"L-Blends: bl, cl, fl, pl",["bl","cl","fl","pl"],["black","clap","flag","plan","sled","slip"],"Clap for the black flag plan."],
  [16,1,"R-Blends: br, cr, dr, fr",["br","cr","dr","fr"],["crab","drip","drum","frog","grin","trip"],"The green frog made a fun trip."],
  [17,1,"S-Blends: sk, sm, sn, st",["sk","sm","sn","st"],["skip","snap","snug","spin","spot","stop"],"Skip on the path and stop."],
  [18,1,"Final Blends: -nd, -nt, -st",["-nd","-nt","-st"],["hand","land","tent","mint","best","fast"],"The best tent stands on land."],
  [19,1,"Glued Sounds -ng & -nk",["-ng","-nk"],["ring","sing","song","bank","pink","sink"],"Sing a song by the pink tank."],
  [20,1,"Tiger Tones Mastery Check",["CVC","blends"],["cat","bed","ship","frog","lamp","ring"],"The frog jumped near the red lamp."],
  [21,2,"-at Echo Family",["-at","c","h","m","r"],["cat","hat","mat","rat","bat","sat"],"The fat cat sat on a flat mat."],
  [22,2,"-an Echo Family",["-an","c","f","m","p"],["can","fan","man","pan","ran","van"],"Dan ran to the man in the van."],
  [23,2,"-ap & -ag Families",["-ap","-ag"],["cap","map","nap","bag","tag","wag"],"Tap the map and grab the bag."],
  [24,2,"-ad & -am Families",["-ad","-am"],["dad","had","pad","ham","jam","Sam"],"Sam had jam with his dad."],
  [25,2,"-et Echo Family",["-et","g","j","n","p"],["get","jet","net","pet","wet","vet"],"Let the pet get in the jet."],
  [26,2,"-en & -ed Families",["-en","-ed"],["hen","men","pen","bed","fed","red"],"Ten men fed the red hen."],
  [27,2,"-in Echo Family",["-in","b","f","p","w"],["bin","fin","pin","win","tin","grin"],"Drop the tin pin in the bin."],
  [28,2,"-ig & -ip Families",["-ig","-ip"],["big","dig","pig","dip","lip","zip"],"The big pig can zip the bag."],
  [29,2,"-it & -ick Families",["-it","-ick"],["fit","hit","sit","kick","lick","pick"],"Sit down and pick your kit."],
  [30,2,"-ot & -op Families",["-ot","-op"],["cot","hot","pot","hop","mop","top"],"Hop to the top with the mop."],
  [31,2,"-og & -ock Families",["-og","-ock"],["dog","fog","jog","lock","rock","sock"],"The dog jogs past a big rock."],
  [32,2,"-ug & -un Families",["-ug","-un"],["bug","hug","rug","fun","run","sun"],"A snug bug runs in the sun."],
  [33,2,"-ut & -ub Families",["-ut","-ub"],["cut","hut","nut","cub","rub","tub"],"The cub sits in the warm tub."],
  [34,2,"-all & -ell Echoes",["-all","-ell"],["ball","call","tall","bell","sell","well"],"Call Jill to ring the tall bell."],
  [35,2,"Elephant Echoes Fluency",["rhyme","echo"],["hat","pen","pig","mop","bug","bell"],"The big pig rang the red bell."],
  [36,3,"Peel Off: -s & -es Plurals",["-s","-es"],["cats","dogs","boxes","dishes","wishes","buses"],"Three boxes held six red dishes."],
  [37,3,"Peel Off: -ing Action",["-ing"],["jumping","helping","singing","playing","reading","cooking"],"She is jumping and singing outside."],
  [38,3,"Peel Off: -ed Past Tense",["-ed"],["jumped","helped","painted","played","walked","cleaned"],"We painted and cleaned the room."],
  [39,3,"Peel Off: -er (More / Person)",["-er"],["faster","taller","teacher","helper","runner","reader"],"The helper became a faster runner."],
  [40,3,"Peel Off: -est (The Most)",["-est"],["fastest","tallest","biggest","kindest","brightest","oldest"],"The kindest kid gave the biggest smile."],
  [41,3,"Peel Off: Prefix un-",["un-"],["unzip","undo","unhappy","unlock","unpack","unfair"],"Unpack the bag and unlock the door."],
  [42,3,"Peel Off: Prefix re-",["re-"],["reread","rebuild","return","replay","retell","refill"],"Reread the page and rebuild it."],
  [43,3,"Peel Off: Prefix pre-",["pre-"],["preview","preheat","preschool","prepaid","prefix","prepare"],"Prepare the pan and preheat it."],
  [44,3,"Peel Off: Prefix dis-",["dis-"],["dislike","disagree","discover","disconnect","display","distract"],"We will discover a bright display."],
  [45,3,"Peel Off: Prefix mis-",["mis-"],["misread","misspell","misplace","mistake","mismatch","mislead"],"Fix a mistake if you misread."],
  [46,3,"Peel Off: Suffix -ful",["-ful"],["helpful","hopeful","careful","joyful","thankful","colorful"],"Be careful and thankful each day."],
  [47,3,"Peel Off: Suffix -less",["-less"],["careless","fearless","hopeless","helpless","endless","harmless"],"The fearless pup ran endless laps."],
  [48,3,"Peel Off: Suffix -ly",["-ly"],["slowly","quickly","kindly","safely","bravely","happily"],"Walk safely and speak kindly."],
  [49,3,"Peel Off: Suffix -ness",["-ness"],["kindness","darkness","softness","fitness","sadness","wellness"],"Kindness makes our class shine."],
  [50,3,"Peel Off: Suffix -ment",["-ment"],["payment","enjoyment","movement","excitement","apartment","treatment"],"We felt excitement for the trip."],
  [51,3,"Peel Off: Doubling Rule",["double","-ing"],["hopping","running","stopped","clapped","planning","sitting"],"The frog stopped hopping and sat."],
  [52,3,"Peel Off: Drop Silent-e",["drop-e","-ing"],["baking","making","smiling","liked","hoping","riding"],"She was smiling while baking."],
  [53,3,"Peel Off: Change y to i",["y->i","-es"],["babies","cities","stories","happiest","tries","cried"],"We read three happy stories today."],
  [54,3,"Double Affix Challenge",["un-","-ing"],["unhelpful","replaying","unkindly","resetting","disliking","rebuilt"],"They were replaying the game happily."],
  [55,3,"Monkey Morphs Mastery Check",["affix","root"],["unpacked","thankful","rebuilding","slowly","careless","cities"],"She slowly unpacked the thankful note."],
  [56,4,"Silent-e: a_e (Long a)",["a_e"],["cake","make","lake","name","game","tape"],"Kate baked a cake by the lake."],
  [57,4,"Silent-e: i_e (Long i)",["i_e"],["bike","hike","kite","time","five","line"],"Mike likes to ride his bike."],
  [58,4,"Silent-e: o_e & u_e",["o_e","u_e"],["home","bone","hope","cute","cube","tune"],"June hummed a cute tune home."],
  [59,4,"Short vs. Silent-e Flip",["VC/VCe"],["cap","cape","kit","kite","hop","hope"],"Put on a cape and fly your kite."],
  [60,4,"Vowel Alert: ai & ay",["ai","ay"],["rain","train","wait","day","play","stay"],"Wait for the train in the rain."],
  [61,4,"Vowel Alert: ee & ea",["ee","ea"],["see","tree","feet","read","team","leaf"],"Our team reads under the tree."],
  [62,4,"Vowel Alert: oa & ow",["oa","ow"],["boat","coat","road","snow","grow","slow"],"Put on a coat in the snow."],
  [63,4,"Vowel Alert: ie & igh",["ie","igh"],["light","night","high","right","pie","tie"],"The bright light shines at night."],
  [64,4,"Vowel Alert: ue, ui, ew",["ue","ui","ew"],["blue","true","clue","fruit","suit","new"],"The new clue was bright blue."],
  [65,4,"Two Sounds of oo",["oo"],["moon","food","school","book","look","foot"],"I took a good book to school."],
  [66,4,"Y as Long e & Long i",["-y"],["my","fly","sky","happy","sunny","baby"],"The happy baby watched birds fly."],
  [67,4,"Diphthong oi & oy",["oi","oy"],["coin","join","soil","boy","toy","joy"],"The boy found a shiny gold coin."],
  [68,4,"Diphthong ou & ow (/ow/)",["ou","ow"],["out","cloud","house","cow","down","town"],"A cloud drifted over the town."],
  [69,4,"Vowel Team au & aw",["au","aw"],["saw","paw","draw","hawk","launch","pause"],"Pause to watch the hawk soar."],
  [70,4,"Pushy R: ar & or",["ar","or"],["car","park","star","fork","horn","storm"],"A bright star shone after the storm."],
  [71,4,"Pushy R: er, ir, ur",["er","ir","ur"],["fern","bird","girl","first","turn","surf"],"The first bird landed near the fern."],
  [72,4,"Lagging L: -al, -el, -le",["-le","-al"],["table","apple","simple","petal","medal","candle"],"Put the sweet apple on the table."],
  [73,4,"Soft C Alert (ce, ci, cy)",["ce","ci"],["city","face","rice","nice","circle","pencil"],"Draw a nice circle with a pencil."],
  [74,4,"Soft G Alert (ge, gi, gy)",["ge","gi"],["page","cage","giant","magic","gentle","giraffe"],"Turn the page to see the giraffe."],
  [75,4,"Peacock Pitches Mastery Check",["vowel","alert"],["shine","train","storm","circle","giant","school"],"The giant train shined after the storm."],
  [76,5,"I SPY: Simple Compounds",["sun+shine"],["sunshine","football","cupcake","mailbox","raindrop","bedtime"],"The sunshine lit up the mailbox."],
  [77,5,"I SPY: School Compounds",["class+room"],["classroom","notebook","backpack","homework","bookmark","playground"],"My notebook is inside my backpack."],
  [78,5,"I SPY: Nature Compounds",["camp+fire"],["campfire","waterfall","starlight","seashore","sunflower","snowflake"],"We watched snowflakes in the starlight."],
  [79,5,"I SPY: Everyday Compounds",["pan+cake"],["pancake","toothbrush","airplane","popcorn","sidewalk","snowman"],"We ate pancakes before building a snowman."],
  [80,5,"I SPY: Embedded Base Words",["spy"],["playground","carpenter","wonderful","fantastic","remember","together"],"We had a wonderful time together."],
  [81,5,"Syllable Split: VC/CV",["VC/CV"],["rabbit","basket","napkin","sunset","magnet","picnic"],"We packed a basket for the picnic."],
  [82,5,"Syllable Split: Open V/CV",["V/CV"],["tiger","robot","paper","music","open","pilot"],"The pilot played music in the cabin."],
  [83,5,"Syllable Split: Closed VC/V",["VC/V"],["cabin","lemon","wagon","seven","visit","salad"],"We put seven lemons in the wagon."],
  [84,5,"Final Stable -ble, -dle, -tle",["-ble","-dle"],["bubble","puzzle","turtle","bottle","little","middle"],"The little turtle swam in the middle."],
  [85,5,"Silent Letters: kn, wr, mb",["kn","wr","mb"],["knee","know","wrap","write","lamb","comb"],"Write a note before you wrap it."],
  [86,5,"Contractions (-n't, -'s, -'ll)",["contraction"],["can't","don't","it's","we'll","she's","didn't"],"We'll read today so we don't forget."],
  [87,5,"Possessives & Tricky Plurals",["'s"],["Aarav's","dog's","children","people","women","teeth"],"The children read Aarav's new story."],
  [88,5,"Homophones (Sound-Alikes)",["pair/pear"],["see","sea","to","two","right","write"],"Write two sentences by the blue sea."],
  [89,5,"3-Syllable Word Detective",["3-syll"],["butterfly","elephant","tomorrow","remember","umbrella","calendar"],"Tomorrow the elephant sees a butterfly."],
  [90,5,"Panda Puzzles Mastery Check",["I SPY"],["backpack","butterfly","wonderful","remember","sunshine","classroom"],"Remember to bring your wonderful notebook."],
  [91,6,"Select & Defend: Animal Mix 1",["tiger","morph"],["unplugged","jumping","starlight","gentle","teacher","cricket"],"The teacher smiled at the gentle cricket."],
  [92,6,"Select & Defend: Animal Mix 2",["echo","alert"],["preview","brighter","snowstorm","pancake","careful","giraffe"],"A careful giraffe watched the snowstorm."],
  [93,6,"Academic Vocab: Predict & Compare",["inquiry"],["predict","compare","explain","measure","observe","discover"],"Observe the leaves and compare their shapes."],
  [94,6,"Academic Vocab: Science Words",["morph","syll"],["energy","habitat","planet","weather","balance","climate"],"Each planet has a unique climate and weather."],
  [95,6,"Fluency: Smooth Expression",["prosody"],["whisper","excited","curious","suddenly","quietly","proudly"],"She whispered quietly, then smiled proudly."],
  [96,6,"Fluency Passage: Coastal Journey",["fluency","ocean"],["ocean","harbour","island","autumn","golden","breeze"],"Golden waves shimmered in the warm breeze across the island harbour."],
  [97,6,"Fluency Passage: Night Sky",["fluency","alert"],["southern","lights","shimmer","emerald","horizon","wonder"],"Emerald lights shimmered high above the quiet southern horizon."],
  [98,6,"Fluency Passage: Young Inventor",["inquiry","morph"],["inventor","creative","problem","solution","rebuild","achieve"],"Every creative inventor tests an idea, learns, and rebuilds."],
  [99,6,"Comprehensive Strategy Review",["all 6"],["Tiger","Elephant","Monkey","Peacock","Panda","Dragon"],"You now command all six StoryPaws strategies to decode any word!"],
  [100,6,"Graduation: Master Reader!",["100%","mastery"],["confident","fluent","curious","reader","scholar","leader"],"Congratulations! You completed all 100 StoryPaws lessons and are a confident reader!"]
];

function getDistractors(idx, answerWord, targetSounds) {
  var candidates = [];
  for (var step = 1; step <= 24; step++) {
    var neighbor = RAW_LESSONS[(idx + step * 3) % RAW_LESSONS.length];
    var w = neighbor[4][step % neighbor[4].length];
    var low = w.toLowerCase();
    var cleaned = (targetSounds[0] || "").replace(/[^a-z]/gi, "").toLowerCase();
    var sharesPrimary = cleaned.length >= 1 && cleaned.length <= 3 && low.indexOf(cleaned) >= 0;
    if (low !== answerWord.toLowerCase() && !sharesPrimary && candidates.indexOf(w) < 0) {
      candidates.push(w);
    }
    if (candidates.length === 3) break;
  }
  return candidates;
}

function shuffleDeterministic(arr, seed) {
  var out = arr.slice();
  for (var i = out.length - 1; i > 0; i--) {
    var j = (seed * 13 + i * 7) % (i + 1);
    var tmp = out[i]; out[i] = out[j]; out[j] = tmp;
  }
  return out;
}

window.STORYPAWS_LESSONS = RAW_LESSONS.map(function (row, idx) {
  var id = row[0], stage = row[1], title = row[2], sounds = row[3], words = row[4], sentence = row[5];
  var answer = words[0];
  var distractors = getDistractors(idx, answer, sounds);
  var options = shuffleDeterministic([answer].concat(distractors), id);
  var listenAnswer = words[2] || words[0];
  var listenPool = [listenAnswer];
  [words[0], words[4], distractors[0], distractors[1]].forEach(function (w) {
    if (w && listenPool.indexOf(w) < 0 && listenPool.length < 4) listenPool.push(w);
  });
  var listenOptions = shuffleDeterministic(listenPool, id + 5);
  var sentLow = sentence.toLowerCase();
  var storyMatch = words.filter(function (w) { return sentLow.indexOf(w.toLowerCase()) >= 0; })[0] || words[1] || words[0];
  var storyPool = [storyMatch];
  distractors.concat(words).forEach(function (w) {
    if (w && w.toLowerCase() !== storyMatch.toLowerCase() && sentLow.indexOf(w.toLowerCase()) < 0 && storyPool.indexOf(w) < 0 && storyPool.length < 4) {
      storyPool.push(w);
    }
  });
  while (storyPool.length < 4) {
    var fb = distractors[storyPool.length - 1] || words[storyPool.length] || "sun";
    if (storyPool.indexOf(fb) < 0) storyPool.push(fb);
    else break;
  }
  var storyOptions = shuffleDeterministic(storyPool, id + 11);
  var world = window.STORYPAWS_WORLDS.filter(function (s) { return s.id === stage; })[0];
  var tips = STRATEGY_TIPS[stage];
  var quizQuestions = [
    {
      mode: "pattern",
      question: "Which word uses today's " + world.title + " pattern (" + sounds[0] + ")?",
      options: options,
      answer: answer
    },
    {
      mode: "listen",
      question: "Tap Listen, then pick the word you hear.",
      audioWord: listenAnswer,
      options: listenOptions,
      answer: listenAnswer
    },
    {
      mode: "story",
      question: "Which word appears in today's story?",
      options: storyOptions,
      answer: storyMatch
    }
  ];
  return {
    id: id,
    stage: stage,
    strategyName: world.title,
    mascotKey: world.mascotKey,
    title: title,
    sounds: sounds,
    words: words,
    sentence: sentence,
    wordChain: words.slice(0, 3),
    parentTip: tips.base,
    tipESL: tips.esl,
    tipIndia: tips.esl,
    tipOceania: tips.esl,
    challenge: 'Read "' + words.slice(0, 3).join(", ") + '" aloud, then spot which word in the story uses today\'s ' + world.title + ' pattern ("' + sounds[0] + '").',
    quizQuestions: quizQuestions,
    quiz: quizQuestions[0]
  };
});

window.NAES_LESSONS = window.STORYPAWS_LESSONS;
