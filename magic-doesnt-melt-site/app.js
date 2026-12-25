(() => {
  "use strict";

  function resolveImgElSrc(el) {
    if (!el) return "";
    const attr = el.getAttribute("src");
    if (attr && attr.startsWith("data:")) return attr;
    return el.currentSrc || el.src || attr || "";
  }

  function getCoverSrc() {
    return resolveImgElSrc(document.getElementById("cover-art-img"));
  }

  function getSpreadImageSrc(id) {
    return resolveImgElSrc(document.getElementById(`plate-src-${id}`));
  }

  const SPREADS = [
    {
      id: 1,
      roman: "I",
      title: "The Tuesday the Pole Wobbled",
      caption: "North Village · Tuesday Morning",
      alt: "Paper-cut shadowbox scene outside Santa’s log cabin: Santa in red plaid flannel and suspenders holds a milk bottle as his left boot splashes into a muddy puddle, Pip stands on a low step tapping a wooden wedge into the muddy base of the leaning North Pole, and Comet sniffs a stack of rough curved cedar planks beside the sleigh.",
      motePalette: ["#9be2bd", "#f2d68f", "#d8ecff"],
      paragraphs: [
        "The trouble did not arrive with a blizzard or jingling bells. It arrived on a Tuesday morning in December, when Santa stepped out for the milk and his left boot went <em>SQUELCH</em>.",
        "Now, if you have never sunk ankle-deep into a squishy, boot-gobbling puddle in the far north, it is a very rude shock. Behind Santa, his huge fur coat slumped over a chair like a grumpy red bear. Out in the yard, the striped North Pole was doing a silly wobble to the left.",
        "“Hold still!” yelped Pip from a low step, hammering a wooden wedge into the mud. “The handbook has <em>perma</em> right in the name!”",
        "Beside the sleigh, Comet sniffed a stack of curved cedar planks leaning against the cabin wall, then blinked down at the puddle. The green northern lights were wiggling right at hoof height, as if the sky had leaned down to inspect the mess. Something very peculiar was going on, and it called for hot cocoa at once."
      ],
      slip: {
        style: "kraft-tag",
        stamp: "GROUNDS NOTE · DEC 15",
        type: "prose",
        body: "North Pole tilt: 12 degrees left and gaining fast. Propped up with one cedar wedge, two brass nails, and Pip’s luckiest knot. Emergency boot-drying rack moved inside the front door."
      }
    },
    {
      id: 2,
      roman: "II",
      title: "Cocoa, Maps, and Perma…squish?",
      caption: "The Workshop · Lantern Light",
      alt: "Cosy layered paper-cut workshop interior: Santa and three elves gather around sea charts held down by brass weights and half-eaten biscuits alongside steaming cocoa mugs and sticky cinnamon buns, Barnaby taps an upright brass barometer, and an apprentice drops river pebbles into a velvet pouch beside a nearly empty coal bin.",
      motePalette: ["#f7cc78", "#e5a35c", "#a7c6d9"],
      paragraphs: [
        "Five minutes later, the workshop smelled of steaming hot cocoa and sticky cinnamon buns. Elves scrambled across a huge table buried in curling sea maps, held down with brass weights and half-eaten biscuits.",
        "Somebody (no one confessed, though the Head Elf had a suspicious grey smudge on her nose) had tucked a tiny, polite question mark in pencil beside <em>Permafrost</em> in the Workshop Almanac. “Frozen solid all year,” indeed. Calling it “unprecedented” was strictly off-limits; the workshop had heard that word quite enough already.",
        "Barnaby tapped his brass weather-clock while December rain rattled the window. Over in the corner, the Coal Department was down to one whistling apprentice dropping smooth river pebbles into a velvet bag. Coal, the elves had finally agreed, was strictly for old stories: burning it wrapped the Earth in an invisible wool blanket it didn’t ask for.",
        "Santa rolled up his plaid sleeves, eyes twinkling behind his round glasses. “Right then, everyone!” he said. “If winter is changing its tune, we’d better learn the steps. Let’s go ask the experts.”"
      ],
      slip: {
        style: "ledger-page",
        stamp: "WORKSHOP MORNING NOTES",
        type: "list",
        items: [
          "Cocoa kettle: humming happily (extra cinnamon)",
          "Almanac update: added one polite “?” in pencil. Perma…squish?",
          "Coal bin: retired in favour of very handsome river pebbles",
          "Official rule: anyone who says “unprecedented” buys the next batch of buns"
        ]
      }
    },
    {
      id: 3,
      roman: "III",
      title: "Splashing Through Puddles",
      caption: "North Cove · Starlight",
      alt: "Paper-cut starry night Arctic cove under emerald northern lights: Santa in yellow rain boots holds a thermos and clipboard as droplets splash toward his spectacles, reindeer splash happily in turquoise water with a folded white paper sailboat balanced between Vixen’s antlers, and young Rudolph giggles at his glowing red nose reflected in the ripples.",
      motePalette: ["#89e0da", "#f4a395", "#cde8f6"],
      paragraphs: [
        "Santa pulled on his brightest yellow rain boots, grabbed a thermos of hot cocoa, and marched down to the cove.",
        "What a racket greeted him! The whole reindeer team was splashing through the shallows at top speed like giant, happy, antlered ducks. Dasher kicked up roaring silver fountains. Vixen marched proudly along with a folded paper sailboat balanced right between her antlers. Young Rudolph stood belly-deep in the turquoise ripples, giggling at his own glowing red nose wobbling back at him in the tide.",
        "“People always forget,” Santa smiled, tapping his clipboard, “that reindeer have been swimming across wide northern bays for ten thousand years.”",
        "Just then, Blitzen trotted up and shook half the icy cove straight across Santa’s spectacles. Then he gave a grand, dripping snort, which clearly meant: <em>Stop fussing, Boss! Fit the sleigh with boat-skis and let’s go!</em>"
      ],
      slip: {
        style: "damp-memo",
        stamp: "BARN & COVE · TEAM NOTE",
        type: "prose",
        body: "Antlers: 100% waterproof. Hooves: Olympic-level splashers. P.S. from Blitzen: we love a good swim, Boss, as long as our wild reindeer cousins can still reach their winter lichen under soft snow!"
      }
    },
    {
      id: 4,
      roman: "IV",
      title: "Boat-Skis for the Sleigh",
      caption: "Sleigh Barn · Dec 23",
      alt: "Lantern-lit paper-cut sleigh barn: two elves wearing round brass goggles fasten curved cedar boat-skis beneath the sleigh’s runners while Santa smiles beside a lightweight red raincoat with neat white cuffs, and two reindeer peek over the half-open barn door with damp starry pines and emerald northern lights outside.",
      motePalette: ["#f7cf86", "#e6a86e", "#95d3b7"],
      paragraphs: [
        "For eight busy days, the sleigh barn smelled of fresh cedar and hummed with saws and hammers. Elves in brass goggles planed and bolted while golden wood curls rained onto everybody’s noses. Whenever they hit a tricky screw, they belted out their building song:",
        {
          verse: [
            "Saw the cedar! Twist the screw!",
            "Give the sleigh a shiny shoe!",
            "Snow or puddle, bay or breeze,",
            "Off we skim on wooden skis!"
          ]
        },
        "Up on sturdy wooden stands, the old sleigh gained a pair of curved cedar boat-skis, sleek as twin canoes, bolted tight beneath its runners. Across the room, the tailors held up a light, swishy red raincoat with fluffy white cuffs. “Purely for flair,” winked the head seamstress. “Say goodbye to that heavy woolly-wallop of a fur coat. Try tiptoeing across a warm December rooftop in a mountain of velvet, and you’ll puff like a boiled walrus!”",
        "At the half-open barn door, two nosy reindeer poked their wet whiskers over the latch and nodded. Half boat, half bird. Santa patted the gleaming cedar and beamed."
      ],
      slip: {
        style: "blueprint",
        stamp: "SLEIGH BARN SKETCH · NEW EDITION",
        type: "list",
        items: [
          "Boat-Skis: Twin curved cedar skis (glide on snow, puddles, or moonlit bays)",
          "New Coat: Swishy red raincoat (zero velvet overheating)",
          "Delivery Kit: Fits brick chimneys, attic skylights, and brand-new heat pumps"
        ]
      }
    },
    {
      id: 5,
      roman: "V",
      title: "The Midnight Splash-Off",
      caption: "Arctic Cove · Christmas Eve",
      alt: "Christmas Eve paper-cut diorama: Santa in his lightweight red raincoat guides the sleigh on twin curved cedar boat-skis off glassy open Arctic water framed by damp mossy rocky banks, kicking up silver spray as harnessed reindeer led by Rudolph soar under a bright full moon and emerald aurora sky while elves raise lanterns and a stopwatch on the pier.",
      motePalette: ["#7fe4be", "#f8d483", "#cce9ff"],
      paragraphs: [
        "Christmas Eve arrived without a single snowbank along the shore. Instead, the cove lay smooth as a giant mirror, reflecting bright green ribbons of northern lights and a few bobbing chunks of ice.",
        "Along the wooden pier, rows of elves raised glowing paper lanterns, bobbing excitedly like fireflies in woolly hats. Santa wedged the bulging toy sack tight behind his seat, adjusted his spectacles, and gave Rudolph’s bright red nose a cheeky wink.",
        "“Ready, you merry scamps?” he called, grinning. “Let’s try the new dance. One, two, SPLASH!”",
        "A thunder of hooves drummed across the dark water. The twin cedar boat-skis hit the tide with a glorious <em>WHOOSH</em>, flinging up two towering wings of silver spray. The instant the green sky touched every drop, the splashes burst into sparkling star-fizzles! Up shot the sleigh into the midnight blue. On the pier, Barnaby clicked his stopwatch and cheered. “Even bouncier than snow!”"
      ],
      slip: {
        style: "launch-ticket",
        stamp: "PIER LAUNCH TICKET · DEC 24, 23:58",
        type: "prose",
        badge: "AIRBORNE",
        body: "Launch time: 0.4 seconds ahead of last year’s snow takeoff. Splash score: ten out of ten. Note to Dockmaster: bring extra fluffy towels and hot gingerbread for the morning landing."
      }
    },
    {
      id: 6,
      roman: "VI",
      title: "The Whirligig Wind",
      caption: "High Above the Clouds",
      alt: "Aerial paper-cut diorama among golden looping wind clouds and emerald aurora: three harnessed reindeer led by glowing-nosed Rudolph pull Santa’s sleigh forward while Santa in his lightweight red raincoat laughs with bare white hair catching his flying red hat mid-air, and a wide-eyed puzzled pelican flaps nearby dropping a silver fish.",
      motePalette: ["#f7cb88", "#b9daf7", "#f29d8d"],
      paragraphs: [
        "High above the clouds, even the wind was acting like a mischievous puppy.",
        "In most winters, the high midnight wind wove in gentle loops across the sky. Tonight it was a wild whirligig wind, tossing mild breezes north and lobbing snowballs at sunny coasts! One sudden gust whipped Santa’s hat right off his head. The next spun a parcel past a very puzzled pelican, who flapped so hard he dropped his fish supper.",
        "Santa snatched his hat mid-air with a whoop and leaned into the spin while the reindeer surfed the gusts. Up front, Rudolph turned his red nose from a cosy glow to a bright red beam, slicing a calm lane straight through the mist. Right on the dashboard, the elves had painted the golden rule:",
        {
          verse: [
            "If the wind goes zig-a-zag,",
            "Don’t you grumble, don’t you drag!",
            "Tip your hat and tuck your toes,",
            "Follow Rudolph’s bright red nose!"
          ]
        }
      ],
      slip: {
        style: "airmail-strip",
        stamp: "SKY ROUTE · TONIGHT’S BREEZE",
        type: "prose",
        body: "Wavy jet stream in full mischief mode (scientists are still studying why some winter loops swing extra wild!). Expect surprise flurries near Shimla and Tokyo, warm rain up north, and one pelican hunting for his dinner."
      }
    },
    {
      id: 7,
      roman: "VII",
      title: "The Great Midnight Mix-Up",
      caption: "Halfway Across the World",
      alt: "Panoramic bird’s-eye paper-cut night landscape under the silhouette of Santa’s sleigh: painted coastal cottages on wooden stilts above high tide, flat-roofed city terraces strung with fairy lights, clotheslines, water tanks, and solar panels, a wonky green moss-and-twig snowman on a lawn, and two kids building a desert snowman beneath sleet-dusted red cliffs.",
      motePalette: ["#99e2bf", "#f8d489", "#d5e8fa"],
      paragraphs: [
        "Down below the swooping sleigh, the world looked like someone had shaken up a giant box of postcards and dumped them out in a higgledy-wiggledy heap.",
        "Along a glassy bay, painted cottages stood on tall wooden stilts above the high tide, their porch lamps glowing warmly. Further on, flat city rooftops strung with fairy lights, clotheslines, and water tanks glinted with rows of dark-blue solar panels. Up north, green December lawns showed off a wonky snowman made of moss, twigs, and plenty of hope. And out by a warm red desert, a rare dusting of silver sleet had lured two wide-eyed kids straight past bedtime, sneaky as kittens after cream, to build the happiest desert snowman in history!",
        "Santa leaned over the polished rail, grinning beneath his whiskers. The seasons had got themselves properly muddled. Yet in window after window, the lamps glowed gold, and families were wide awake with cheer."
      ],
      slip: {
        style: "parchment-dispatch",
        stamp: "MIDNIGHT POSTCARD · EN ROUTE",
        type: "prose",
        body: "Stilt-porch views: splendid. Moss-and-twig lawn snowmen currently outnumber snowy ones fourteen to one. Glossy solar panels winking across warm city terraces like rows of giant chocolate bars. Watch the clotheslines!"
      }
    },
    {
      id: 8,
      roman: "VIII",
      title: "Mind the Panels, Please",
      caption: "One Quiet Rooftop · 3:14 AM",
      alt: "Intimate paper-cut rooftop scene under emerald aurora with no chimney anywhere: Santa kneels in his lighter red raincoat holding a parcel beside an open attic skylight tied with a bright red ribbon, smiling at gingerbread stars, oat milk, a carrot, and a folded note while Rudolph glows from the ridge and the sleigh rests inches from glossy dark-blue solar panels.",
      motePalette: ["#f7b589", "#97dfbe", "#fce29d"],
      paragraphs: [
        "At 3:14 in the morning, the sleigh drifted down quiet as a barn owl in wool socks onto a damp shingled roof lined with glossy dark-blue solar panels. A slick shingle sent the boat-skis into a wild <em>SKIIIID</em> straight toward the glass! Rudolph flashed his nose like a brake light, every hoof dug in with a <em>SQUEAK-STOP</em>, and the skis froze one carrot’s width from the panels. “Phew!” whispered Santa. “Not a single smudge!”",
        "There was no chimney here, only a warm attic skylight propped open just a crack, with a bright red ribbon tied cheerfully to the latch. Santa slipped a parcel gently inside, then spotted a little wooden tray on the sill.",
        "Beside two plump gingerbread stars and a crunchy orange carrot sat a tall glass of oat milk and a folded square of school paper in wobbly blue pencil. Rudolph leaned his glowing red nose over the roof ridge so Santa could read every word. As Santa tucked that note safely into his pocket, a warm, happy spark jumped straight into his chest."
      ],
      slip: {
        style: "school-note",
        stamp: "FOR SANTA + REINDEER",
        type: "prose",
        body: "“Dear Santa, We left oat milk (my parents say it’s gentler on the sky) and a crunchy carrot. Also my dad put solar panels on the roof, so please mind your runners! Merry Christmas! Love, Leo (age 7)”"
      }
    },
    {
      id: 9,
      roman: "IX",
      title: "Where the Magic Actually Lives",
      caption: "North Village · Christmas Morning",
      alt: "Rose-gold aurora paper-cut scene in North Village: Santa and Pip share steaming mugs on the porch steps while reindeer nuzzle nearby, the striped North Pole stands straight in a carved wooden tripod, and a tiny green willow sprout grows beside a crystal of frost.",
      motePalette: ["#f5be95", "#e7b9d4", "#a9d6a9"],
      paragraphs: [
        "Under a rose-gold shimmer of northern lights, the sleigh glided happily back across the cove on its gleaming boat-skis. Out in the yard, the striped North Pole wasn’t wobbling any more. Pip had built a sturdy wooden stand around its base, and now it stood straight as a toy soldier.",
        "Santa sat on the porch steps clinking steaming cocoa mugs with Pip while two reindeer poked their noses over his shoulders for leftover carrots. Right beside Santa’s boot, a tiny green willow sprout was peeking out next to a crystal of frost.",
        "Santa patted Leo’s folded note tucked warm over his heart and smiled. All night he had seen neighbours stringing solar-powered fairy lights across whole streets, carollers gathering on breezy stilt-porches above the tide, and families swapping home-baked treats under warm starry skies. People always thought Christmas magic sat frozen inside the snow, waiting to melt. Santa knew better. Magic is alive: it sparkles in splashing hooves, cedar boat-skis, a red nose cutting the wind, an oat-milk note for the sky, and every street lending a hand. Fix what leans, mind what lives here, and it never runs out."
      ],
      slip: {
        style: "closing-ledger",
        stamp: "OPENING NOTE · NEW VOLUME",
        type: "prose",
        body: "Wax the boat-skis. Leave room for the tundra moss and lichen (plant native trees further south!). Tape Leo’s note inside the front cover. Rule Number One: winter isn’t just weather we watch through a window. It’s a wonder we all look after."
      }
    }
  ];

  // State: 0 = Front Cover, 1..9 = Spreads, 10 = Back Cover
  let currentState = 0;
  let isFlipping = false;
  let musicEnabled = true;
  let musicStarted = false;
  let soundEnabled = true;
  let motesEnabled = true;
  let audioCtx = null;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // DOM References
  const body = document.body;
  const frontCover = document.getElementById("front-cover");
  const openBook = document.getElementById("open-book");
  const backCover = document.getElementById("back-cover");
  const leftPage = document.getElementById("left-page");
  const rightPage = document.getElementById("right-page");
  const flipLeaf = document.getElementById("flip-leaf");
  const flipFront = document.getElementById("flip-front");
  const flipBack = document.getElementById("flip-back");
  const paperStackLeft = document.getElementById("paper-stack-left");
  const paperStackRight = document.getElementById("paper-stack-right");

  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const progressDots = document.getElementById("progress-dots");
  const progressLabel = document.getElementById("progress-label");
  const progressTocBtn = document.getElementById("progress-toc-btn");
  const tocBtn = document.getElementById("toc-btn");
  const musicBtn = document.getElementById("music-btn");
  const bgMusicAudio = document.getElementById("bg-music-audio");
  const soundBtn = document.getElementById("sound-btn");
  const motesBtn = document.getElementById("motes-btn");
  const fullscreenBtn = document.getElementById("fullscreen-btn");
  const shareBtn = document.getElementById("share-btn");

  const coverOpenBtn = document.getElementById("cover-open-btn");
  const coverCornerCurl = document.getElementById("cover-corner-curl");
  const backCornerCurl = document.getElementById("back-corner-curl");
  const backRestartBtn = document.getElementById("back-restart-btn");
  const backTocBtn = document.getElementById("back-toc-btn");
  const backShareBtn = document.getElementById("back-share-btn");

  const tocBackdrop = document.getElementById("toc-backdrop");
  const tocGrid = document.getElementById("toc-grid");
  const tocCloseBtn = document.getElementById("toc-close-btn");

  const slipBackdrop = document.getElementById("slip-backdrop");
  const slipInspectMount = document.getElementById("slip-inspect-mount");
  const slipCloseBtn = document.getElementById("slip-close-btn");

  const shareBackdrop = document.getElementById("share-backdrop");
  const shareCloseBtn = document.getElementById("share-close-btn");
  const downloadStandaloneLink = document.getElementById("download-standalone-link");
  const downloadPdfLink = document.getElementById("download-pdf-link");
  const printKeepsakeBtn = document.getElementById("print-keepsake-btn");
  const copyLinkBtn = document.getElementById("copy-link-btn");
  const copyLinkTitle = document.getElementById("copy-link-title");
  const copyLinkSubtitle = document.getElementById("copy-link-subtitle");
  const shareStatus = document.getElementById("share-status");

  const printEdition = document.getElementById("print-edition");
  const ambientCanvas = document.getElementById("ambient-canvas");

  // =========================================================
  // SYNTHESIZED TACTILE PAPER AUDIO (WEB AUDIO API)
  // =========================================================
  function ensureAudioContext(force = false) {
    if (!force && !soundEnabled && !musicEnabled) return null;
    try {
      if (!audioCtx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        audioCtx = new AudioCtx();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch {
      return null;
    }
  }

  function playPageFlipSound() {
    if (!soundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const duration = 0.19;
      const sampleRate = ctx.sampleRate;
      const buffer = ctx.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        const env = Math.sin((i / data.length) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env * 0.45;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1150, now);
      filter.frequency.exponentialRampToValueAtTime(420, now + duration);
      filter.Q.value = 0.85;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);

      // Soft paper settle thump
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(105, now + 0.11);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.19);
      oscGain.gain.setValueAtTime(0.001, now + 0.11);
      oscGain.gain.linearRampToValueAtTime(0.045, now + 0.125);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start(now + 0.11);
      osc.stop(now + 0.2);
    } catch {
      // Ignore blocked audio gracefully
    }
  }

  function playCoverSound() {
    if (!soundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(58, now + 0.18);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    } catch {
      // Ignore
    }
  }

  function playSlipTapSound() {
    if (!soundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const duration = 0.055;
      const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * duration), ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 2);
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1450;
      filter.Q.value = 1.4;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
    } catch {
      // Ignore
    }
  }

  // =========================================================
  // FIRESIDE HOLIDAY WALTZ SOUNDTRACK (HTML5 AUDIO)
  // =========================================================
  const MUSIC_TARGET_VOLUME = 0.42;
  let musicFadeRaf = null;

  function setAudioVolumeSafe(vol) {
    if (!bgMusicAudio) return;
    try {
      bgMusicAudio.volume = Math.max(0, Math.min(1, vol));
    } catch {
      // Ignore read-only volume on restricted mobile browsers
    }
  }

  function cancelMusicFade() {
    if (musicFadeRaf !== null) {
      cancelAnimationFrame(musicFadeRaf);
      musicFadeRaf = null;
    }
  }

  function fadeMusicVolume(toVol, durationMs, onDone) {
    cancelMusicFade();
    if (!bgMusicAudio) {
      if (onDone) onDone();
      return;
    }
    let fromVol = MUSIC_TARGET_VOLUME;
    try {
      fromVol = bgMusicAudio.volume;
    } catch {
      if (onDone) onDone();
      return;
    }
    const startTs = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - startTs) / Math.max(1, durationMs));
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setAudioVolumeSafe(fromVol + (toVol - fromVol) * eased);
      if (t < 1) {
        musicFadeRaf = requestAnimationFrame(tick);
      } else {
        musicFadeRaf = null;
        if (onDone) onDone();
      }
    };
    musicFadeRaf = requestAnimationFrame(tick);
  }

  function startMusicIfEnabled() {
    if (!musicEnabled || document.hidden || !bgMusicAudio) return;
    cancelMusicFade();
    try {
      if (bgMusicAudio.paused) {
        setAudioVolumeSafe(0);
      }
      const playPromise = bgMusicAudio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            musicStarted = true;
            if (musicEnabled && !document.hidden) {
              fadeMusicVolume(MUSIC_TARGET_VOLUME, 1100);
            } else {
              bgMusicAudio.pause();
            }
          })
          .catch(() => {
            // Autoplay blocked before gesture; allow next interaction to start it
            musicStarted = false;
          });
      } else {
        musicStarted = true;
        fadeMusicVolume(MUSIC_TARGET_VOLUME, 1100);
      }
    } catch {
      musicStarted = false;
    }
  }

  function stopMusic(immediate = false) {
    cancelMusicFade();
    if (!bgMusicAudio) return;
    if (immediate || bgMusicAudio.paused) {
      bgMusicAudio.pause();
      setAudioVolumeSafe(0);
      return;
    }
    fadeMusicVolume(0, 420, () => {
      if (!musicEnabled || document.hidden) {
        bgMusicAudio.pause();
      }
    });
  }

  // =========================================================
  // HTML RENDERING HELPERS
  // =========================================================
  function escapeHTML(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSlipMarkup(spread, isModal) {
    const { slip } = spread;
    const headingAttr = isModal ? ' id="slip-inspect-heading"' : "";
    const tagOpen = isModal
      ? `<div class="paper-slip slip-${slip.style}">`
      : `<button type="button" class="paper-slip slip-${slip.style}" data-inspect-spread="${spread.id}" aria-label="Inspect ${escapeHTML(slip.stamp)} note closely">`;
    const tagClose = isModal ? "</div>" : "</button>";

    let extraDecor = "";
    if (slip.style === "kraft-tag") {
      extraDecor = '<span class="slip-grommet" aria-hidden="true"></span>';
    } else if (slip.style === "damp-memo") {
      extraDecor = '<span class="slip-mug-ring" aria-hidden="true"></span>';
    } else if (slip.style === "launch-ticket") {
      extraDecor = `<span class="slip-cleared-seal" aria-hidden="true">${escapeHTML(slip.badge || "CLEARED")}</span>`;
    } else if (slip.style === "parchment-dispatch") {
      extraDecor = '<span class="slip-wax-seal" aria-hidden="true">N</span>';
    }

    let bodyExtra = "";
    if (slip.style === "school-note") {
      bodyExtra = `
        <svg class="slip-leo-doodle" width="48" height="38" viewBox="0 0 64 50" fill="none" aria-hidden="true">
          <path d="M12 28L30 14L48 28V44H12V28Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
          <path d="M22 18L36 18L33 24L19 24Z" stroke="currentColor" stroke-width="1.6" fill="rgba(47,85,150,0.12)"/>
          <path d="M51 8L52.6 12.2L57 13.5L52.6 14.8L51 19L49.4 14.8L45 13.5L49.4 12.2L51 8Z" stroke="currentColor" stroke-width="1.5"/>
        </svg>`;
    } else if (slip.style === "closing-ledger") {
      bodyExtra = `
        <svg class="slip-willow-icon" width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M18 31V11" stroke="#3c6e54" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M18 24C12 22 10 17 11 13C15 14 18 18 18 24Z" fill="#7ab088" opacity="0.85"/>
          <path d="M18 19C24 17 26 12 25 8C21 9 18 13 18 19Z" fill="#5e9671" opacity="0.9"/>
        </svg>`;
    } else if (slip.style === "airmail-strip") {
      bodyExtra = `
        <svg class="slip-leo-doodle" width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="12" stroke="#254b7c" stroke-width="1.4" opacity="0.65"/>
          <path d="M16 5L18.5 13.5L27 16L18.5 18.5L16 27L13.5 18.5L5 16L13.5 13.5L16 5Z" stroke="#b6372f" stroke-width="1.4"/>
        </svg>`;
    }

    const bodyContent =
      slip.type === "list"
        ? `<ul class="slip-list">${slip.items.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`
        : `<p>${bodyExtra}${escapeHTML(slip.body)}</p>`;

    const innerContent = `
      ${extraDecor}
      <div class="slip-header">
        <span class="slip-stamp"${headingAttr}>${escapeHTML(slip.stamp)}</span>
        <span class="slip-inspect-cue">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          Inspect
        </span>
      </div>
      <div class="slip-body">
        ${bodyContent}
      </div>
    `;

    if (slip.style === "airmail-strip") {
      return `${tagOpen}<div class="slip-airmail-inner">${innerContent}</div>${tagClose}`;
    }
    return `${tagOpen}${innerContent}${tagClose}`;
  }

  function renderLeftPageHTML(spreadId, includeDogEar = true) {
    const spread = SPREADS[spreadId - 1];
    return `
      <div class="left-page-inner">
        <div class="shadowbox-stage">
          <div class="shadowbox-frame">
            <div class="shadowbox-well">
              <img
                src="${getSpreadImageSrc(spread.id)}"
                alt="${escapeHTML(spread.alt)}"
                width="1152"
                height="864"
                class="plate-img"
                draggable="false"
              />
              <div class="shadowbox-sheen" aria-hidden="true"></div>
            </div>
          </div>
        </div>
        <div class="plate-caption-bar">
          <span class="plate-caption-dot" aria-hidden="true">&#10022;</span>
          <span>${escapeHTML(spread.caption)}</span>
          <span class="plate-caption-dot" aria-hidden="true">&#10022;</span>
        </div>
      </div>
      ${
        includeDogEar
          ? `<button type="button" class="page-dog-ear dog-ear-prev" data-turn="prev" aria-label="Turn to previous chapter" title="Previous chapter"></button>`
          : ""
      }
    `;
  }

  function renderProseHTML(paragraphs) {
    return paragraphs
      .map((item) => {
        if (item && typeof item === "object" && Array.isArray(item.verse)) {
          return `<blockquote class="story-verse">${item.verse.map((line) => escapeHTML(line)).join("<br>")}</blockquote>`;
        }
        return `<p>${item}</p>`;
      })
      .join("");
  }

  function renderRightPageHTML(spreadId, includeDogEar = true) {
    const spread = SPREADS[spreadId - 1];
    const paragraphsHTML = renderProseHTML(spread.paragraphs);
    return `
      <div class="right-page-inner">
        <div class="story-column">
          <div class="chapter-heading-wrap">
            <p class="chapter-kicker">Chapter ${spread.roman}</p>
            <h2 class="chapter-title">${escapeHTML(spread.title)}</h2>
            <div class="chapter-divider" aria-hidden="true">
              <svg width="16" height="14" viewBox="0 0 18 16" fill="none">
                <path d="M9 1L14 7H11L15 12H3L7 7H4L9 1Z" fill="currentColor" opacity="0.85"/>
                <rect x="8.1" y="12" width="1.8" height="3" fill="#7d4f2d"/>
              </svg>
              <span class="chapter-divider-line"></span>
            </div>
          </div>
          <div class="chapter-prose">
            ${paragraphsHTML}
          </div>
        </div>
        ${renderSlipMarkup(spread, false)}
      </div>
      ${
        includeDogEar
          ? `<button type="button" class="page-dog-ear dog-ear-next" data-turn="next" aria-label="Turn to next spread" title="Next page"></button>`
          : ""
      }
    `;
  }

  function renderStaticSpread(spreadId) {
    leftPage.innerHTML = renderLeftPageHTML(spreadId, true);
    rightPage.innerHTML = renderRightPageHTML(spreadId, true);
    updatePaperStacks(spreadId);
  }

  function updatePaperStacks(spreadId) {
    const leftThickness = Math.max(2, Math.round(2 + ((spreadId - 1) / 8) * 12));
    const rightThickness = Math.max(2, Math.round(14 - ((spreadId - 1) / 8) * 12));
    paperStackLeft.style.setProperty("--stack-w", `${leftThickness}px`);
    paperStackRight.style.setProperty("--stack-w", `${rightThickness}px`);
  }

  // =========================================================
  // CONTROLS, TOC, HASH SYNC & PRINT EDITION
  // =========================================================
  function buildProgressDots() {
    progressDots.innerHTML = "";
    for (let s = 0; s <= 10; s++) {
      const dot = document.createElement("span");
      dot.className = "progress-dot";
      dot.dataset.stateDot = String(s);
      progressDots.appendChild(dot);
    }
  }

  function buildTOC() {
    const coverSrc = getCoverSrc();
    const cards = [
      {
        state: 0,
        num: "Front",
        title: "Hardcover Edition",
        img: coverSrc
      },
      ...SPREADS.map((s) => ({
        state: s.id,
        num: `Chapter ${s.roman}`,
        title: s.title,
        img: getSpreadImageSrc(s.id)
      })),
      {
        state: 10,
        num: "Back",
        title: "The End & Colophon",
        img: null
      }
    ];

    tocGrid.innerHTML = cards
      .map((item) => {
        const thumb = item.img
          ? `<img src="${item.img}" alt="" class="toc-thumb-img" loading="lazy" />`
          : `<div class="toc-thumb-end">Finis</div>`;
        return `
          <button type="button" class="toc-card" data-jump-state="${item.state}">
            <div class="toc-thumb-wrap">${thumb}</div>
            <span class="toc-card-num">${escapeHTML(item.num)}</span>
            <span class="toc-card-title">${escapeHTML(item.title)}</span>
          </button>
        `;
      })
      .join("");
  }

  function buildPrintEdition() {
    const coverSheet = `
      <article class="print-cover-sheet">
        <div class="print-hardcover-card">
          <div class="print-hardcover-frame">
            <div class="print-cover-window">
              <img src="${getCoverSrc()}" alt="Book cover illustration" />
              <div class="print-cover-text">
                <h1 class="sr-only">Magic Doesn’t Melt</h1>
                <p class="sr-only">Follow the Red Nose</p>
                <svg
                  class="cover-lockup-svg"
                  viewBox="0 0 420 132"
                  role="img"
                  aria-label="Magic Doesn’t Melt — Follow the Red Nose"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <path id="pcov-arc" d="M 18,62 Q 210,24 402,62" />
                    <linearGradient id="pcov-cream" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#fffdf7" />
                      <stop offset="100%" stop-color="#f4e0b5" />
                    </linearGradient>
                    <linearGradient id="pcov-aurora-body" x1="0" y1="0" x2="1" y2="0.12">
                      <stop offset="0%" stop-color="#28675a" />
                      <stop offset="28%" stop-color="#3c8d75" />
                      <stop offset="52%" stop-color="#53ad8d" />
                      <stop offset="76%" stop-color="#398770" />
                      <stop offset="100%" stop-color="#235c50" />
                    </linearGradient>
                    <linearGradient id="pcov-aurora-glow" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stop-color="#7fd1ad" stop-opacity="0" />
                      <stop offset="28%" stop-color="#9fe0b6" stop-opacity="0.32" />
                      <stop offset="50%" stop-color="#f5e7a6" stop-opacity="0.46" />
                      <stop offset="72%" stop-color="#9fe0b6" stop-opacity="0.32" />
                      <stop offset="100%" stop-color="#7fd1ad" stop-opacity="0" />
                    </linearGradient>
                  </defs>

                  <g transform="translate(210, 12)">
                    <path d="M 0,-6.5 L 1.5,-1.5 L 6.5,0 L 1.5,1.5 L 0,6.5 L -1.5,1.5 L -6.5,0 L -1.5,-1.5 Z" fill="#f3d88e" />
                  </g>
                  <g transform="translate(26, 48)">
                    <path d="M 0,-4.5 L 1.1,-1.1 L 4.5,0 L 1.1,1.1 L 0,4.5 L -1.1,1.1 L -4.5,0 L -1.1,-1.1 Z" fill="#e6c474" />
                  </g>
                  <g transform="translate(394, 48)">
                    <path d="M 0,-4.5 L 1.1,-1.1 L 4.5,0 L 1.1,1.1 L 0,4.5 L -1.1,1.1 L -4.5,0 L -1.1,-1.1 Z" fill="#e6c474" />
                  </g>

                  <g font-family="'Palatino Linotype', 'Book Antiqua', Palatino, 'Iowan Old Style', 'Bitstream Charter', 'FreeSerif', Georgia, serif" font-size="37.5" font-weight="700" letter-spacing="0.8">
                    <text aria-hidden="true" transform="translate(0, 3.2)" fill="#11243d" opacity="0.48">
                      <textPath href="#pcov-arc" startOffset="50%" text-anchor="middle">Magic Doesn’t Melt</textPath>
                    </text>
                    <text aria-hidden="true" transform="translate(0, 1.6)" fill="#c89a47">
                      <textPath href="#pcov-arc" startOffset="50%" text-anchor="middle">Magic Doesn’t Melt</textPath>
                    </text>
                    <text fill="url(#pcov-cream)">
                      <textPath href="#pcov-arc" startOffset="50%" text-anchor="middle">Magic Doesn’t Melt</textPath>
                    </text>
                  </g>

                  <g transform="translate(0, -55)">
                    <g transform="translate(0, 3.4)" fill="#0d1f35" opacity="0.4">
                      <path d="M 110,132 L 72,136 L 83,146 L 74,157 L 110,153 Z" />
                      <path d="M 310,132 L 348,136 L 337,146 L 346,157 L 310,153 Z" />
                      <path d="M 100,127 Q 210,121 320,127 L 320,151 Q 210,145 100,151 Z" />
                    </g>
                    <path d="M 110,132 L 72,136 L 83,146 L 74,157 L 110,153 Z" fill="#1d4f45" stroke="#4c9c85" stroke-width="0.6" />
                    <path d="M 310,132 L 348,136 L 337,146 L 346,157 L 310,153 Z" fill="#1d4f45" stroke="#4c9c85" stroke-width="0.6" />
                    <path d="M 100,151 L 110,153 L 110,144 Z" fill="#12362f" />
                    <path d="M 320,151 L 310,153 L 310,144 Z" fill="#12362f" />
                    <path d="M 100,127 Q 210,121 320,127 L 320,151 Q 210,145 100,151 Z" fill="url(#pcov-aurora-body)" stroke="#95dfc1" stroke-width="0.85" />
                    <path d="M 102,133 Q 210,127 318,133 L 318,145 Q 210,139 102,145 Z" fill="url(#pcov-aurora-glow)" />
                    <path d="M 108,130 Q 210,124.5 312,130" fill="none" stroke="#f0d589" stroke-width="0.75" stroke-dasharray="3 3" opacity="0.68" />
                    <path d="M 108,148 Q 210,142.5 312,148" fill="none" stroke="#f0d589" stroke-width="0.75" stroke-dasharray="3 3" opacity="0.68" />
                    <circle cx="122" cy="138" r="5" fill="#ff7d6b" opacity="0.32" />
                    <circle cx="122" cy="138" r="3" fill="#d33d32" />
                    <circle cx="121" cy="137" r="1" fill="#ffd2c8" />
                    <circle cx="298" cy="138" r="5" fill="#ff7d6b" opacity="0.32" />
                    <circle cx="298" cy="138" r="3" fill="#d33d32" />
                    <circle cx="297" cy="137" r="1" fill="#ffd2c8" />
                    <text
                      aria-hidden="true"
                      x="210"
                      y="141.5"
                      transform="translate(0, 1.2)"
                      text-anchor="middle"
                      fill="#11332a"
                      opacity="0.68"
                      font-family="'Palatino Linotype', 'Book Antiqua', Palatino, 'Iowan Old Style', 'Bitstream Charter', 'FreeSerif', Georgia, serif"
                      font-size="14.6"
                      font-weight="700"
                      font-style="italic"
                      letter-spacing="0.75"
                    >Follow the Red Nose</text>
                    <text
                      x="210"
                      y="141.5"
                      text-anchor="middle"
                      fill="#fffaf0"
                      font-family="'Palatino Linotype', 'Book Antiqua', Palatino, 'Iowan Old Style', 'Bitstream Charter', 'FreeSerif', Georgia, serif"
                      font-size="14.6"
                      font-weight="700"
                      font-style="italic"
                      letter-spacing="0.75"
                    >Follow the Red Nose</text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </article>
    `;

    const spreadSheets = SPREADS.map((s) => {
      const paragraphsHTML = renderProseHTML(s.paragraphs);
      return `
        <article class="print-spread-sheet">
          <div class="print-plate">
            <div class="print-plate-frame">
              <img src="${getSpreadImageSrc(s.id)}" alt="${escapeHTML(s.alt)}" />
            </div>
            <p class="print-plate-caption">&#10022; &nbsp;${escapeHTML(s.caption)}&nbsp; &#10022;</p>
          </div>
          <div class="print-text-col">
            <div class="story-column">
              <p class="chapter-kicker">Chapter ${s.roman}</p>
              <h2 class="chapter-title">${escapeHTML(s.title)}</h2>
              <div class="chapter-divider" aria-hidden="true">
                <svg width="16" height="14" viewBox="0 0 18 16" fill="none">
                  <path d="M9 1L14 7H11L15 12H3L7 7H4L9 1Z" fill="currentColor" opacity="0.85"/>
                  <rect x="8.1" y="12" width="1.8" height="3" fill="#7d4f2d"/>
                </svg>
                <span class="chapter-divider-line"></span>
              </div>
              <div class="chapter-prose">${paragraphsHTML}</div>
            </div>
            ${renderSlipMarkup(s, true)}
          </div>
        </article>
      `;
    }).join("");

    const backSheet = `
      <article class="print-back-sheet">
        <div class="print-hardcover-card print-back-card">
          <div class="print-hardcover-frame">
            <div class="print-back-emblem" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 80 80" fill="none">
                <circle cx="40" cy="40" r="34" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.55" />
                <path d="M40 12L42.2 19.5L49.5 21.5L42.2 23.5L40 31L37.8 23.5L30.5 21.5L37.8 19.5L40 12Z" fill="currentColor" opacity="0.9" />
                <path d="M40 62V36" stroke="#85b38c" stroke-width="2" stroke-linecap="round" />
                <path d="M40 52C33 50 29 45 30 38C36 39 40 44 40 52Z" fill="#85b38c" opacity="0.9" />
                <path d="M40 46C47 44 51 39 50 32C44 33 40 38 40 46Z" fill="#a2cfa8" opacity="0.95" />
                <path d="M27 62H53" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity="0.7" />
              </svg>
            </div>
            <p class="print-back-kicker">Volume Complete</p>
            <h2 class="print-back-title">The End (and the Real Story)</h2>
            <p class="print-back-colophon">
              Cut, folded, and bound in North Village (give or take a puddle). Made for small
              readers who know a sleigh can skim the stars, and tall readers who’ve heard
              <em>“unprecedented”</em> one too many times.
            </p>
            <div class="print-back-explorers">
              <strong>For Young Explorers:</strong> Flip back to spot the puzzled pelican,
              the paper sailboat in Vixen’s antlers, and Leo’s red ribbon! Santa loves a good
              helper. Switch off a spare light, mind a neighbourhood tree, or help someone stay
              cool in a heatwave and dry in heavy rain, and you’re right on his team.
            </div>
            <div class="print-back-realworld">
              <p>
                <strong>For Grown-Ups &amp; Curious Minds:</strong> Behind this story is a real one.
                Burning fossil fuels (coal, oil, and gas) adds heat-trapping gases that are reshaping
                seasons worldwide. Between 1979 and 2021, the Arctic warmed nearly four times faster
                than the global average. Some northern waters now freeze later in winter, and
                late-summer Arctic sea ice (measured each September) has shrunk by about 12% per decade
                compared with 1981–2010. Globally, 2015–2025 were the eleven warmest years since the
                mid-1800s, bringing hotter heatwaves, heavier downpours, and rising seas across India
                and beyond.
              </p>
              <p class="print-back-sources">
                Sources: NASA/NSIDC, WMO, Copernicus, IPCC AR6, Rantanen et al. (2022).
              </p>
              <div class="print-back-links">
                <span>Learn more: <a href="https://ourworldindata.org/climate-change">Our World in Data (ourworldindata.org/climate-change)</a></span>
                <span>Explore climate resilience in India: <a href="https://www.seedsindia.org/">SEEDS India (seedsindia.org)</a></span>
              </div>
            </div>
          </div>
        </div>
      </article>
    `;

    printEdition.innerHTML = coverSheet + spreadSheets + backSheet;
  }

  function updateUIState() {
    const isCover = currentState === 0;
    const isBack = currentState === 10;
    const isSpread = currentState >= 1 && currentState <= 9;

    body.classList.toggle("book-closed", !isSpread);
    body.classList.toggle("book-open", isSpread);

    prevBtn.disabled = currentState === 0;
    nextBtn.disabled = currentState === 10;

    if (isCover) {
      progressLabel.textContent = "Cover";
    } else if (isBack) {
      progressLabel.textContent = "End";
    } else {
      progressLabel.textContent = `${SPREADS[currentState - 1].roman} / IX`;
    }

    progressDots.querySelectorAll(".progress-dot").forEach((dot) => {
      dot.classList.toggle("is-current", Number(dot.dataset.stateDot) === currentState);
    });

    tocGrid.querySelectorAll(".toc-card").forEach((card) => {
      card.classList.toggle("is-current", Number(card.dataset.jumpState) === currentState);
    });

    // Update URL hash cleanly without spamming history stack
    const hash = isCover ? "#cover" : isBack ? "#end" : `#spread-${currentState}`;
    if (window.location.hash !== hash) {
      try {
        history.replaceState(null, "", hash);
      } catch {
        // Ignore in restricted contexts
      }
    }
  }

  function stateFromHash() {
    const h = window.location.hash.replace("#", "").toLowerCase();
    if (!h || h === "cover") return 0;
    if (h === "end") return 10;
    const m = /^spread-(\d+)$/.exec(h);
    if (m) {
      const n = Number(m[1]);
      if (n >= 1 && n <= 9) return n;
    }
    return 0;
  }

  // =========================================================
  // PAGE-FLIP & COVER-TRANSITION ENGINE
  // =========================================================
  function showOnlyPanel(state) {
    frontCover.hidden = state !== 0;
    openBook.hidden = state < 1 || state > 9;
    backCover.hidden = state !== 10;
  }

  function goTo(target) {
    if (isFlipping || target === currentState || target < 0 || target > 10) return;

    const prev = currentState;
    const isMobile = window.innerWidth < 900 || prefersReducedMotion.matches;

    if (musicEnabled && !musicStarted) {
      startMusicIfEnabled();
    }

    // Case A: Involves Front Cover (0) or Back Cover (10)
    if (prev === 0 || prev === 10 || target === 0 || target === 10) {
      isFlipping = true;
      playCoverSound();

      const leavingEl = prev === 0 ? frontCover : prev === 10 ? backCover : openBook;
      const enteringEl = target === 0 ? frontCover : target === 10 ? backCover : openBook;

      if (prefersReducedMotion.matches) {
        currentState = target;
        if (target >= 1 && target <= 9) renderStaticSpread(target);
        showOnlyPanel(target);
        updateUIState();
        isFlipping = false;
        return;
      }

      leavingEl.classList.add("is-leaving");
      setTimeout(() => {
        leavingEl.classList.remove("is-leaving");
        currentState = target;
        if (target >= 1 && target <= 9) {
          renderStaticSpread(target);
        }
        enteringEl.classList.add("is-entering");
        showOnlyPanel(target);
        updateUIState();

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            enteringEl.classList.remove("is-entering");
            setTimeout(() => {
              isFlipping = false;
            }, 340);
          });
        });
      }, 240);
      return;
    }

    // Case B: Mobile or Reduced Motion spread-to-spread slide
    if (isMobile) {
      playPageFlipSound();
      const dirClass = target > prev ? "is-slide-next" : "is-slide-prev";
      currentState = target;
      renderStaticSpread(target);
      updateUIState();
      openBook.classList.remove("is-slide-next", "is-slide-prev");
      void openBook.offsetWidth;
      openBook.classList.add(dirClass);
      const scrollBox = openBook.querySelector(".book-pages-perspective");
      if (scrollBox) scrollBox.scrollTop = 0;
      setTimeout(() => openBook.classList.remove(dirClass), 300);
      return;
    }

    // Case C: Desktop 3D Physical Page Flip (1..9 -> 1..9)
    isFlipping = true;
    playPageFlipSound();
    const forward = target > prev;

    flipLeaf.className = `flip-leaf ${forward ? "is-forward" : "is-backward"}`;
    flipFront.className = `flip-face flip-front book-page ${forward ? "right-page" : "left-page"}`;
    flipBack.className = `flip-face flip-back book-page ${forward ? "left-page" : "right-page"}`;

    if (forward) {
      flipFront.innerHTML = renderRightPageHTML(prev, false);
      flipBack.innerHTML = renderLeftPageHTML(target, false);
      // Reveal next right page underneath while leaf peels away
      rightPage.innerHTML = renderRightPageHTML(target, true);
    } else {
      flipFront.innerHTML = renderLeftPageHTML(prev, false);
      flipBack.innerHTML = renderRightPageHTML(target, false);
      // Reveal target left page underneath while leaf peels back
      leftPage.innerHTML = renderLeftPageHTML(target, true);
    }

    flipLeaf.hidden = false;
    void flipLeaf.offsetWidth;
    flipLeaf.classList.add("is-turning");

    let settled = false;
    let fallbackTimer = null;

    const finishFlip = () => {
      if (settled) return;
      settled = true;
      if (fallbackTimer) clearTimeout(fallbackTimer);
      flipLeaf.removeEventListener("transitionend", onTransitionEnd);

      currentState = target;
      renderStaticSpread(target);
      flipLeaf.hidden = true;
      flipLeaf.className = "flip-leaf";
      flipFront.innerHTML = "";
      flipBack.innerHTML = "";
      updateUIState();
      isFlipping = false;
    };

    const onTransitionEnd = (e) => {
      if (e.target === flipLeaf && e.propertyName === "transform") {
        finishFlip();
      }
    };

    flipLeaf.addEventListener("transitionend", onTransitionEnd);
    fallbackTimer = setTimeout(finishFlip, 760);
  }

  // =========================================================
  // MODALS: TOC, PAPER SLIP INSPECTION & SHARE / SAVE
  // =========================================================
  function setShareStatus(message) {
    if (!shareStatus) return;
    shareStatus.textContent = message || "";
    shareStatus.hidden = !message;
  }

  function openModal(backdrop) {
    if (backdrop === shareBackdrop) setShareStatus("");
    backdrop.hidden = false;
    const closeBtn = backdrop.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeAllModals() {
    tocBackdrop.hidden = true;
    slipBackdrop.hidden = true;
    shareBackdrop.hidden = true;
  }

  function openSlipInspection(spreadId) {
    const spread = SPREADS[spreadId - 1];
    if (!spread) return;
    playSlipTapSound();
    slipInspectMount.innerHTML = renderSlipMarkup(spread, true);
    openModal(slipBackdrop);
  }

  // =========================================================
  // AMBIENT PAPER MOTES CANVAS
  // =========================================================
  function initAmbientMotes() {
    if (!ambientCanvas || prefersReducedMotion.matches) return;
    const ctx = ambientCanvas.getContext("2d");
    if (!ctx) return;

    const motes = [];
    const COUNT = 20;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ambientCanvas.width = Math.floor(window.innerWidth * dpr);
      ambientCanvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    for (let i = 0; i < COUNT; i++) {
      motes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 2 + Math.random() * 2.5,
        vy: 0.14 + Math.random() * 0.24,
        vx: -0.15 + Math.random() * 0.3,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.014,
        alpha: 0.18 + Math.random() * 0.26,
        colorIdx: i % 3
      });
    }

    resize();
    window.addEventListener("resize", resize);

    function activePalette() {
      if (currentState >= 1 && currentState <= 9) {
        return SPREADS[currentState - 1].motePalette;
      }
      return ["#9de4c1", "#e9cc84", "#c6e1f7"];
    }

    function tick() {
      if (motesEnabled && !prefersReducedMotion.matches) {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const palette = activePalette();
        ctx.clearRect(0, 0, w, h);

        for (const m of motes) {
          m.y += m.vy;
          m.x += m.vx + Math.sin(m.y * 0.015) * 0.12;
          m.rot += m.vrot;

          if (m.y > h + 16) {
            m.y = -16;
            m.x = Math.random() * w;
          }
          if (m.x > w + 16) m.x = -16;
          if (m.x < -16) m.x = w + 16;

          ctx.save();
          ctx.translate(m.x, m.y);
          ctx.rotate(m.rot);
          ctx.globalAlpha = m.alpha;
          ctx.fillStyle = palette[m.colorIdx];
          ctx.fillRect(-m.r, -m.r * 0.65, m.r * 2, m.r * 1.3);
          ctx.restore();
        }
      }
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  // =========================================================
  // EVENT WIRING
  // =========================================================
  function wireEvents() {
    // Cover actions
    coverOpenBtn.addEventListener("click", () => goTo(1));
    coverCornerCurl.addEventListener("click", () => goTo(1));
    backCornerCurl.addEventListener("click", () => goTo(9));
    backRestartBtn.addEventListener("click", () => goTo(0));
    backTocBtn.addEventListener("click", () => openModal(tocBackdrop));
    backShareBtn.addEventListener("click", () => openModal(shareBackdrop));

    // Bottom bar navigation
    prevBtn.addEventListener("click", () => goTo(currentState - 1));
    nextBtn.addEventListener("click", () => goTo(currentState + 1));
    progressTocBtn.addEventListener("click", () => openModal(tocBackdrop));
    tocBtn.addEventListener("click", () => openModal(tocBackdrop));
    shareBtn.addEventListener("click", () => openModal(shareBackdrop));

    if (musicBtn) {
      musicBtn.addEventListener("click", () => {
        musicEnabled = !musicEnabled;
        musicBtn.classList.toggle("is-on", musicEnabled);
        musicBtn.setAttribute("aria-pressed", String(musicEnabled));
        if (musicEnabled) {
          startMusicIfEnabled();
        } else {
          stopMusic();
        }
      });
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopMusic(true);
      } else if (musicEnabled && musicStarted) {
        startMusicIfEnabled();
      }
    });

    soundBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      soundBtn.classList.toggle("is-on", soundEnabled);
      soundBtn.setAttribute("aria-pressed", String(soundEnabled));
      if (soundEnabled) playSlipTapSound();
    });

    motesBtn.addEventListener("click", () => {
      motesEnabled = !motesEnabled;
      motesBtn.classList.toggle("is-on", motesEnabled);
      motesBtn.setAttribute("aria-pressed", String(motesEnabled));
      body.classList.toggle("motes-off", !motesEnabled);
    });

    fullscreenBtn.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    document.addEventListener("fullscreenchange", () => {
      const active = Boolean(document.fullscreenElement);
      fullscreenBtn.classList.toggle("is-on", active);
      fullscreenBtn.setAttribute("aria-pressed", String(active));
    });

    // Delegated open-book interactions (dog-ears, paper slips, shadowbox tilt)
    openBook.addEventListener("click", (e) => {
      const turnBtn = e.target.closest("[data-turn]");
      if (turnBtn) {
        goTo(turnBtn.dataset.turn === "next" ? currentState + 1 : currentState - 1);
        return;
      }
      const slipBtn = e.target.closest("[data-inspect-spread]");
      if (slipBtn) {
        openSlipInspection(Number(slipBtn.dataset.inspectSpread));
      }
    });

    // Shadowbox gentle 3D tilt parallax on Left Page
    leftPage.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch" || prefersReducedMotion.matches || isFlipping) return;
      const frame = leftPage.querySelector(".shadowbox-frame");
      if (!frame) return;
      const rect = frame.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      const clampedX = Math.max(-1, Math.min(1, nx));
      const clampedY = Math.max(-1, Math.min(1, ny));
      frame.style.transform = `rotateX(${(-clampedY * 2.2).toFixed(2)}deg) rotateY(${(clampedX * 2.4).toFixed(2)}deg)`;
      frame.style.setProperty("--mx", `${((clampedX + 1) * 50).toFixed(1)}%`);
      frame.style.setProperty("--my", `${((clampedY + 1) * 50).toFixed(1)}%`);
    });

    leftPage.addEventListener("pointerleave", () => {
      const frame = leftPage.querySelector(".shadowbox-frame");
      if (frame) frame.style.transform = "rotateX(0deg) rotateY(0deg)";
    });

    // TOC Drawer
    tocGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-jump-state]");
      if (!card) return;
      const target = Number(card.dataset.jumpState);
      closeAllModals();
      goTo(target);
    });
    tocCloseBtn.addEventListener("click", closeAllModals);

    // Slip inspection & Share modal close handlers
    slipCloseBtn.addEventListener("click", closeAllModals);
    shareCloseBtn.addEventListener("click", closeAllModals);

    [tocBackdrop, slipBackdrop, shareBackdrop].forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeAllModals();
      });
    });

    // Share / Save actions
    const inIframe = (() => {
      try {
        return window.self !== window.top;
      } catch {
        return true;
      }
    })();

    downloadStandaloneLink.addEventListener("click", (e) => {
      if (window.__STANDALONE_BOOK__ === true) {
        e.preventDefault();
        const clone = document.documentElement.cloneNode(true);
        clone.querySelectorAll(".modal-backdrop").forEach((el) => el.setAttribute("hidden", ""));
        const cStatus = clone.querySelector("#share-status");
        if (cStatus) {
          cStatus.setAttribute("hidden", "");
          cStatus.textContent = "";
        }
        const cBody = clone.querySelector("body");
        if (cBody) {
          cBody.classList.remove("book-open");
          cBody.classList.add("book-closed");
        }
        const cFront = clone.querySelector("#front-cover");
        const cOpen = clone.querySelector("#open-book");
        const cBack = clone.querySelector("#back-cover");
        if (cFront) cFront.removeAttribute("hidden");
        if (cOpen) cOpen.setAttribute("hidden", "");
        if (cBack) cBack.setAttribute("hidden", "");

        const html = "<!DOCTYPE html>\n" + clone.outerHTML;
        const blob = new Blob([html], { type: "text/html;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Magic-Doesnt-Melt.html";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
      }

      if (inIframe) {
        setShareStatus(
          "Download requested — if this embedded preview pane blocks file downloads, open the preview in a full browser tab (pop-out icon) or grab magic-doesnt-melt.html directly from the files panel."
        );
      } else {
        setShareStatus("Downloading Magic-Doesnt-Melt.html…");
      }
    });

    if (downloadPdfLink) {
      downloadPdfLink.addEventListener("click", (e) => {
        if (window.__STANDALONE_BOOK__ === true && window.location.protocol === "file:") {
          e.preventDefault();
          setShareStatus("Opening browser Print / Save as PDF dialog…");
          closeAllModals();
          setTimeout(() => window.print(), 80);
          return;
        }
        if (inIframe) {
          setShareStatus(
            "PDF download requested — if this embedded preview pane blocks file downloads, open the preview in a full browser tab (pop-out icon) or grab magic-doesnt-melt.pdf directly from the files panel."
          );
        } else {
          setShareStatus("Downloading Magic-Doesnt-Melt.pdf…");
        }
      });
    }

    printKeepsakeBtn.addEventListener("click", () => {
      if (inIframe) {
        setShareStatus(
          "If the print dialog doesn’t appear inside this embedded preview pane, use Download Keepsake PDF above or pop out into a full browser tab."
        );
        setTimeout(() => {
          try {
            window.print();
          } catch {
            // Ignore blocked print in restricted iframe
          }
        }, 60);
      } else {
        closeAllModals();
        setTimeout(() => window.print(), 80);
      }
    });

    copyLinkBtn.addEventListener("click", async () => {
      const isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";
      if (!isHttp) {
        copyLinkTitle.textContent = "Opened as a local file";
        copyLinkSubtitle.textContent = "Send the downloaded .html file directly, or upload it to Netlify Drop!";
        return;
      }
      try {
        await navigator.clipboard.writeText(window.location.href);
        copyLinkTitle.textContent = "Link copied!";
        copyLinkSubtitle.textContent = "Ready to paste and share this exact page.";
        setTimeout(() => {
          copyLinkTitle.textContent = "Copy Current Page Link";
          copyLinkSubtitle.textContent = "Share a direct link to this spread or open cover";
        }, 2500);
      } catch {
        copyLinkTitle.textContent = "Copy URL from browser bar";
        copyLinkSubtitle.textContent = window.location.href;
      }
    });

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      const anyModalOpen = !tocBackdrop.hidden || !slipBackdrop.hidden || !shareBackdrop.hidden;
      if (e.key === "Escape") {
        if (anyModalOpen) {
          e.preventDefault();
          closeAllModals();
        }
        return;
      }
      if (anyModalOpen) return;

      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        goTo(currentState + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goTo(currentState - 1);
      } else if (e.key === " ") {
        if (document.activeElement && document.activeElement.tagName === "BUTTON") return;
        e.preventDefault();
        goTo(currentState + 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        goTo(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goTo(10);
      }
    });

    // Touch horizontal swipe navigation
    let touchStartX = 0;
    let touchStartY = 0;
    let touchTracking = false;

    const stage = document.getElementById("reading-stage");
    stage.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchTracking = true;
      },
      { passive: true }
    );

    stage.addEventListener(
      "touchend",
      (e) => {
        if (!touchTracking || e.changedTouches.length !== 1) return;
        touchTracking = false;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) goTo(currentState + 1);
          else goTo(currentState - 1);
        }
      },
      { passive: true }
    );

    window.addEventListener("hashchange", () => {
      const target = stateFromHash();
      if (target !== currentState) goTo(target);
    });
  }

  // =========================================================
  // INIT
  // =========================================================
  function init() {
    buildProgressDots();
    buildTOC();
    buildPrintEdition();

    const startState = stateFromHash();
    currentState = startState;
    if (startState >= 1 && startState <= 9) {
      renderStaticSpread(startState);
    }
    showOnlyPanel(startState);
    updateUIState();
    wireEvents();
    initAmbientMotes();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
