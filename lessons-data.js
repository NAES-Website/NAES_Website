// =========================================================================
// NAES Complete 100-Lesson Structured Literacy Curriculum (v2)
// Aligned with the Ontario Curriculum & Science of Reading progression.
// Includes real phonics distractors, parent coaching tips & challenge prompts.
// =========================================================================
window.NAES_STAGES = [
  { id: 1, title: "Stage 1: Sound Tapping", range: "Lessons 1–20", ages: "Ages 4–6", desc: "Phonemic awareness, short vowels & CVC decoding" },
  { id: 2, title: "Stage 2: Rhyme Echoes", range: "Lessons 21–40", ages: "Ages 5–6", desc: "Word families, onset-rime & automatic blending" },
  { id: 3, title: "Stage 3: Digraphs & Blends", range: "Lessons 41–60", ages: "Ages 5–7", desc: "Consonant digraphs (sh, ch, th, wh, ck) & blends" },
  { id: 4, title: "Stage 4: Long Vowels & Teams", range: "Lessons 61–80", ages: "Ages 6–8", desc: "Silent-e (VCe), vowel teams & soft c/g rules" },
  { id: 5, title: "Stage 5: Fluency & Mastery", range: "Lessons 81–100", ages: "Ages 7–9", desc: "R-controlled vowels, diphthongs, syllables & fluency" }
];

const STAGE_TIPS = {
  1: "Tap one finger on the table for each sound (e.g., /s/ – /a/ – /t/), then slide your finger across to blend the whole word. Keep vowel sounds short and crisp.",
  2: "Say the word family ending together (e.g., -at) so your child hears the rhyme, then swap just the starting sound to read new words faster.",
  3: "Remind your child that two-letter digraphs (sh, ch, th, ck) make ONE single sound. For blends (bl, st, fr), listen for BOTH consonant sounds.",
  4: "Point to the magic silent-e or vowel team together before reading. Ask: 'Does this vowel say its short sound or its name (long sound)?'",
  5: "Break longer words into chunks (syllables) or spot prefixes/suffixes first. Have your child read the sentence twice—once for accuracy, once with smooth expression."
};

const RAW_LESSONS = [
  [1,1,"Short /a/ Sound Tapping",["s","a","t","p"],["sat","pat","tap","sap","at","as"],"Pat sat at a tap."],
  [2,1,"Building with /m/ & /n/",["m","n","a","t"],["mat","man","pan","nap","tan","am"],"Sam taps a pan on a mat."],
  [3,1,"Short /i/ Introduction",["i","p","t","s"],["sit","pit","tip","sip","pin","tin"],"Tim sits at a tin pit."],
  [4,1,"Blending /i/ with /n/ & /d/",["i","n","m","d"],["dim","rim","din","fin","kid","did"],"The kid did a dip in."],
  [5,1,"Short /o/ Sound Tapping",["o","t","p","g"],["pot","top","got","log","dog","hot"],"The dog got a hot pot."],
  [6,1,"Short /o/ with /b/ & /c/",["o","b","c","m"],["cob","mob","bob","cot","dot","not"],"Bob got on the cot."],
  [7,1,"Short /u/ Sound Tapping",["u","b","g","n"],["bug","rug","hug","sun","run","fun"],"A bug can run on the rug."],
  [8,1,"Short /u/ with /c/ & /p/",["u","c","p","t"],["cup","pup","cut","hut","nut","but"],"The pup sat in a hut."],
  [9,1,"Short /e/ Sound Tapping",["e","t","n","p"],["net","pet","ten","pen","bed","red"],"Ten red hens met Ted."],
  [10,1,"Short /e/ Mastery Review",["e","g","l","w"],["leg","beg","web","wet","get","set"],"Meg got a wet red web."],
  [11,1,"CVC Switch: /a/ vs /i/",["a","i","p","t"],["pat","pit","hat","hit","bag","big"],"Pat hit the big red bag."],
  [12,1,"CVC Switch: /o/ vs /u/",["o","u","b","g"],["bog","bug","cot","cut","hot","hut"],"A bug sat in the hot hut."],
  [13,1,"CVC Switch: /e/ vs /i/",["e","i","p","n"],["pen","pin","ten","tin","pet","pit"],"Ben put a pin by the pen."],
  [14,1,"Voiced /g/ & /d/ Endings",["g","d","a","o"],["tag","rag","dad","pad","nod","rod"],"Dad had a tag on the bag."],
  [15,1,"Unvoiced /p/ & /t/ Endings",["p","t","u","o"],["cup","pup","mop","hop","nut","dot"],"Hop to the top and get a cup."],
  [16,1,"Liquid /l/ & /r/ Starts",["l","r","a","i"],["lap","lip","lid","rip","run","red"],"Rip the lid and run a lap."],
  [17,1,"Soft /f/ & /v/ Sounds",["f","v","a","e"],["fan","fin","fun","van","vet","vat"],"The vet can fix a fan in the van."],
  [18,1,"Consonant /j/ & /k/ Starts",["j","k","o","i"],["jam","jet","jog","kit","kid","kin"],"The kid got jam in the jet."],
  [19,1,"Sounds /w/, /y/ & /z/",["w","y","z","i"],["win","wig","yak","yes","zip","zap"],"Yes, the yak can win the zip."],
  [20,1,"Stage 1 Full CVC Check",["a","e","i","o","u"],["cat","bed","pig","box","cup","map"],"The cat on the bed has a red cup."],
  [21,2,"-at Word Family",["-at","c","h","m","r"],["cat","hat","mat","rat","bat","sat"],"The fat cat sat on a flat mat."],
  [22,2,"-an Word Family",["-an","c","f","m","p"],["can","fan","man","pan","ran","van"],"Dan ran to the man in the van."],
  [23,2,"-ap Word Family",["-ap","c","m","n","t"],["cap","map","nap","tap","lap","gap"],"Tap the map and take a nap."],
  [24,2,"-ag Word Family",["-ag","b","r","t","w"],["bag","rag","tag","wag","sag","nag"],"The dog can wag by the big bag."],
  [25,2,"-ad Word Family",["-ad","b","d","h","s"],["bad","dad","had","sad","mad","pad"],"Dad had a red pad for the lad."],
  [26,2,"-am Word Family",["-am","h","j","r","y"],["ham","jam","ram","yam","dam","Sam"],"Sam had ham and jam."],
  [27,2,"-et Word Family",["-et","g","j","n","p"],["get","jet","net","pet","wet","vet"],"Let the pet get in the jet."],
  [28,2,"-en Word Family",["-en","h","m","p","t"],["hen","men","pen","ten","Ben","den"],"Ten men saw the red hen."],
  [29,2,"-ed Word Family",["-ed","b","f","l","r"],["bed","fed","led","red","Ted","wed"],"Ted fed the cat on the red bed."],
  [30,2,"-in Word Family",["-in","b","f","p","w"],["bin","fin","pin","win","tin","sin"],"Put the tin fin in the bin."],
  [31,2,"-ig Word Family",["-ig","b","d","f","p"],["big","dig","fig","pig","wig","rig"],"The big pig wore a funny wig."],
  [32,2,"-ip Word Family",["-ip","d","h","l","z"],["dip","hip","lip","zip","rip","tip"],"Zip the bag and dip the chip."],
  [33,2,"-it Word Family",["-it","b","f","h","s"],["bit","fit","hit","sit","kit","lit"],"Sit with the kit to make it fit."],
  [34,2,"-ot Word Family",["-ot","c","d","h","p"],["cot","dot","hot","pot","not","lot"],"The pot on the cot is not hot."],
  [35,2,"-op Word Family",["-op","h","m","p","t"],["hop","mop","pop","top","cop","bop"],"Hop to the top with a mop."],
  [36,2,"-og Word Family",["-og","d","f","h","l"],["dog","fog","hog","log","jog","bog"],"The dog and hog jog in the fog."],
  [37,2,"-ug Word Family",["-ug","b","h","j","r"],["bug","hug","jug","rug","mug","tug"],"A snug bug hid under the rug."],
  [38,2,"-un Word Family",["-un","b","f","r","s"],["bun","fun","run","sun","pun","nun"],"Run in the sun and have fun."],
  [39,2,"-ut & -ub Families",["-ut","-ub","c","n","r","t"],["cut","hut","nut","rub","tub","cub"],"The cub sat in the tub by the hut."],
  [40,2,"Stage 2 Rhyme Fluency",["-at","-en","-ig","-op","-ug"],["hat","ten","pig","mop","rug","sun"],"Ten big pigs ran in the warm sun."],
  [41,3,"Digraph sh (Start)",["sh","i","p","e"],["ship","shop","shed","shell","shut","shin"],"She shut the shop near the ship."],
  [42,3,"Digraph sh (End)",["sh","f","i","d"],["fish","dish","wish","rush","cash","mash"],"I wish for a fresh dish of fish."],
  [43,3,"Digraph ch (Start)",["ch","i","p","a"],["chip","chin","chat","chop","chess","check"],"Chad had a chat and a chip."],
  [44,3,"Digraph ch (End)",["ch","r","i","m"],["rich","much","such","lunch","bench","pinch"],"We had lunch on the park bench."],
  [45,3,"Digraph th (Soft)",["th","i","n","a"],["thin","math","bath","path","moth","both"],"Both kids ran on the long path."],
  [46,3,"Digraph th (Voiced)",["th","e","i","s"],["this","that","them","then","with","than"],"This box is bigger than that one."],
  [47,3,"Digraph wh & ph",["wh","ph","i","e"],["when","what","whip","graph","phone","photo"],"When will you check the graph?"],
  [48,3,"Digraph ck Ending",["ck","d","u","l"],["duck","luck","sock","lock","rock","back"],"The duck sat back on a big rock."],
  [49,3,"FLOSS Rule (-ff,-ll,-ss,-zz)",["ff","ll","ss","zz"],["bell","hill","miss","buzz","puff","kiss"],"Jill ran up the hill to ring the bell."],
  [50,3,"Glued Sound -ng",["-ang","-ing","-ong","-ung"],["ring","sing","song","long","bang","hung"],"Sing a long song as the bell rings."],
  [51,3,"Glued Sound -nk",["-ank","-ink","-onk","-unk"],["bank","tank","pink","sink","honk","bunk"],"The pink fish swam in the big tank."],
  [52,3,"L-Blends: bl & cl",["bl","cl","a","i"],["black","blob","clap","clip","club","clam"],"Clap for the fast black club."],
  [53,3,"L-Blends: fl, gl, pl, sl",["fl","gl","pl","sl"],["flag","glad","plan","sled","slip","plum"],"We plan to slide on the sled."],
  [54,3,"R-Blends: br, cr, dr",["br","cr","dr"],["brag","crab","drip","drop","drum","crib"],"The crab will drop by the drum."],
  [55,3,"R-Blends: fr, gr, pr, tr",["fr","gr","pr","tr"],["frog","grin","trip","trap","trim","grip"],"The green frog made a fun trip."],
  [56,3,"S-Blends: sc, sk, sm, sn",["sc","sk","sm","sn"],["scan","skip","skin","smell","snap","snug"],"Skip on the path and snap a twig."],
  [57,3,"S-Blends: sp, st, sw",["sp","st","sw"],["spin","spot","stop","step","swim","swan"],"Stop and watch the white swan swim."],
  [58,3,"Final Blends: -nd, -nt, -st",["-nd","-nt","-st"],["hand","land","tent","mint","best","fast"],"The best tent stands on flat land."],
  [59,3,"Final Blends: -mp, -lt, -ft",["-mp","-lt","-ft"],["camp","jump","lamp","belt","melt","lift"],"Jump by the lamp at summer camp."],
  [60,3,"Stage 3 Digraph & Blend Check",["sh","ch","th","bl","st"],["shell","chest","think","blend","stamp"],"Think before you stamp the chest."],
  [61,4,"Silent-e: a_e (Long a)",["a_e","c","k","m"],["cake","make","lake","name","game","tape"],"Kate can bake a cake by the lake."],
  [62,4,"Silent-e: i_e (Long i)",["i_e","b","k","r"],["bike","hike","kite","time","five","line"],"Mike likes to ride his bike at five."],
  [63,4,"Silent-e: o_e (Long o)",["o_e","h","m","n"],["home","bone","cone","hope","note","rope"],"We hope to bring the dog bone home."],
  [64,4,"Silent-e: u_e (Long u)",["u_e","c","t","r"],["cute","cube","mule","rule","tune","tube"],"June hummed a cute tune on the tube."],
  [65,4,"Silent-e: e_e & Mixed VCe",["e_e","a_e","i_e"],["Pete","here","these","bake","bike","home"],"Pete rode his bike back home."],
  [66,4,"Short vs. Silent-e Flip",["a/a_e","i/i_e","o/o_e"],["cap","cape","kit","kite","hop","hope"],"Put on a cape and fly your kite."],
  [67,4,"Vowel Team ai (Middle)",["ai","r","n","t"],["rain","train","mail","tail","wait","paint"],"Wait for the train in the soft rain."],
  [68,4,"Vowel Team ay (End)",["ay","p","l","d"],["day","play","stay","way","may","tray"],"We may stay and play all day."],
  [69,4,"Vowel Team ee",["ee","s","t","r"],["see","tree","feet","keep","deep","sleep"],"Keep your feet warm under the tree."],
  [70,4,"Vowel Team ea",["ea","r","d","t"],["read","team","leaf","seat","meal","clean"],"Our team likes to read after a meal."],
  [71,4,"Vowel Team oa",["oa","b","t","c"],["boat","coat","road","goat","soap","toast"],"Put on a coat and ride the boat."],
  [72,4,"Vowel Team ow (Long o)",["ow","s","n","g"],["snow","grow","show","slow","blow","yellow"],"Slow down when the white snow blows."],
  [73,4,"Vowel Team ie & igh",["igh","ie","l","t"],["light","night","high","right","pie","tie"],"The bright light shines at night."],
  [74,4,"Y as Long e & Long i",["-y","e","i"],["my","fly","sky","happy","sunny","baby"],"The happy baby saw a bird fly."],
  [75,4,"Vowel Team ue, ui, ew",["ue","ui","ew"],["blue","true","clue","fruit","suit","new"],"The new clue was hidden in blue."],
  [76,4,"Soft c & Soft g",["ce","ci","ge","gi"],["city","face","rice","page","cage","giant"],"Read the page about the giant city."],
  [77,4,"Silent Letters: kn, wr, mb",["kn","wr","mb"],["knee","know","wrap","write","lamb","comb"],"Write a note to wrap the gift."],
  [78,4,"Double Vowel Choice: ee/ea",["ee","ea","review"],["seed","read","green","beam","meet","team"],"Meet the green team by the stream."],
  [79,4,"Double Vowel Choice: ai/ay/a_e",["ai","ay","a_e"],["rail","gray","safe","snail","clay","wave"],"The snail moved safely on the clay."],
  [80,4,"Stage 4 Long Vowel Mastery",["VCe","ai","ee","oa","igh"],["shine","train","fleet","coach","sight"],"The bright train stayed in clear sight."],
  [81,5,"R-Controlled: ar",["ar","c","p","s"],["car","far","park","star","farm","smart"],"The smart star student walked to the park."],
  [82,5,"R-Controlled: or",["or","c","f","h"],["for","fork","horn","corn","born","storm"],"We heard the horn before the storm."],
  [83,5,"R-Controlled: er",["er","h","t","p"],["her","fern","term","verb","perk","never"],"Never forget to water the green fern."],
  [84,5,"R-Controlled: ir",["ir","b","d","g"],["bird","girl","dirt","stir","firm","first"],"The first bird landed in the soft dirt."],
  [85,5,"R-Controlled: ur",["ur","t","n","b"],["turn","burn","hurt","curl","surf","purse"],"Take a quick turn on the blue surf."],
  [86,5,"Diphthong oi & oy",["oi","oy"],["coin","join","soil","boy","toy","joy"],"The boy felt joy finding a gold coin."],
  [87,5,"Diphthong ou",["ou","o","u"],["out","loud","cloud","house","mouse","round"],"A little mouse ran around the house."],
  [88,5,"Diphthong ow (/ow/)",["ow","c","n","t"],["cow","now","down","town","brown","crown"],"The brown cow walked down to town."],
  [89,5,"Vowel Team au & aw",["au","aw"],["saw","paw","draw","hawk","launch","pause"],"Pause and watch the hawk glide high."],
  [90,5,"Two Sounds of oo",["oo","long","short"],["moon","book","look","foot","food","school"],"I took a good book to school."],
  [91,5,"Closed + Closed Syllables",["VC/CV","2-syllable"],["rabbit","basket","napkin","sunset","magnet","picnic"],"We packed a basket for the sunset picnic."],
  [92,5,"Open Syllables (V/CV)",["V/CV","long vowel"],["tiger","robot","paper","music","open","pilot"],"The pilot read paper maps with music."],
  [93,5,"Final Stable -ble, -dle, -ple",["-ble","-dle","-ple"],["table","candle","apple","simple","bubble","puzzle"],"Put the sweet apple on the wooden table."],
  [94,5,"Prefixes: un- & re-",["un-","re-"],["unzip","undo","unhappy","reread","rebuild","return"],"Reread the page and rebuild the puzzle."],
  [95,5,"Suffixes: -ing & -ed",["-ing","-ed"],["jumping","helping","painted","walked","smiling","played"],"She smiled while jumping and helping out."],
  [96,5,"Suffixes: -ful & -less",["-ful","-less"],["helpful","hopeful","careful","careless","fearless","joyful"],"Be careful and stay hopeful every day."],
  [97,5,"Compound Words",["word+word"],["sunshine","football","backpack","cupcake","classroom","notebook"],"I put my notebook inside my backpack."],
  [98,5,"Contractions",["'s","'t","'ll"],["can't","don't","it's","we'll","she's","didn't"],"We'll read today so we don't forget."],
  [99,5,"Fluency Passage: Canada",["fluency","expression"],["Canada","forest","river","winter","reading","proud"],"From quiet forests to bright city libraries, strong readers feel proud everywhere."],
  [100,5,"Graduation: Master Reader!",["100%","fluency","celebrate"],["confident","fluent","curious","achieve","leader","reader"],"Congratulations! You completed all 100 NAES Structured Literacy lessons and are a confident reader!"]
];

function getDistractors(idx, answerWord, targetSounds) {
  const candidates = [];
  for (let step = 1; step <= 18; step++) {
    const neighbor = RAW_LESSONS[(idx + step * 3) % RAW_LESSONS.length];
    const w = neighbor[4][step % neighbor[4].length];
    const low = w.toLowerCase();
    const sharesPrimary = targetSounds[0] && targetSounds[0].length <= 3 && low.includes(targetSounds[0].replace(/[^a-z]/gi, "").toLowerCase());
    if (low !== answerWord.toLowerCase() && !sharesPrimary && !candidates.includes(w)) {
      candidates.push(w);
    }
    if (candidates.length === 3) break;
  }
  return candidates;
}

window.NAES_LESSONS = RAW_LESSONS.map(([id, stage, title, sounds, words, sentence], idx) => {
  const answer = words[0];
  const distractors = getDistractors(idx, answer, sounds);
  const options = [answer, ...distractors];
  // Deterministic shuffle per lesson ID so the right answer isn't always first
  for (let i = options.length - 1; i > 0; i--) {
    const j = (id * 13 + i * 7) % (i + 1);
    const tmp = options[i]; options[i] = options[j]; options[j] = tmp;
  }
  return {
    id, stage, title, sounds, words, sentence,
    parentTip: STAGE_TIPS[stage],
    challenge: `Ask your child to read "${words.slice(0, 3).join(", ")}" out loud, then point to a word in the sentence that uses "${sounds[0]}".`,
    quiz: {
      question: `Tap the word that matches Lesson ${id}'s target sound (${sounds[0]}):`,
      options,
      answer
    }
  };
});
