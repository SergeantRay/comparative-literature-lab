const VIEW_ORDER = ["home", "compare", "persepolis", "godot", "kitchen", "paper2"];

const BOOK_ORDER = ["persepolis", "godot", "kitchen"];

const BOOKS = {
  persepolis: {
    id: "persepolis",
    short: "Persepolis",
    title: "The Complete Persepolis",
    author: "Marjane Satrapi",
    cover: "assets/persepolis.png",
    accent: "#d7a13b",
    tint: "#f6ecd4",
    genre: "Graphic memoir",
    lensNames: ["Power", "Ritual", "Grief", "Identity", "Memory", "Home", "Objects", "Form"],
    tagline: "Graphic memoir of childhood, revolution, war, exile, and return in Iran and Vienna.",
    planning: {
      author: "Marjane Satrapi (born 1969) grew up in Tehran in a politically engaged, modern family. Persepolis was first published in French as a serialized graphic memoir before appearing in English as a two-volume work.",
      context: "Iran and Vienna, 1969-1994. The memoir moves through the 1979 Revolution, compulsory veiling, the Iran-Iraq War, exile, return, university, marriage, and divorce.",
      pov: "First-person graphic memoir. Young Marjane focalizes the remembered scene, while adult captions and retrospective framing supply a second layer of judgment.",
      structure: "Episodic chapters composed in black-and-white panels. The Complete Persepolis combines The Story of a Childhood and The Story of a Return. Gutters, framing returns, and two-part movement connect personal memory to public history.",
      characters: [
        ["Marjane", "Narrator and protagonist who moves from revolutionary play to political understanding, exile, and return."],
        ["Marjane's parents", "Educated, secular, and politically active, they resist the regime while remaining entangled in class privilege."],
        ["Uncle Anoosh", "Political prisoner and hero whose execution destroys Marjane's heroic fantasy and her childhood faith."],
        ["Mehri", "The family maid, whose blocked romance exposes class hierarchy inside the revolutionary household."],
        ["Mrs Nasrine", "Her son receives a plastic key to paradise, and her grief exposes the state's exploitation of poor children."]
      ],
      conflicts: [
        "Marjane versus state authority: clothing, schooling, behaviour, and movement are regulated.",
        "Private family life versus public conformity: music, parties, alcohol, and Western objects become secret acts.",
        "Revolutionary ideals versus class inequality: political resistance does not erase hierarchy inside the family.",
        "Childhood understanding versus adult knowledge: retrospective captions expose the gap between experience and insight.",
        "Exile versus belonging: Vienna offers escape but not stable identity, while return restores Iran but not a simple home."
      ],
      notableCraft: [
        "Adult-child double focalization creates retrospective irony.",
        "Black-and-white iconicity simplifies figures without removing historical specificity.",
        "Panel scale, negative space, and implied camera angle figure vulnerability and power.",
        "Gutters make the reader infer connections across memory.",
        "Framing returns turn repetition into revised understanding.",
        "Recurring objects, especially the veil, key, bread swan, and passport, compress political systems."
      ],
      nuggets: [
        ["One can forgive but one should never forget.", "Dedication"],
        ["We didn't really like to wear the veil, especially since we didn't understand why we had to.", "'The Veil'"],
        ["Execution in the name of freedom.", "'The Bicycle' / 'The Veil' sequence"],
        ["I wanted to be justice, love, and the wrath of God all in one.", "Childhood self-description"],
        ["The reason for my shame and for the revolution is the same: the difference between social classes.", "'The Letter'"],
        ["I love the King, he was chosen by God.", "Marjane repeats what school has taught her"]
      ]
    },
    identity: [
      ["Form", "Graphic memoir in two linked movements"],
      ["Published", "French 2000-2004, English translation 2003-2005"],
      ["Setting", "Tehran and Vienna, 1969-1994"],
      ["Narrative", "Adult Marjane retrospectively frames her younger self"],
      ["Structure", "Episodic chapters, black-and-white comics"],
      ["Core conflict", "Private selfhood under public regulation"]
    ],
    overview: {
      thesis: "Satrapi makes the personal political: clothes, baths, keys, tapes, passports, and family rituals become the visible sites where the state, class, war, and memory enter ordinary life.",
      formClaim: "The memoir does not simply report history in pictures. Panel scale, gutters, repeated icons, captions, and the gap between the child's view and the adult's judgment make memory itself an analytical form.",
      examFrame: "The strongest Satrapi answers do not stop at the veil or the key. They explain how a graphic choice positions the reader to see what the child cannot yet understand.",
      method: [
        "Read the child's experience and the adult caption as two layers, then name the irony created by their gap.",
        "Before naming a theme, describe the visual choice: scale, negative space, framing, contrast, gutter, or return.",
        "Separate what the panel shows, what is historically documented, and what survives as family testimony."
      ],
      signatureMoves: [
        {
          title: "Double focalization",
          text: "Young Marjane acts inside the scene while the adult narrator and reader understand its consequences."
        },
        {
          title: "Iconic simplification",
          text: "Black-and-white figures turn a specific Iranian childhood into an accessible emblem while historical captions keep it rooted in place."
        },
        {
          title: "Object as political evidence",
          text: "The veil, key, bread swan, cigarette, tape, and passport compress large systems into visible, repeatable things."
        },
        {
          title: "Fragments that accumulate",
          text: "Episodic chapters and gutters ask the reader to connect private memory to public history rather than wait for a single total explanation."
        }
      ]
    },
    evidence: [
      {
        title: "The Veil",
        anchor: "Chapter 1, around p. 7",
        what: "Girls are veiled at school and bilingual schools close. Playground play continues beside compulsory public conformity.",
        choice: "Opening visual repetition, simplified icons, captions, and a playful child's voice",
        effect: "The garment becomes a public grammar of gender discipline, while the child's matter-of-fact tone exposes how quickly coercion can be normalized.",
        compare: "Compare forced visibility with Eriko's self-authored womanhood or Lucky's costume-like subjugation.",
        tags: ["power", "gender", "childhood", "appearance"],
        lens: "power"
      },
      {
        title: "The Bicycle ending",
        anchor: "Chapter 2, around pp. 20-21",
        what: "Marjane imagines herself as a revolutionary hero, searches for God, and marches toward her parents demanding to join the protest.",
        choice: "Nine-panel sequence, relative size, negative space, growing black background, sound effect, tier return",
        effect: "The sequence visually tracks false empowerment: the child reads her demand as heroic, while the framing return creates adult irony about its danger.",
        compare: "Compare with Mikage's night journey: both turn a childlike imagined role into sudden action, but only Satrapi's panels ironize the actor's understanding.",
        tags: ["childhood", "revolution", "irony", "framing"],
        lens: "form"
      },
      {
        title: "The Water Cell and the bath",
        anchor: "Chapter 3, around p. 22",
        what: "Marjane learns that Reza Shah imprisoned her grandfather in a water-filled cell. She runs a deep bath until her hands wrinkle.",
        choice: "Symbolic water, bodily reenactment, layered generational memory",
        effect: "Water, normally cleansing, becomes slow violence, and the bath makes inherited history physical, so empathy becomes something the child does with her body.",
        compare: "Compare with Beckett's hungry bodies or Mikage's tactile grieving: all three treat history or loss as a condition felt before it can be fully explained.",
        tags: ["memory", "body", "history", "empathy"],
        lens: "memory"
      },
      {
        title: "Persepolis and foreign power",
        anchor: "Chapter 4, around pp. 23-27",
        what: "The narrative connects Reza Shah's rise to British and other foreign interests in Iranian oil.",
        choice: "Expository family history, caption, selective visual emphasis",
        effect: "The title now names contested national history rather than a neutral place, exposing how foreign domination and local authoritarianism can reinforce each other.",
        compare: "Compare with Godot's refusal to name the source of suffering: Satrapi explains a political world, while Beckett withholds explanation.",
        tags: ["history", "power", "nationalism", "memory"],
        lens: "power"
      },
      {
        title: "The Letter",
        anchor: "Chapter 5, around p. 33",
        what: "Marjane helps the family maid Mehri write to a neighbour. Her father ends the relationship by revealing class difference.",
        choice: "Domestic anecdote, dialogue, juxtaposition of revolutionary ideals and household hierarchy",
        effect: "The episode exposes the gap between political liberation and lived inequality, qualifying any reading of the family as simply heroic.",
        compare: "Compare with Kitchen's chosen family, where care crosses biological boundaries, yet class and gender pressures still structure who can act.",
        tags: ["class", "family", "inequality", "innocence"],
        lens: "power"
      },
      {
        title: "Anoosh, Moscow, and the bread swan",
        anchor: "Chapters 7-8, around pp. 51-74",
        what: "Uncle Anoosh returns as a political prisoner and hero, gives Marjane a bread swan, and is later executed by the new regime.",
        choice: "Character foil, object symbolism, narrative betrayal, changing scale of heroism",
        effect: "Marjane's heroic fantasy collapses into political betrayal. The swan preserves evidence of creative dignity that imprisonment cannot fully erase.",
        compare: "Compare with Godot's Lucky: both texts ask whether a person can retain interior life when an authority reduces them to a role.",
        tags: ["heroism", "betrayal", "art", "family"],
        lens: "grief"
      },
      {
        title: "The Key",
        anchor: "Chapter segment around pp. 85-114",
        what: "Poor boys receive gold-painted plastic keys promising paradise if they die clearing minefields.",
        choice: "Satire, cheap material object, religious rhetoric, class contrast",
        effect: "The sacred promise is exposed as manufactured propaganda. The object's cheapness and class distribution reveal who is asked to sacrifice.",
        compare: "Compare with Godot's promised tomorrow: both texts sustain hope through a message that transfers value away from the present.",
        tags: ["war", "religion", "propaganda", "class"],
        lens: "objects"
      },
      {
        title: "The Cigarette",
        anchor: "Chapter 12, around p. 115",
        what: "Marjane skips school, eats an illegal hamburger, returns to her mother's anger, and smokes a stolen cigarette.",
        choice: "Small rebellious object, deflated comic action, private/public rule contrast",
        effect: "The gesture is resistance and immaturity at once. It shows how ordinary adolescence becomes politically charged under constant regulation.",
        compare: "Compare with Estragon's boots: both are comic objects of habit and self-assertion that fail to produce real freedom.",
        tags: ["rebellion", "adolescence", "risk", "identity"],
        lens: "ritual"
      },
      {
        title: "The Passport",
        anchor: "Chapter 13, around p. 122",
        what: "Uncle Taher needs a passport for heart surgery, but the document arrives too late.",
        choice: "Bureaucratic delay, object symbolism, domestic grief against state procedure",
        effect: "Bureaucracy becomes slow violence. Mobility is shown as a life-and-death privilege, not an abstract right.",
        compare: "Compare with Kitchen's refusal to wait for rescue when Mikage crosses distance herself.",
        tags: ["bureaucracy", "death", "mobility", "family"],
        lens: "home"
      },
      {
        title: "Kim Wilde and the punk raid",
        anchor: "Chapter 14, around p. 130",
        what: "Western tapes, posters, and clothing become forbidden signs of identity, and a raid turns private taste into public danger.",
        choice: "Contraband motif, visual signs, spatial contrast between home and street, satire",
        effect: "Western culture does not simply equal freedom. It becomes an experiment in selfhood entangled with consumerism, surveillance, and risk.",
        compare: "Compare with Eriko's self-authored femininity: Satrapi shows identity under surveillance, while Yoshimoto imagines identity asserted through care.",
        tags: ["identity", "culture", "surveillance", "rebellion"],
        lens: "identity"
      },
      {
        title: "The Shabbat and the bombing",
        anchor: "Chapter 15, around p. 139",
        what: "Bombs reach Tehran, the Satrapis' Jewish neighbours lose their home, and Marjane sees the body of her friend Neda in the rubble.",
        choice: "Juxtaposition of ordinary family life and sudden violence, close-up, absence",
        effect: "War becomes indiscriminate and intimate at once. The child's glimpse of the body collapses political distance into irreversible personal loss.",
        compare: "Compare with Eriko's murder: both texts insist that abstract violence ends in a specific, loved body.",
        tags: ["war", "death", "family", "body"],
        lens: "grief"
      },
      {
        title: "The Dowry and departure",
        anchor: "Chapter 16, around p. 147, The Story of a Return",
        what: "The family sends Marjane to Vienna, and later she returns, studies, marries, divorces, and leaves again.",
        choice: "Two-part structure, threshold scenes, recurring veil, adult retrospect",
        effect: "Exile becomes neither clean escape nor simple victimhood. Home and foreignness keep changing places as identity becomes layered across borders.",
        compare: "Compare with Godot's placeless road and Kitchen's portable domestic care.",
        tags: ["exile", "belonging", "gender", "adulthood"],
        lens: "home"
      }
    ],
    motifs: [
      {
        name: "The veil",
        literal: "A compulsory garment, then a recurring visual marker of public identity and private adjustment.",
        development: "It regulates women's visibility, but its imperfect wearing and later return also show adaptation rather than pure submission.",
        move: "The veil works less as a fixed symbol of Islam than as a visual grammar for state power, gender, visibility, and compromise.",
        compare: "Kitchen: Eriko claims femininity as authorship rather than accepting a script assigned by others."
      },
      {
        name: "Water and the bath",
        literal: "The grandfather's prison cell returns as Marjane's imaginative bath.",
        development: "Water moves from ordinary domestic cleansing to slow torture and then to sympathetic reenactment.",
        move: "Satrapi materializes inheritance through the child's skin, turning political history into bodily knowledge.",
        compare: "Kitchen: tactile verbs similarly make grief something the body performs rather than a concept it explains."
      },
      {
        name: "The bread swan",
        literal: "Anoosh shapes prison bread into a swan and gives it to Marjane.",
        development: "The fragile object survives as a trace of creativity, tenderness, and dignity before and after political betrayal.",
        move: "Art is evidence that an imprisoned person is not reducible to the category imposed by the state.",
        compare: "Godot: Lucky's broken monologue asks the opposite question - what happens when expressive selfhood is exhausted?"
      },
      {
        name: "The plastic key",
        literal: "A gold-painted cheap key promises paradise to poor boys sent toward death.",
        development: "The state converts a sacred promise into an object of child sacrifice and class selection.",
        move: "The key exposes how propaganda works through material promises, not only abstract belief.",
        compare: "Godot: the repeated message 'tomorrow' similarly sustains hope while postponing evidence."
      },
      {
        name: "The cigarette",
        literal: "Marjane smokes a stolen cigarette after a sequence of forbidden small acts.",
        development: "The act claims adulthood while proving how childish and constrained the available rebellion remains.",
        move: "The object carries agency and immaturity together, preventing a one-sided reading of resistance.",
        compare: "Godot: the boots are a similarly comic object that promises control and produces stasis."
      },
      {
        name: "God",
        literal: "An imaginary childhood companion who talks with Marjane before disappearing after Anoosh's execution.",
        development: "God changes with Marjane's sense of justice, moving from intimate certainty to political irrelevance.",
        move: "The personal figure records the failure of inherited frameworks to explain the state's violence.",
        compare: "Godot: the absent Godot is a structural absence rather than a personal companion, yet both leave characters waiting on an unverified promise."
      },
      {
        name: "Contraband culture",
        literal: "Tapes, posters, clothes, sneakers, and alcohol circulate privately as forbidden Western signs.",
        development: "Home becomes a hidden stage for identity, but pleasure also exposes surveillance, consumer desire, and class privilege.",
        move: "Private taste becomes political because the state treats ordinary signs as threats to its authority.",
        compare: "Kitchen: food and domestic objects become a private language of care, but not mainly a language of prohibited identity."
      },
      {
        name: "Black, white, and the gutter",
        literal: "A black-and-white palette, blank gutters, and simplified figures organize nearly every page.",
        development: "Contrast clarifies political binaries while character complexity and ironic captions prevent simple moral certainty.",
        move: "Graphic reduction is analytical: it makes patterns visible and forces the reader to infer what lies between panels.",
        compare: "Godot: the bare stage similarly removes detail so that repetition, props, and gesture can carry the argument."
      },
      {
        name: "Framing and return",
        literal: "Chapters and sequences echo opening images or panels near their end.",
        development: "Return does not close meaning, and it reveals how little the child understood at the start and how much the reader has learned.",
        move: "Framing produces retrospective irony, making time and interpretation visible within the page.",
        compare: "Godot: Act II returns to Act I's road, tree, pairs, and message with destabilizing differences."
      }
    ],
    techniques: [
      {
        name: "Adult-child double focalization",
        definition: "The reader experiences a scene through a younger Marjane while an adult narrative intelligence frames its significance.",
        evidence: "The opening veil scene and the closing return to the end of 'The Bicycle'",
        effect: "Positioning the reader between the child's sincerity and the adult's knowledge produces irony, empathy, and critical distance at once.",
        model: "Satrapi's double focalization ironizes Marjane's heroic pose without mocking her, so the reader judges the political danger more fully than the child can.",
        useFor: "Memory, reliability, childhood, irony, political misunderstanding"
      },
      {
        name: "Graphic iconicity and black-and-white contrast",
        definition: "Simplified figures and stark tonal contrast reduce naturalistic detail while preserving crisp differences.",
        evidence: "The repeated veiled schoolgirls and the alternating black-and-white backgrounds of 'The Bicycle'",
        effect: "The style makes the story immediately legible and universal, while historical anchors prevent it from becoming politically abstract.",
        model: "Iconic simplification makes the child's political education feel universally readable, but captions continually reattach that simplicity to Iranian history.",
        useFor: "Style, accessibility, universal and specific, moral pressure"
      },
      {
        name: "Panel scale, negative space, and camera angle",
        definition: "The size of a figure, the amount of empty panel space, and the implied viewing angle organize power and vulnerability.",
        evidence: "Tiny Marjane against an enormous God, her enlarged posture in panel seven of 'The Bicycle'",
        effect: "Relative size makes inner confidence visible, while empty space and downward angles can figure loneliness, naivety, or adult authority.",
        model: "By shrinking Marjane beside an oversized God and then enlarging her alone, Satrapi diagrams a temporary shift from dependence to imagined mastery.",
        useFor: "Close visual analysis, power, childhood, emotion"
      },
      {
        name: "Gutter, closure, and episodic structure",
        definition: "White space between panels and gaps between chapters invite the reader to infer causal, emotional, or historical connections.",
        evidence: "Transitions between the playground and home, and between self-contained chapters",
        effect: "The reader actively assembles history from fragments, mirroring how memory and political knowledge are acquired unevenly.",
        model: "The gutter makes historical understanding an act of readerly closure: what is absent between panels must be inferred rather than passively received.",
        useFor: "Structure, memory, fragmentation, reader response"
      },
      {
        name: "Framing effect and tier return",
        definition: "A later panel echoes the composition or position of an earlier one, turning repetition into revision.",
        evidence: "The nine-panel ending of 'The Bicycle' returns to its opening tier",
        effect: "The visual return measures what has changed in Marjane's confidence and what has not changed in her understanding.",
        model: "The tier return functions as retrospective irony: the composition repeats, but the adult reader now sees the danger the child turns into heroism.",
        useFor: "Endings, circles, development, irony"
      },
      {
        name: "Caption-image counterpoint",
        definition: "Narration, dialogue, and image pull in different directions instead of simply duplicating one another.",
        evidence: "Childish declarations placed beside adult historical explanation or wordless political violence",
        effect: "The gap creates irony and makes the reader compare what is said, seen, and later understood.",
        model: "Caption and image do not illustrate one another, and their counterpoint forces the reader to judge the distance between experience and understanding.",
        useFor: "Narration, irony, perspective, close reading"
      },
      {
        name: "Satire and incongruity",
        definition: "Comic simplification, flat delivery, or childish literalism exposes the absurd logic of authority.",
        evidence: "The gold-painted key, revolutionary costume play, and the phrase 'Execution in the name of freedom'",
        effect: "Humour prevents suffering from becoming spectacle and makes ideology appear ridiculous as well as dangerous.",
        model: "Satrapi's incongruity exposes propaganda by taking its logic literally, so laughter becomes a form of political critique.",
        useFor: "Tone, propaganda, humour, critique"
      },
      {
        name: "Recurring object symbolism",
        definition: "A concrete thing returns with new meaning attached to changing historical circumstances.",
        evidence: "The veil, bread swan, plastic key, cigarette, and passport",
        effect: "Objects carry abstract systems in portable form and let the reader trace change without long exposition.",
        model: "The plastic key condenses religion, war, class, and propaganda into one cheap object, making state sacrifice visible and satirical.",
        useFor: "Symbolism, war, power, class, memory"
      },
      {
        name: "Juxtaposition of ordinary life and violence",
        definition: "Play, meals, family rituals, and jokes are placed beside coercion, bombing, or death.",
        evidence: "Playground scenes beside political protest, the Shabbat meal interrupted by bombing",
        effect: "The proximity makes violence intrude on the everyday rather than remain a separate historical event.",
        model: "Satrapi's juxtaposition refuses the safety of distance: the same page can hold a child's game and the machinery that will end a life.",
        useFor: "War, childhood, domesticity, tonal complexity"
      }
    ],
    themes: [
      {
        name: "The personal is political",
        claim: "Private life cannot be separated from the state because clothing, school, food, movement, and family rituals are all regulated.",
        evidence: "The veil, the passport, the punk raid, and the family's secret parties turn ordinary choices into political acts.",
        counterpoint: "The memoir also shows complicity inside the family: the Satrapis oppose the state while reproducing class hierarchy.",
        compare: "Kitchen makes domestic practice a site of care, while Satrapi shows that the domestic is never politically neutral.",
        lens: "power"
      },
      {
        name: "Memory as counter-history",
        claim: "The memoir preserves unofficial experience against both state propaganda and the simplifying gaze of outsiders.",
        evidence: "The dedication, adult captions, family testimony, and repeated return to fragments of childhood make memory an ethical act.",
        counterpoint: "Memory remains selective and constructed, and the three layers of page, archive, and family story must not be collapsed.",
        compare: "Godot shows memory failing into repetition, while Kitchen shows sensory memory reactivating attachment.",
        lens: "memory"
      },
      {
        name: "Gendered bodies under power",
        claim: "Women's and girls' bodies become direct sites where the state displays and tests authority.",
        evidence: "Compulsory veiling, segregated schooling, morality policing, and the vulnerability of women prisoners.",
        counterpoint: "Gender is not identical across the text: age, class, and exile change Marjane's freedom and risk.",
        compare: "Kitchen makes gender a question of authored identity and care, while Godot exposes masculinity as a failing performance of mastery.",
        lens: "identity"
      },
      {
        name: "Childhood interrupted by history",
        claim: "War and revolution accelerate Marjane's growth while denying her the understanding that adulthood is supposed to provide.",
        evidence: "She plays at revolution, mourns Anoosh, smokes to claim adulthood, and is sent into exile.",
        counterpoint: "The child's limited view is not only loss, and it also exposes adult politics through literalism and irony.",
        compare: "Mikage's coming of age is driven by grief rather than the state, but both narratives make growth begin with loss.",
        lens: "form"
      },
      {
        name: "Class and unequal sacrifice",
        claim: "Political liberation does not automatically erase the hierarchies inside society and the home.",
        evidence: "Mehri's blocked romance, poor boys receiving plastic keys, and unequal access to passports.",
        counterpoint: "The family's private resistance is still enabled by education, money, and mobility denied to others.",
        compare: "Both Satrapi and Yoshimoto use food and domestic care to expose who can belong and who must sacrifice.",
        lens: "power"
      },
      {
        name: "Exile and unstable belonging",
        claim: "Neither Iran nor Vienna offers a clean home, and identity becomes layered and mobile across multiple cultural scripts.",
        evidence: "Marjane leaves, struggles to belong, returns, wears the veil again, and eventually leaves once more.",
        counterpoint: "Exile can protect the body while intensifying loneliness, self-estrangement, and political guilt.",
        compare: "Kitchen turns home into a portable practice of care, while Godot removes home altogether and leaves a bare road.",
        lens: "home"
      },
      {
        name: "Art and residual humanity",
        claim: "Creative acts preserve dignity when political systems try to reduce people to prisoners, martyrs, or enemies.",
        evidence: "Anoosh's bread swan and Satrapi's own act of drawing memory as testimony.",
        counterpoint: "Art does not reverse death or erase complicity, and it offers fragile evidence rather than redemption.",
        compare: "Mikage's cooking is practical art that restores appetite, while Lucky's failed language shows expression under extreme pressure.",
        lens: "grief"
      }
    ]
  },

  godot: {
    id: "godot",
    short: "Waiting for Godot",
    title: "Waiting for Godot",
    author: "Samuel Beckett",
    cover: "assets/godot.png",
    accent: "#6f9faa",
    tint: "#e2edf0",
    genre: "Tragicomedy / Theatre of the Absurd",
    lensNames: ["Power", "Ritual", "Grief", "Identity", "Memory", "Home", "Objects", "Form"],
    tagline: "Two-act tragicomedy about waiting, habit, companionship, power, and uncertain meaning.",
    planning: {
      author: "Samuel Beckett (1906-1989) was an Irish writer based in Paris. He wrote Waiting for Godot in French in 1948-1949 and later translated it into English.",
      context: "An unnamed country road beside a single tree, at evening and then 'the next day.' The play avoids historical specificity and was first performed in Paris in 1953.",
      pov: "Dramatic form with no narrator. Perspective is produced through dialogue, stage directions, silence, blocking, entrances, exits, and the audience's relation to duration.",
      structure: "Two acts that repeat the same setting, pairs, visitor pattern, and message with destabilizing differences. The play withholds climax, arrival, and linear progress.",
      characters: [
        ["Vladimir", "More reflective and memory-conscious, he depends on Estragon and needs recognition from others."],
        ["Estragon", "Bodily absorbed, forgetful, and resistant to waiting, he repeatedly wants to leave but remains."],
        ["Pozzo", "Master who performs authority, then becomes blind, dependent, and uncertain in Act II."],
        ["Lucky", "Subordinate figure controlled by rope and command, whose monologue parodies total explanation."],
        ["Godot", "Absent organizing figure whose promise of arrival keeps waiting and interpretation in motion."],
        ["The Boy", "Messenger who repeats that Godot will come tomorrow and whose identity and memory remain uncertain."]
      ],
      conflicts: [
        "Waiting for Godot versus acting or leaving.",
        "Vladimir's need for companionship versus Estragon's desire for escape.",
        "Pozzo's mastery versus Lucky's dependence, and reversal exposes both as trapped.",
        "Speech versus embodied action, especially in the final non-departure.",
        "Human need for meaning versus a world that supplies no verifiable explanation."
      ],
      notableCraft: [
        "Two-act repetition-with-difference replaces progress with recursive time.",
        "Stage directions contradict dialogue and make the body carry meaning.",
        "Pause and silence make duration audible.",
        "Vaudeville timing produces tragicomic uncertainty.",
        "Props such as rope, hats, boots, bones, and tree turn abstractions into stage action.",
        "Role-play reveals identity as performative and domination as repeatable."
      ],
      nuggets: [
        ["Nothing to be done.", "Act I opening"],
        ["We always find something, eh Didi, to give us the impression we exist.", "Act II"],
        ["Habit is a great deadener.", "Vladimir, Act II"],
        ["They do not move.", "Final stage direction"],
        ["One day we were born, one day we shall die, the same day, the same second.", "Pozzo, Act II"],
        ["Hope deferred maketh the something sick.", "Vladimir's biblical echo, Act I"]
      ]
    },
    identity: [
      ["Form", "Two-act tragicomedy, Theatre of the Absurd"],
      ["Published", "1953 in French, later translated into English by Beckett"],
      ["Setting", "A country road, one tree, unspecified time"],
      ["Narrative", "No narrator, so dialogue, gesture, and stage directions carry perspective"],
      ["Structure", "Two acts repeating with unstable differences"],
      ["Core conflict", "Waiting for meaning versus acting in an indifferent world"]
    ],
    overview: {
      thesis: "Beckett makes inaction formal: the play withholds arrival, progress, and stable explanation, while repeated stage business reveals how habit creates the impression of existence without creating change.",
      formClaim: "Drama is the argument. Because there is no narrator to explain the world, pauses, props, entrances, blocking, and failed exits make uncertainty and stalled time directly visible to the audience.",
      examFrame: "Do not treat symbols as a code. Anchor every reading of rope, hat, boots, tree, or Godot in an onstage action, then explain what that action does to time, power, or recognition.",
      method: [
        "Read Act II against Act I as repetition with difference: ask what recurs, what fails to return, and what cannot be remembered.",
        "Treat stage directions, pauses, and blocking as textual evidence that can contradict dialogue.",
        "Ask what the audience experiences through duration, not only what the characters say they mean."
      ],
      signatureMoves: [
        {
          title: "Waiting as structure",
          text: "Godot's absence organizes plot, speech, habit, and the audience's own expectation of arrival."
        },
        {
          title: "Repetition with difference",
          text: "Act II repeats the road, tree, pair, visitors, and message, but leaves progress and identity uncertain."
        },
        {
          title: "Props that perform abstraction",
          text: "Rope, boots, bones, hats, and the tree turn power, habit, hunger, thought, and time into visible stage action."
        },
        {
          title: "Tragicomedy as collision",
          text: "Vaudeville timing makes suffering funny without resolving it, unsettling the audience's emotional judgment."
        }
      ]
    },
    evidence: [
      {
        title: "Opening: the boot",
        anchor: "Act I, opening pages",
        what: "Estragon struggles to remove a boot and says 'Nothing to be done.' Vladimir says he thought Estragon had gone forever.",
        choice: "Echoed phrase, trivial physical action, dependence revealed before history",
        effect: "A failed bodily task becomes an emblem of stalled effort, while the pair's mutual dependence is established through absence and return.",
        compare: "Compare with Marjane's cigarette and Mikage's cleaning: all three use a small physical act to make a larger condition visible.",
        tags: ["habit", "body", "dependence", "stasis"],
        lens: "ritual"
      },
      {
        title: "Waiting without orientation",
        anchor: "Act I, extended opening dialogue",
        what: "They wait for Godot but are unsure of the day, place, request, and promised outcome.",
        choice: "Exposition withheld, contradictory dialogue, uncertain temporal references",
        effect: "The play denies the stable coordinates of conventional plot, making waiting itself the only reliable condition.",
        compare: "Compare with Satrapi's named historical world: both represent uncertainty, but Satrapi supplies context that Beckett systematically removes.",
        tags: ["waiting", "uncertainty", "meaning", "time"],
        lens: "memory"
      },
      {
        title: "Companionship and threatened separation",
        anchor: "Act I, repeated exchanges around sleep and leaving",
        what: "Vladimir wakes Estragon when lonely, and they propose separation, discuss hanging, and remain together.",
        choice: "Repetition, contradiction between speech and action, comic timing",
        effect: "Their bond is necessary but irritable, neither pure friendship nor simple captivity, and it is a survival structure made of talk, need, and recognition.",
        compare: "Compare with Mikage and Yuichi: both texts make care necessary, but Yoshimoto gives it transformative action while Beckett traps care in repetition.",
        tags: ["companionship", "dependence", "recognition", "care"],
        lens: "grief"
      },
      {
        title: "Pozzo and Lucky enter",
        anchor: "Act I, first entrance of the second pair",
        what: "Pozzo drives Lucky with a rope and whip, and Lucky carries baggage and obeys commands such as 'Up pig' and 'Think.'",
        choice: "Blocking, prop symbolism, costume and command, parallel pairs",
        effect: "Power is staged as a physical bond and performance. Pozzo's mastery dehumanizes Lucky, yet Pozzo depends on Lucky to enact the role of master.",
        compare: "Compare with the Iranian state's external regulation in Persepolis, while Beckett makes domination relational rather than institutional.",
        tags: ["power", "control", "performance", "dependence"],
        lens: "power"
      },
      {
        title: "Bones and scarcity",
        anchor: "Act I, after Pozzo eats",
        what: "Pozzo discards chicken bones, and Estragon begs for them, while Vladimir protests the treatment of Lucky.",
        choice: "Prop symbolism, status contrast, comic degradation, dialogue register",
        effect: "Food makes hierarchy and dignity bodily. The scene is funny and humiliating at once, showing how quickly inequality appears even in an empty world.",
        compare: "Compare with Kitchen's food, where meals create care, while Beckett turns food into evidence of domination and hunger.",
        tags: ["food", "class", "dignity", "pathos"],
        lens: "objects"
      },
      {
        title: "Hats and Lucky's monologue",
        anchor: "Act I, Pozzo's entertainment",
        what: "Lucky needs his hat to think and delivers a torrent of philosophy, religion, and unfinished claims, and removing the hat silences him.",
        choice: "Prop symbolism, monologue, parodic register, abrupt stage action",
        effect: "Thought becomes a role triggered by a prop. The monologue overwhelms without clarifying, parodying the desire for total explanation.",
        compare: "Compare with Satrapi's captions: both texts stage the limit of explanatory language, but Satrapi's counterpoint produces irony rather than collapse.",
        tags: ["language", "thought", "identity", "absurdity"],
        lens: "form"
      },
      {
        title: "Act I Boy and the promise of tomorrow",
        anchor: "End of Act I",
        what: "The Boy says Godot will not come today but will surely come tomorrow. Vladimir asks him to tell Godot he saw them.",
        choice: "Messenger plot device, repetition, direct address, deferred arrival",
        effect: "Hope is formalized as a message. Vladimir's request for recognition turns existence into a question of whether another remembers he was seen.",
        compare: "Compare with the plastic key's promised paradise: both texts make a future reward the reason to endure the present.",
        tags: ["hope", "deferral", "recognition", "memory"],
        lens: "grief"
      },
      {
        title: "Act II opening: repetition with difference",
        anchor: "Act II, opening",
        what: "The road and tree return, now with a few leaves. Vladimir sings, Estragon has been beaten again, and the routine resumes.",
        choice: "Scenic return, minimal scenic change, song, reset dialogue",
        effect: "The slight difference makes time visible without proving progress. The leaves offer uncertain evidence of renewal rather than secure hope.",
        compare: "Compare with Kitchen's two-part structure: both repeat loss with difference, but Yoshimoto's repetition moves toward agency.",
        tags: ["time", "repetition", "change", "uncertainty"],
        lens: "memory"
      },
      {
        title: "Hat exchange and role-play",
        anchor: "Act II, before Pozzo returns",
        what: "Vladimir finds Lucky's hat, and he and Estragon rotate hats, imitate Pozzo and Lucky, and fail to hang themselves.",
        choice: "Prop play, vaudeville repetition, role reversal, failed action",
        effect: "Identity appears transferable and performative. The game passes time while revealing how thoroughly the pair have internalized domination.",
        compare: "Compare with Persepolis's costume play: both use imitation to show how children and dependants absorb available scripts of power.",
        tags: ["role-play", "habit", "power", "identity"],
        lens: "identity"
      },
      {
        title: "Pozzo and Lucky return",
        anchor: "Act II, second entrance",
        what: "Pozzo is blind, Lucky is mute, and Pozzo cannot remember yesterday. Pozzo later cries for help and all four fall.",
        choice: "Role reversal, costume and disability, blocking, unstable memory",
        effect: "Master and slave have both deteriorated. Power remains present, but as helplessness distributed across bodies that still depend on the old commands.",
        compare: "Compare with Satrapi's revolutionaries becoming new authoritarians: both works show power reproducing its structure after the roles reverse.",
        tags: ["power", "reversal", "suffering", "memory"],
        lens: "power"
      },
      {
        title: "Time, birth, grave, and habit",
        anchor: "Act II, Pozzo and Vladimir speeches",
        what: "Pozzo says one day we were born and one day we die, and Vladimir imagines humanity 'astride of a grave' and says habit is a great deadener.",
        choice: "Rhetorical monologue, register contrast, imagery of birth and grave, pause",
        effect: "Time becomes a flicker without development. Habit explains why people continue even when the structure offers no evidence of meaning.",
        compare: "Compare with Kitchen's rituals: Beckett presents repetition as deadening, while Yoshimoto tests whether repetition can become restorative.",
        tags: ["time", "habit", "nihilism", "language"],
        lens: "ritual"
      },
      {
        title: "Final non-departure",
        anchor: "End of Act II",
        what: "They plan to bring rope tomorrow, agree to leave, and remain still. The stage direction states: 'They do not move.'",
        choice: "Contradiction between dialogue and stage direction, circular ending, audience expectation withheld",
        effect: "The ending turns speech and action into opposing systems. The play closes by reopening the same wait and making the audience feel the structure.",
        compare: "Compare with Mikage's impulsive night journey: both endings turn intention into a test of whether a body will act.",
        tags: ["ending", "inaction", "habit", "audience"],
        lens: "form"
      }
    ],
    motifs: [
      {
        name: "Godot",
        literal: "The absent figure whose arrival structures the wait and whose messenger repeats a promise.",
        development: "Readings such as God, salvation, meaning, or social recognition remain possible but deliberately unverified.",
        move: "Godot works as a structural absence that keeps characters and audience interpreting, rather than as a key to a hidden answer.",
        compare: "Persepolis: God becomes a personal companion who disappears, and here absence is the organizing form from the start."
      },
      {
        name: "The tree",
        literal: "The single landmark on the stage, first bare and later carrying a few leaves.",
        development: "Its minimal change offers uncertain evidence that time has passed and that renewal remains possible.",
        move: "The tree lets Beckett stage the problem of change without converting nature into consolation.",
        compare: "Kitchen: plants and the lighthouse are more strongly restorative images, though both texts avoid easy resolution."
      },
      {
        name: "Rope, whip, and baggage",
        literal: "Pozzo leads Lucky with a rope and whip while Lucky carries everything.",
        development: "The objects reappear after Pozzo's vision and Lucky's speech deteriorate, and the physical bond outlasts the master's authority.",
        move: "The stage image makes domination relational: the master needs the bound body to perform mastery.",
        compare: "Persepolis: the veil similarly turns an abstract system into something worn on the body."
      },
      {
        name: "Hats",
        literal: "Lucky thinks only with his hat, and Vladimir and Estragon inspect and exchange hats.",
        development: "The prop moves between bodies and activates roles, imitation, and temporary identity.",
        move: "Hats make thought and selfhood look performative and transferable, undermining stable identity.",
        compare: "Persepolis: revolutionary costumes similarly let Marjane try on heroic identities she does not yet understand."
      },
      {
        name: "Boots",
        literal: "Estragon struggles to remove, wear, and finally place boots at the edge of the stage.",
        development: "The repeated pain turns an ordinary object into an index of stalled effort and unfinished obligation.",
        move: "The boots materialize the difficulty of laying down habit or moving beyond a role.",
        compare: "Kitchen: cleaning and cooking are routines that can be completed and transferred, and Estragon's routines keep failing."
      },
      {
        name: "Food and bones",
        literal: "Carrots, turnips, radishes, chicken, and bones mark scarcity, begging, and appetite.",
        development: "Pozzo's leftovers establish rank, and Lucky's refusal and Estragon's hunger make dignity bodily.",
        move: "Distribution becomes an ethical test: who eats, who throws away, and who begs reveals social power.",
        compare: "Kitchen: shared food becomes care, and in Godot, food is mostly evidence of unequal access."
      },
      {
        name: "The Boy and messages",
        literal: "A messenger repeats that Godot will come tomorrow and may or may not be the same boy.",
        development: "Vladimir's request to be seen and remembered becomes more urgent than the promised arrival.",
        move: "The messenger institutionalizes deferral, turning recognition into a meager substitute for salvation.",
        compare: "Persepolis: the plastic key also uses a promised future to ask poor children to accept present sacrifice."
      },
      {
        name: "Pauses, silence, and stage directions",
        literal: "Beckett scripts pauses, immobility, falls, and the final failure to move.",
        development: "Silence interrupts talk's attempt to fill time, while stage directions often contradict dialogue.",
        move: "Theatre itself performs waiting: language spins while bodies remain caught in recursive time.",
        compare: "Persepolis: gutters and blank spaces similarly make absence and inference part of the form."
      }
    ],
    techniques: [
      {
        name: "Two-act repetition with difference",
        definition: "Act II revisits the first act's setting, figures, message, and routines while changing specific details.",
        evidence: "The road and tree return, Pozzo is blind, Lucky mute, and the Boy claims not to have met them before.",
        effect: "The pattern replaces linear progress with recursive time and makes change itself uncertain.",
        model: "Beckett's repetition-with-difference turns structure into an argument: the second act moves in time while repeating the condition that defeats movement.",
        useFor: "Structure, time, memory, endings"
      },
      {
        name: "Stage directions as action",
        definition: "Directions for pauses, falls, looks, exits, and failed movement create meaning beyond spoken lines.",
        evidence: "The final 'They do not move' contradicts the dialogue's agreement to leave",
        effect: "Embodied action exposes the gap between intention and agency that speech tries to cover.",
        model: "The stage direction does not illustrate the dialogue, and it corrects it, making the body the final site of contradiction.",
        useFor: "Drama, endings, agency, close reading"
      },
      {
        name: "Pause and silence",
        definition: "Scripted gaps interrupt speech and force attention onto duration, discomfort, and failed communication.",
        evidence: "Pauses in the opening uncertainty, in Lucky's monologue, and before repeated decisions",
        effect: "Silence exposes the emptiness talk tries to fill and makes the audience experience time rather than merely hear about it.",
        model: "The pause makes waiting audible, converting the audience's duration into part of the play's meaning.",
        useFor: "Pacing, language, audience experience, absence"
      },
      {
        name: "Vaudeville and tragicomic repartee",
        definition: "Quick exchanges, insults, comic business, and music-hall rhythms make suffering entertaining and uncomfortable.",
        evidence: "Hat business, boot struggles, the carrot dialogue, and repeated talk of hanging",
        effect: "Comedy prevents stable emotional response and exposes how laughter can become a way of enduring or evading pain.",
        model: "The vaudeville rhythm makes cruelty comic without making it harmless, leaving the audience uncertain whether to laugh or recoil.",
        useFor: "Tone, tragicomedy, audience position, suffering"
      },
      {
        name: "Prop symbolism and blocking",
        definition: "Sparse objects and spatial arrangements give abstract relations a visible, repeatable form.",
        evidence: "Pozzo's rope and whip, Lucky's baggage, the hats, boots, tree, and bones",
        effect: "Power, habit, thought, mobility, and scarcity become actions the audience can see repeated and reversed.",
        model: "The rope condenses domination into a visible bond, so the blocking shows that Pozzo's mastery depends on the body he claims to own.",
        useFor: "Symbolism, power, staging, close analysis"
      },
      {
        name: "Role-play and theatricality",
        definition: "Characters imitate roles, exchange props, name one another, and perform routines as if following a script.",
        evidence: "Vladimir and Estragon 'play at Pozzo and Lucky', and names, hats, and commands circulate",
        effect: "Identity becomes unstable and performative, while imitation reveals how subordinates internalize dominant scripts.",
        model: "The role-play exposes domination as a repeatable performance rather than a fixed essence possessed by Pozzo.",
        useFor: "Identity, power, meta-theatre, repetition"
      },
      {
        name: "Register collapse and failed explanation",
        definition: "Philosophical, religious, and scientific language collides with comic deflation and fragmented syntax.",
        evidence: "Lucky's monologue, Vladimir's grand speeches, Pozzo's contradictory theories",
        effect: "The play parodies the desire for total explanation while showing language still necessary as a way to pass time and make contact.",
        model: "Lucky's monologue fails as explanation but succeeds as performance, revealing that thought is inseparable from role and compulsion.",
        useFor: "Language, thought, philosophy, absurdity"
      },
      {
        name: "Meta-theatrical audience waiting",
        definition: "The play makes the audience wait for the same arrival and resolution that orient the characters.",
        evidence: "Godot never arrives, Act II repeats the promise, and the ending denies departure",
        effect: "Audience expectation becomes part of the dramatic structure, implicating viewers in the search for a decisive event.",
        model: "Beckett turns the auditorium into a second waiting room, so the audience's desire for arrival helps produce the play's absurd effect.",
        useFor: "Drama, audience, endings, form as argument"
      },
      {
        name: "Doubling and role reversal",
        definition: "Parallel pairs and later reversals place characters in structural mirrors.",
        evidence: "Vladimir/Estragon mirror Pozzo/Lucky, and Pozzo becomes helpless and Lucky silent",
        effect: "The doubling destabilizes stable hierarchies and suggests that every relation of care or mastery contains dependence.",
        model: "The paired structure prevents moral superiority: Pozzo and Lucky replay the central duo's dependence in a harsher register.",
        useFor: "Character, power, structure, comparison"
      }
    ],
    themes: [
      {
        name: "Waiting and nihilism",
        claim: "Waiting fills time while repeatedly substituting for action, producing a world without secure meaning or progress.",
        evidence: "'Nothing to be done,' repeated plans, the Boy's deferred message, and the final non-movement.",
        counterpoint: "Waiting also creates companionship and ritual, and the play does not prove that meaning is absent, only that it cannot be verified.",
        compare: "Kitchen also begins in suspended time, but Mikage's rituals eventually become practices of care and movement.",
        lens: "ritual"
      },
      {
        name: "Companionship and recognition",
        claim: "The need to be seen and not left alone is fundamental, yet it does not guarantee ethical treatment.",
        evidence: "Vladimir fears Estragon's absence, Vladimir asks the Boy to say he saw them, and the pair often neglect Lucky.",
        counterpoint: "Companionship can be irritable and coercive, and Beckett refuses to idealize it as friendship or love.",
        compare: "Kitchen makes care transformative through concrete action, while Godot leaves recognition as a fragile verbal request.",
        lens: "grief"
      },
      {
        name: "Power and dependence",
        claim: "Power is relational and performative: the master needs the subordinate to sustain the role, and both can become trapped.",
        evidence: "Pozzo's rope and commands, Lucky's labor, the reversal of blindness and muteness in Act II.",
        counterpoint: "Even weakened, Pozzo still commands and Vladimir repeats his language, so reversal does not produce freedom.",
        compare: "Persepolis locates power in a named state, while Beckett abstracts it into command, role-play, and unequal dependence.",
        lens: "power"
      },
      {
        name: "Time, memory, and unstable identity",
        claim: "Without reliable memory, identity becomes fragile and repetition replaces development.",
        evidence: "Estragon forgets Pozzo and Lucky, Pozzo cannot remember yesterday, and the Boy's identity remains uncertain.",
        counterpoint: "Vladimir remembers enough to notice repetition, so memory creates awareness without giving control.",
        compare: "Satrapi uses retrospective memory to build testimony, while Beckett makes forgetting erode the self.",
        lens: "memory"
      },
      {
        name: "Religion and absent salvation",
        claim: "Religious frameworks remain present as fragments, but they fail to secure redemption or explain suffering.",
        evidence: "Godot's name, the two thieves, the tree, the Boy's messages, and repeated tomorrows.",
        counterpoint: "The play neither confirms nor disproves Godot's identity, and its point is the structure of waiting on an unverified promise.",
        compare: "Persepolis shows religious language actively weaponized by the state, while Beckett leaves transcendence as an empty formal promise.",
        lens: "grief"
      },
      {
        name: "Tragicomic absurdity",
        claim: "Comic form does not cancel suffering, and it makes suffering harder to place in a stable moral or emotional category.",
        evidence: "Suicide as banter, cruelty as entertainment, hunger as stage business, and habit as both comfort and deadener.",
        counterpoint: "Laughter can create solidarity and endurance as well as evasion, so comedy is not simply nihilistic.",
        compare: "Satrapi's satire and Yoshimoto's dark humour also use comedy to keep difficult material approachable and complex.",
        lens: "form"
      },
      {
        name: "Ritual versus agency",
        claim: "Rituals create continuity, but the play repeatedly questions whether continuity has become a substitute for choice.",
        evidence: "Boots, hats, songs, complaints, plans to hang, and the daily return to the tree.",
        counterpoint: "Habit is not only failure, and Vladimir calls it a 'great deadener,' implying it also protects people from unbearable awareness.",
        compare: "Kitchen tests whether domestic ritual can be restorative, while Godot asks whether ritual mainly deadens agency.",
        lens: "ritual"
      }
    ]
  },

  kitchen: {
    id: "kitchen",
    short: "Kitchen",
    title: "Kitchen",
    author: "Banana Yoshimoto",
    cover: "assets/kitchen.png",
    accent: "#c96f55",
    tint: "#f7e6df",
    genre: "Two-part lyrical novella",
    lensNames: ["Power", "Ritual", "Grief", "Identity", "Memory", "Home", "Objects", "Form"],
    tagline: "Two-part novella about grief, chosen family, food, memory, and recovery in Tokyo and Izu.",
    planning: {
      author: "Banana Yoshimoto (born 1964) is a Tokyo-born writer associated with contemporary urban youth fiction, loss, loneliness, and lyrical realism.",
      context: "Contemporary Tokyo, especially the Tanabe apartment, and a work trip to the Izu Peninsula. The novella first appeared in Japanese in 1988 and in English translation in 1993.",
      pov: "Mikage Sakurai narrates in the first person. Her voice combines immediate sensory detail with shaped retrospective reflection and controlled interior monologue.",
      structure: "Two linked sections, 'Kitchen' and 'Full Moon.' The second repeats loss with a difference: Mikage moves from receiving care to initiating action for someone else.",
      characters: [
        ["Mikage", "Narrator and protagonist who grieves her grandmother and Eriko, then learns to act through cooking, work, travel, and care."],
        ["Yuichi", "Mikage's friend and Eriko's son, emotionally reserved, grieving, and ashamed of appearing weak or unmanly."],
        ["Eriko", "Yuichi's transgender mother and a nightclub owner who defines motherhood through love, work, and chosen identity."],
        ["Chika", "Eriko's colleague who names Mikage and Yuichi's love and sends Mikage toward the inn."],
        ["Okuno", "Yuichi's girlfriend who exposes jealousy, dependence, and the uncertain boundary between care and romance."]
      ],
      conflicts: [
        "Mikage versus grief and isolation after her grandmother's death.",
        "Mikage and Yuichi's closeness versus uncertainty about love, family replacement, and dependence.",
        "Care versus inertia: Mikage must move from receiving comfort to acting for another person.",
        "Eriko's authored womanhood versus social violence and transphobic danger.",
        "Yuichi's vulnerability versus restrictive expectations of masculinity."
      ],
      notableCraft: [
        "Controlled first-person interiority gives grief immediacy without becoming unstructured stream of consciousness.",
        "Sensory and tactile diction makes emotion bodily.",
        "Motifs modulate across the novella rather than carrying fixed meanings.",
        "Tactile verb catalogues turn cleaning and cooking into agency.",
        "The two-part structure repeats loss with a shift in agency.",
        "Subtle magical realism makes intimacy eventful without abandoning realism."
      ],
      nuggets: [
        ["I had a feeling that I wasn't crying over any one sad thing, but rather for many.", "'Kitchen', p. 35"],
        ["Please, let me live.", "'Kitchen', p. 35"],
        ["From the bottom of my heart, I wanted to give up ... I wanted to give up on living.", "'Full Moon', p. 48"],
        ["I find that I'm body and soul a woman. A mother in name and in fact.", "Eriko's letter, p. 52"],
        ["Truly great people emit a light that warms the hearts of those around them.", "'Full Moon', p. 55"],
        ["I know about that.", "Mikage on seeing moonlight after hardship, p. 59"]
      ]
    },
    identity: [
      ["Form", "Novella in two linked sections: 'Kitchen' and 'Full Moon'"],
      ["Published", "Japanese 1988, English translation 1993"],
      ["Setting", "Contemporary Tokyo and the Izu Peninsula"],
      ["Narrative", "Mikage's controlled first-person interiority"],
      ["Structure", "Two-part movement from receiving care to giving it"],
      ["Core conflict", "Grief and dependence versus embodied agency"]
    ],
    overview: {
      thesis: "Yoshimoto makes survival concrete. Kitchens, meals, plants, calls, dreams, and night journeys turn grief into something a body can perform and a relationship can repair.",
      formClaim: "Mikage's sensory first-person narrative gives loss immediacy without becoming unstructured stream of consciousness. Recurring images change meaning as she moves from needing refuge to acting for someone else.",
      examFrame: "Trace progression within the imagery. The kitchen is not always comforting, food is not always communal, and hope never erases grief. Strong answers follow how a motif changes.",
      method: [
        "Begin with what Mikage's senses register before naming the emotion: texture, temperature, smell, light, hunger, sound.",
        "Follow a repeated image across both sections and identify what it comes to enable, not merely what it represents.",
        "Treat care as an action with limits: cooking, calling, travelling, and feeding can be generous without becoming a cure."
      ],
      signatureMoves: [
        {
          title: "Sensory interiority",
          text: "Mikage's grief is rendered through bodily detail and tactile verbs rather than abstract commentary."
        },
        {
          title: "Motifs that modulate",
          text: "Kitchens, light, moon, plants, phones, and food return with changed emotional and relational force."
        },
        {
          title: "Domestic action as plot",
          text: "Cleaning, cooking, calling, travelling, and feeding carry the narrative's decisive turns."
        },
        {
          title: "Care without cure",
          text: "The ending projects ordinary continuity and tentative hope rather than declaring grief resolved or romance complete."
        }
      ]
    },
    evidence: [
      {
        title: "Sleeping beside the refrigerator",
        anchor: "Opening of 'Kitchen'",
        what: "After her grandmother's death, Mikage cannot sleep until she lies in the kitchen beside the humming refrigerator.",
        choice: "Sensory detail, personifying hum, domestic space as refuge, darkness and light",
        effect: "The appliance's continuous rhythm substitutes for a lost human routine, making survival a matter of bodily proximity before it becomes understanding.",
        compare: "Compare with Godot's boots and routines: both use ordinary objects to make stalled time livable.",
        tags: ["grief", "home", "body", "routine"],
        lens: "home"
      },
      {
        title: "The Tanabe kitchen and invitation",
        anchor: "Early 'Kitchen'",
        what: "Yuichi invites Mikage home. She is drawn to the plants, large sofa, warm tea, and kitchen utensils catching the light.",
        choice: "Light imagery, spatial detail, metaphor of being drawn by an unspoken force",
        effect: "Care is offered through space and objects before it is articulated. The kitchen feels receptive, converting an unfamiliar apartment into potential shelter.",
        compare: "Compare with Persepolis's home as a hidden site of resistance: the Tanabe home makes care material rather than political secrecy.",
        tags: ["care", "home", "light", "chosen family"],
        lens: "home"
      },
      {
        title: "Eriko's self-authored motherhood",
        anchor: "Eriko's first appearance and early 'Kitchen'",
        what: "Yuichi reveals that his glamorous mother Eriko was his biological father and chose to become a woman and mother.",
        choice: "Characterization through light and vitality, matter-of-fact dialogue, contrast with conventional scripts",
        effect: "Kinship and gender are presented as lived authorship. Eriko is a mother by practice, while her later murder shows that self-authorship does not remove social danger.",
        compare: "Compare with the veil's imposed femininity in Persepolis and Pozzo's anxious masculinity in Godot.",
        tags: ["gender", "family", "identity", "agency"],
        lens: "identity"
      },
      {
        title: "Cleaning the grandmother's apartment",
        anchor: "Early 'Kitchen', after moving to the Tanabes",
        what: "Mikage returns to empty her grandmother's apartment and begins scrubbing the refrigerator.",
        choice: "Tactile verb catalogue, juxtaposition of cold past and present action, sensory rhythm",
        effect: "Grief is given a sequence the body can perform. Scrubbing does not deny loss, and it reconnects her to the repetitive activity through which life continues.",
        compare: "Compare with Pozzo's command 'On!' and Godot's repetitive routines: action can sustain life while also becoming mechanical.",
        tags: ["grief", "ritual", "agency", "kitchen"],
        lens: "ritual"
      },
      {
        title: "The shared dream",
        anchor: "'Kitchen', around pp. 36-41",
        what: "Mikage and Yuichi independently dream of cleaning a kitchen and singing a lighthouse song, then both crave ramen.",
        choice: "Subtle magical realism, parallel imagery, ordinary food inside a miraculous event",
        effect: "The dream makes emotional intimacy an event beyond explanation. The ramen roots the miracle in everyday appetite rather than transcendent romance.",
        compare: "Compare with the imagined God and bath in Persepolis: both let inner life become visible as a narrative event.",
        tags: ["dream", "intimacy", "memory", "magical realism"],
        lens: "memory"
      },
      {
        title: "Eriko's advice about suffering and joy",
        anchor: "'Kitchen', while Eriko waters the plants",
        what: "Eriko tells Mikage that people who have never suffered cannot fully understand joy. The image is tied to plants and care.",
        choice: "Metaphor, wise-mentor dialogue, plant motif, direct statement",
        effect: "Suffering is not celebrated for itself. Eriko claims that survival can sharpen attachment to ordinary life and make joy more vivid.",
        compare: "Compare with Godot's hope that arrives without evidence and Satrapi's memory that preserves joy and loss together.",
        tags: ["suffering", "joy", "advice", "plants"],
        lens: "grief"
      },
      {
        title: "Eriko's murder and letter",
        anchor: "'Full Moon', around pp. 51-56",
        what: "Eriko is murdered by a stalker. Yuichi delays telling Mikage, and she later reads Eriko's will, which asserts her womanhood and maternal love.",
        choice: "Narrative gap, delayed revelation, direct first-person letter, social violence",
        effect: "Grief returns joined to transphobic violence. The letter restores Eriko's self-definition and makes care survive death through writing.",
        compare: "Compare with Satrapi's Neda and Taher: all three texts make abstract violence end in a specific, loved body.",
        tags: ["death", "violence", "grief", "agency"],
        lens: "grief"
      },
      {
        title: "Despair beside ordinary routine",
        anchor: "'Full Moon', around pp. 47-48",
        what: "Mikage says she wanted to give up living, yet walks calmly through the night despite the storm inside her.",
        choice: "First-person paradox, weather metaphor, contrast of inner turmoil and outward composure",
        effect: "The prose refuses a simple equation of feeling with behaviour, showing that survival can look ordinary while despair remains intense.",
        compare: "Compare with Godot's comic routines: both texts reveal how habitual action can cover unbearable awareness.",
        tags: ["despair", "survival", "interiority", "contrast"],
        lens: "grief"
      },
      {
        title: "Tea, cake, and involuntary memory",
        anchor: "'Full Moon', around pp. 74-79",
        what: "Mikage and Yuichi stop for tea. The scene invokes sensory memory and Proust's model of involuntary recollection.",
        choice: "Intertextual echo, sensory trigger, domestic conversation, weather and light",
        effect: "Memory emerges through taste and atmosphere rather than conscious command, making the past a bodily presence inside the present relationship.",
        compare: "Compare with Satrapi's deliberate, retrospective graphic reconstruction of memory.",
        tags: ["memory", "senses", "intertextuality", "intimacy"],
        lens: "memory"
      },
      {
        title: "Okuno and the limits of Mikage's closeness",
        anchor: "'Full Moon', around pp. 67-74",
        what: "Okuno confronts Mikage for leading Yuichi on and emasculating him, and Mikage feels jealousy, anger, and uncertainty.",
        choice: "Rising conflict, dialogue, delayed confrontation, internal contradiction",
        effect: "The scene complicates the romance: the novella asks whether Mikage and Yuichi's bond is love, family replacement, or mutual dependence.",
        compare: "Compare with Godot's volatile companionship: closeness can support life without being easy, equal, or fully understood.",
        tags: ["jealousy", "romance", "dependence", "identity"],
        lens: "identity"
      },
      {
        title: "Chiko names the love",
        anchor: "'Full Moon', around pp. 82-86",
        what: "Chiko tells Mikage that Yuichi is lost and that the two are in love, and she sends Mikage toward his mountain inn.",
        choice: "External focalizer, direct declaration, comic and sentimental register, catalyst",
        effect: "An outside voice converts diffuse attachment into a decision, yet her confidence also creates foreboding because her view may be partial.",
        compare: "Compare with Vladimir asking the Boy to recognize him: both texts need another voice to confirm a bond or existence that feels uncertain.",
        tags: ["love", "recognition", "catalyst", "foreboding"],
        lens: "home"
      },
      {
        title: "Katsudon and the night journey",
        anchor: "'Full Moon', around pp. 87-104",
        what: "During the Izu work trip, Mikage eats katsudon, orders takeout, takes a taxi to Yuichi's inn, scales a wall, and feeds him.",
        choice: "Impulsive plot action, food symbolism, tactile detail, inverted rescue script, moonlight and lighthouse",
        effect: "Care becomes physical action rather than explanation. Mikage's bleeding arm and takeout pork make heroism ordinary, comic, and gendered in a new way.",
        compare: "Compare with the final 'They do not move' in Godot and Marjane's impulsive cigarette: only Kitchen converts impulse into effective care.",
        tags: ["food", "action", "care", "gender"],
        lens: "ritual"
      }
    ],
    motifs: [
      {
        name: "The kitchen",
        literal: "A domestic room filled with utensils, appliances, and surfaces that can be cleaned, heated, and restored.",
        development: "It begins as a refuge, becomes shared space, then a site of grief-work and eventually a place from which Mikage acts.",
        move: "The kitchen converts endurance into repeatable actions: cleaning, chopping, boiling, feeding. It embodies life's rhythm without becoming a simple happy place.",
        compare: "Godot: props and routines fill time but mostly fail to produce agency, while Kitchen tests when repetition becomes restorative."
      },
      {
        name: "Food and meals",
        literal: "Tea, ramen, eggs, rice, cake, tofu, and katsudon appear as both ordinary objects and relational events.",
        development: "Food marks intimacy, appetite, absence, class contrast, and finally embodied care when Mikage feeds Yuichi.",
        move: "Food becomes a material language through which love, memory, grief, and recovery are shown before they are explained.",
        compare: "Godot: bones and root vegetables make hierarchy bodily, while Kitchen more often makes food a medium of repair."
      },
      {
        name: "Light and darkness",
        literal: "Warm kitchen light accompanies attachment, while darkness figures loneliness and cosmic grief.",
        development: "Later images allow both to coexist: moonlight in darkness, a lighthouse across the sea, a crystal of memory inside pain.",
        move: "Yoshimoto refuses a simple opposition, so joy does not erase suffering but becomes visible within it.",
        compare: "Persepolis: black-and-white contrast is more ironic and political, while Kitchen's light is more sensory and emotional."
      },
      {
        name: "Plants and care",
        literal: "Plants fill the Tanabe apartment, Eriko waters them while offering advice, and a pineapple links memory and death.",
        development: "Cultivation models attachment as repeated attention that survives loss and transience.",
        move: "Plants make care ordinary and ongoing: to love someone is to keep attending to what can still grow.",
        compare: "Godot: the tree offers only a few ambiguous leaves, a much more uncertain image of renewal."
      },
      {
        name: "Moon, night, and lighthouse",
        literal: "Night journeys, moonlight, the 'Full Moon' title, and a lighthouse recur at thresholds and moments of acceptance.",
        development: "The lighthouse moves from the shared dream to the final seashore, becoming a light that guides without abolishing darkness.",
        move: "The imagery makes hope directional but distant, an orientation rather than a promise that pain has ended.",
        compare: "Godot: Godot and tomorrow orient waiting, but the play withholds any confirming beam or arrival."
      },
      {
        name: "Dreams and intuition",
        literal: "Mikage and Yuichi share a dream, and Mikage later senses which room is his at the inn.",
        development: "Subtle magical realism makes inner connection narratively consequential without turning the novella into fantasy.",
        move: "Dreams give emotional truth an event-like force, so intimacy can be registered before characters can explain it.",
        compare: "Persepolis: Marjane's imagined God and bath make inner and inherited life visible through a graphic event."
      },
      {
        name: "Telephones and notes",
        literal: "Calls between Mikage, Yuichi, and Chiko cross distance, and a pink telephone becomes the point of decision in Izu.",
        development: "The device shifts from missed contact to an action that prompts travel.",
        move: "Ordinary technology marks fragile points of connection and turns a conversation into a narrative threshold.",
        compare: "Godot: the Boy carries messages across distance, but every message only defers arrival."
      },
      {
        name: "Food, gender, and rescue",
        literal: "Yuichi eats almost nothing, and Mikage carries pork to him and jokes about absurd displays of manliness.",
        development: "The expected rescue script is inverted: the female protagonist acts while the male figure is passive, ashamed, and grieving.",
        move: "The scene exposes masculinity as a damaging script while making care comic, bodily, and non-sentimental.",
        compare: "Godot: Pozzo's mastery is also exposed as a fragile script, but Beckett offers no equivalent act of repair."
      }
    ],
    techniques: [
      {
        name: "Controlled first-person interiority",
        definition: "Mikage's narration gives direct access to thought and sensation while remaining carefully shaped by image, rhythm, and retrospect.",
        evidence: "The opening grief in the kitchen and the night-path reflection in 'Full Moon'",
        effect: "The reader is positioned close to grief without confusing the prose with literal stream of consciousness.",
        model: "Yoshimoto's controlled interiority makes grief immediate while the recurring images also reveal a shaped movement toward agency.",
        useFor: "Narration, perspective, grief, reader position"
      },
      {
        name: "Sensory and tactile diction",
        definition: "Detail appeals to touch, temperature, taste, sound, and bodily movement before abstract emotion is named.",
        evidence: "The humming refrigerator, sparkling dishes, tea, pork, blood, cold air, and night sea",
        effect: "Feeling becomes physically legible, so the reader understands grief, intimacy, and recovery through sensation.",
        model: "Tactile diction gives loss a temperature and rhythm, allowing the body to register what Mikage's reflective voice cannot yet summarize.",
        useFor: "Imagery, close reading, grief, atmosphere"
      },
      {
        name: "Motif with modulation",
        definition: "A recurring image returns with a changed emotional or relational function.",
        evidence: "The kitchen moves from private refuge to shared life and action, and light increasingly coexists with darkness",
        effect: "Repetition measures development without implying that grief disappears or conflict is fully solved.",
        model: "The later lighthouse does not cancel the dark sea, and its modulated light lets hope appear as orientation within suffering.",
        useFor: "Symbolism, development, structure, themes"
      },
      {
        name: "Tactile verb catalogue",
        definition: "Lists of precise domestic actions create rhythm and turn feeling into sequence.",
        evidence: "Mikage scrubs, wipes, washes, sharpens, watches, chops, boils, and carries",
        effect: "The syntax gives grief a workable pace, showing that ordinary maintenance can be a form of agency.",
        model: "The accumulation of verbs makes survival rhythmic rather than abstract: to continue is to perform the next small action.",
        useFor: "Syntax, diction, ritual, agency"
      },
      {
        name: "Two-part repetition with difference",
        definition: "'Full Moon' revisits grief and care after Eriko's death, but changes Mikage's position from recipient to giver.",
        evidence: "The grandmother's death opens 'Kitchen', Eriko's death drives 'Full Moon', and Mikage finally travels and feeds Yuichi.",
        effect: "The structure tests whether the care Mikage received can become action she offers, without turning development into a cure.",
        model: "The second section repeats loss but redirects agency, so structural repetition becomes the form of Mikage's growth.",
        useFor: "Structure, development, grief, agency"
      },
      {
        name: "Subtle magical realism",
        definition: "Dreams, intuition, and charged coincidence make emotional connections exceed ordinary causality without replacing realism.",
        evidence: "The shared dream, Mikage's intuition about Yuichi's room, the coincidental craving for ramen",
        effect: "Intimacy gains narrative force, and inner life becomes an event the plot can act on.",
        model: "The shared dream matters less as supernatural proof than as a way of making unspoken connection consequential.",
        useFor: "Genre, dreams, intimacy, narrative method"
      },
      {
        name: "Domestic action as plot",
        definition: "Cooking, cleaning, calling, packing, travelling, and feeding create turning points instead of external spectacle.",
        evidence: "Mikage's cleaning, her job at the cooking school, the call from Izu, and the katsudon journey",
        effect: "Ordinary practice becomes structurally decisive, revaluing care as disciplined agency rather than passive domesticity.",
        model: "Yoshimoto plots through care: the decisive climax is not a declaration but a taxi, a wall, a bleeding arm, and a meal.",
        useFor: "Plot, agency, domesticity, endings"
      },
      {
        name: "Juxtaposition of joy and pain",
        definition: "Warmth, comedy, and appetite appear inside grief rather than after it has been overcome.",
        evidence: "Eriko's advice, jokes about masculinity, the sweet sadness beside the lighthouse, and the final image of steam",
        effect: "The novella resists sentimentality by making hope provisional and co-present with loss.",
        model: "Yoshimoto's juxtaposition makes joy vivid without making it innocent, since every warm image carries the trace of what has been lost.",
        useFor: "Tone, endings, suffering, hope"
      },
      {
        name: "Inversion of rescue and gender scripts",
        definition: "The expected active male hero and passive female figure are reversed and ironized.",
        evidence: "Mikage scales the wall and feeds Yuichi, Yuichi fears appearing weak and unmanly, and they joke about tearing a phone book",
        effect: "Care becomes available to a vulnerable male figure while conventional masculinity is exposed as absurd and restrictive.",
        model: "The inverted rescue does not replace one gender cliche with another, and the joke about manliness exposes the script itself.",
        useFor: "Gender, character, comedy, agency"
      }
    ],
    themes: [
      {
        name: "Grief and survival",
        claim: "Grief is physical, isolating, and ongoing, but survival becomes possible through ordinary rhythms and relationships.",
        evidence: "Mikage's sleeplessness, cleaning, work, shared dream, despair in 'Full Moon,' and final night journey.",
        counterpoint: "Routine can also conceal despair, and Mikage's calm walking beside an inner tempest shows that functioning is not the same as being healed.",
        compare: "Godot's rituals mostly substitute for agency, while Kitchen asks when ritual can become a means of continuing.",
        lens: "grief"
      },
      {
        name: "Joy inside suffering",
        claim: "Joy does not replace pain, and it becomes more vivid because suffering has been survived.",
        evidence: "Eriko's advice, the coexistence of light and darkness, the lighthouse, and the final warm image of steam.",
        counterpoint: "The novella does not make suffering necessary or noble, and it refuses to let pain have the final meaning.",
        compare: "Satrapi preserves joy and loss through memory and art, while Beckett leaves hope as an unverified tomorrow.",
        lens: "grief"
      },
      {
        name: "Chosen family and practical care",
        claim: "Family is created through repeated nurturing, shared space, and practical action rather than biology alone.",
        evidence: "Eriko mothers Mikage by choice, and Mikage cooks and later travels through the night to feed Yuichi.",
        counterpoint: "Care is not equal or conflict-free: Okuno exposes dependence, jealousy, and the risk of replacing one family with another.",
        compare: "Godot makes companionship necessary but ethically uneven, while Persepolis shows family care constrained by state and class.",
        lens: "home"
      },
      {
        name: "Gender as authored practice",
        claim: "Gender is lived through identity, desire, and practice, while rigid masculine and feminine scripts cause harm.",
        evidence: "Eriko's chosen womanhood and motherhood, Yuichi's shame about weakness, Mikage's decisive rescue.",
        counterpoint: "Eriko's murder shows that self-definition does not protect a person from social violence.",
        compare: "Persepolis treats femininity as state-regulated, while Godot exposes masculine mastery as a hollow performance.",
        lens: "identity"
      },
      {
        name: "Memory through the senses",
        claim: "Memory returns through food, places, weather, dreams, and touch as much as through deliberate recollection.",
        evidence: "Tea and cake, kitchen sounds, the shared dream, snow, sea, and Eriko's letter.",
        counterpoint: "Sensory memory can intensify pain as well as preserve attachment, and it is not automatically consoling.",
        compare: "Satrapi reconstructs memory as testimony, while Beckett shows memory failing into repetition.",
        lens: "memory"
      },
      {
        name: "Home as practice",
        claim: "A home can be made through kitchens, plants, meals, calls, and chosen kin even within an alienating city.",
        evidence: "The Tanabe apartment, Mikage's cooking, the shared sofa, and the projected warm apartment at the end.",
        counterpoint: "Home remains portable and fragile: leaving for Izu tests whether attachment survives distance and whether Mikage can act alone.",
        compare: "Persepolis cannot settle in one home, while Godot has no home at all.",
        lens: "home"
      },
      {
        name: "Action after waiting",
        claim: "Concrete, impulsive action can cross the distance between feeling and relationship.",
        evidence: "Mikage's spontaneous tea invitation, taxi journey, wall climb, and takeout katsudon.",
        counterpoint: "Action is not pure mastery: it is impulsive, comic, risky, and dependent on money, mobility, and chance.",
        compare: "Godot's final agreement to leave is contradicted by non-movement, while Kitchen makes the body cross the threshold.",
        lens: "ritual"
      }
    ]
  }
};

const QUOTE_BANKS = {
  persepolis: [
    {
      id: "p01",
      anchor: "Introduction, PDF p. 6",
      speaker: "Marjane Satrapi",
      quote: "One can forgive but one should never forget.",
      context: "Satrapi's dedication states the memoir's ethical purpose before the story begins.",
      device: "Direct authorial statement, aphorism.",
      effect: "The reader approaches the memoir as an act of remembrance and moral responsibility, not neutral history.",
      use: "Memory, testimony, purpose, endings.",
      compare: "Kitchen preserves attachment through sensory memory, while Satrapi makes memory an explicit duty against forgetting."
    },
    {
      id: "p02",
      anchor: "'The Veil', PDF p. 7",
      speaker: "Adult Marjane",
      quote: "We didn't really like to wear the veil, especially since we didn't understand why we had to.",
      context: "The memoir opens with veiled schoolgirls and the adult narrator looking back on compulsory veiling.",
      device: "Adult retrospective caption over simplified child figures.",
      effect: "The caption separates the child's experience from adult judgment and exposes the arbitrary nature of state regulation.",
      use: "Power, gender, childhood, irony.",
      compare: "Godot's characters also obey commands without secure understanding, while Satrapi makes the ideological origin visible."
    },
    {
      id: "p03",
      anchor: "'The Veil', PDF p. 7",
      speaker: "Narrator",
      quote: "Then came 1980: the year it became obligatory to wear the veil at school.",
      context: "A historical caption introduces the 1980 school decree.",
      device: "Dated historical caption, temporal marker.",
      effect: "The veil is grounded in a specific political decision rather than presented as timeless culture or private belief.",
      use: "History, state power, education, gender.",
      compare: "Godot removes historical dates, while Satrapi uses precise chronology to make political control traceable."
    },
    {
      id: "p04",
      anchor: "'The Veil', playground sequence, PDF pp. 7-8",
      speaker: "Child protesters",
      quote: "Execution in the name of freedom.",
      context: "Children repeat revolutionary language while playing beside adult political conflict.",
      device: "Childish chant, ironic juxtaposition.",
      effect: "The slogan collapses liberation and killing into one phrase, exposing how propaganda makes violence sound heroic.",
      use: "Irony, revolution, language, childhood.",
      compare: "Godot's 'Tomorrow everything will be better' similarly offers hopeful language without evidence."
    },
    {
      id: "p05",
      anchor: "'The Bicycle', PDF p. 20, top row",
      speaker: "Marjane and her parents",
      quote: "I want to go too. / Don't you think I look like Che Guevara? / Maybe I'll be even better as Fidel Castro!",
      context: "Marjane hears plans for another demonstration and performs revolutionary identity in her pajamas.",
      device: "Dialogue, visual costume, escalating exclamations, mirror sequence.",
      effect: "Revolution appears as heroic play because the child understands the costume before she understands the danger.",
      use: "Childhood, identity, costume, irony.",
      compare: "Godot's hat play also turns identity into a costume, but Marjane's play is framed by adult historical danger."
    },
    {
      id: "p06",
      anchor: "'The Bicycle', nine-panel sequence, PDF pp. 20-21",
      speaker: "Marjane",
      quote: "God, where are you? / That night he didn't come.",
      context: "After her parents refuse to take her to the demonstration, Marjane searches for God and receives no answer.",
      device: "Speech balloon, caption, black negative space, disappearance of the God figure.",
      effect: "The reader sees childhood certainty break when the imaginary companion can no longer contain political danger.",
      use: "Faith, loss of innocence, abandonment, memory.",
      compare: "Godot also never arrives, and in Persepolis absence is experienced as a personal rupture rather than an organizing wait."
    },
    {
      id: "p07",
      anchor: "'The Water Cell', PDF p. 28",
      speaker: "Marjane's family",
      quote: "Sometimes they put him in a cell filled with water for hours.",
      context: "The family explains what Reza Shah's regime did to Marjane's grandfather.",
      device: "Family testimony, bare declarative syntax.",
      effect: "A political prison becomes concrete through duration, bodily exposure, and the domestic intimacy of the telling.",
      use: "State violence, family memory, water, body.",
      compare: "Godot's offstage threats and visible hunger make suffering uncertain or displaced, while Satrapi supplies a specific historical mechanism."
    },
    {
      id: "p08",
      anchor: "'The Water Cell', PDF p. 29",
      speaker: "Young Marjane",
      quote: "I wanted to know what it felt like to be in a cell filled with water.",
      context: "Marjane runs a deep bath and stays until her fingers wrinkle.",
      device: "Bodily reenactment, symbolic water, child focalization.",
      effect: "The reader experiences inherited history through sensation, so empathy becomes an action performed by the child's body.",
      use: "Memory, body, empathy, water symbolism.",
      compare: "Kitchen's cleaning and feeding similarly make inner life physical, while Satrapi turns the body toward historical identification."
    },
    {
      id: "p09",
      anchor: "'The Letter', PDF p. 33",
      speaker: "Marjane",
      quote: "The reason for my shame and for the revolution is the same: the difference between social classes.",
      context: "Marjane connects her family's privilege to the inequality that produced revolutionary anger.",
      device: "Parallel syntax, abstract political idea joined to personal shame.",
      effect: "The reader sees that political consciousness begins with the child's recognition of her own comfortable position.",
      use: "Class, guilt, revolution, inequality.",
      compare: "Kitchen's chosen family crosses biology but remains shaped by money and dependence, while Satrapi foregrounds class directly."
    },
    {
      id: "p10",
      anchor: "'The Letter', PDF p. 37",
      speaker: "Marjane's parents",
      quote: "You must understand that their love was impossible... because in this country you must stay within your own social class.",
      context: "The parents explain why Mehri, the family maid, cannot continue her romance with a neighbour.",
      device: "Parental explanation, ellipsis, direct social judgment.",
      effect: "The family's revolutionary language is exposed as compatible with class hierarchy inside its own home.",
      use: "Class, family, love, hypocrisy.",
      compare: "Kitchen allows care to cross biological boundaries, yet economic dependence still limits Mikage's choices."
    },
    {
      id: "p11",
      anchor: "'Persepolis', PDF p. 25",
      speaker: "British oil interests",
      quote: "You just give us the oil and we'll take care of the rest.",
      context: "The chapter explains foreign involvement in Reza Shah's rise.",
      device: "Condensed dialogue, visual caricature, satirical historical explanation.",
      effect: "Foreign domination is reduced to a transactional bargain, exposing how national sovereignty can be traded for oil.",
      use: "Colonial power, oil, nationalism, history.",
      compare: "Godot strips away political explanation altogether, while Satrapi makes power's international causes concrete."
    },
    {
      id: "p12",
      anchor: "'The Party', PDF p. 43",
      speaker: "Marjane's father",
      quote: "As long as there is oil in the Middle East we will never have peace.",
      context: "The family discusses regional instability and foreign interference.",
      device: "Aphoristic dialogue, historical foreshadowing.",
      effect: "The reader sees peace as structurally compromised by external economic interests.",
      use: "Foreign power, war, foreshadowing.",
      compare: "Both texts show systems continuing beyond individual intention, while Godot's recursive stage time is less historically explicit."
    },
    {
      id: "p13",
      anchor: "'The Heroes', PDF p. 52",
      speaker: "Young Marjane",
      quote: "My father was not a hero, my mother wanted to kill people... so I went out to play in the street.",
      context: "After hearing traumatic stories, Marjane retreats to childhood play.",
      device: "Childish syntax, ellipsis, juxtaposition of atrocity and play.",
      effect: "The reader sees both the child's vulnerability and her limited ability to process political horror.",
      use: "Childhood, heroism, trauma, juxtaposition.",
      compare: "Kitchen's Mikage plays or jokes little after grief, and both texts show ordinary activity continuing beside unbearable knowledge."
    },
    {
      id: "p14",
      anchor: "'Moscow', PDF p. 60",
      speaker: "Uncle Anoosh",
      quote: "Our family memory must not be lost. Even if it's not easy for you, even if you don't understand it all.",
      context: "Anoosh gives Marjane the bread swan and charges her with remembering the family's political history.",
      device: "Imperative dialogue, object symbolism, generational transmission.",
      effect: "Memory becomes an inherited obligation, and the reader understands why the memoir must continue even when the child does not fully comprehend it.",
      use: "Memory, family, political testimony, bread swan.",
      compare: "Godot's Vladimir asks the Boy to remember seeing him, and only Satrapi makes inherited memory a political duty."
    },
    {
      id: "p15",
      anchor: "'The Trip', PDF p. 73",
      speaker: "Marjane",
      quote: "I wanted to be an educated, liberated woman... and so another dream went up in smoke.",
      context: "The new regime closes universities and destroys Marjane's imagined future.",
      device: "Ellipsis, metaphor of smoke, first-person reflection.",
      effect: "Political repression is felt as the destruction of a girl's concrete ambition, not merely as an abstract law.",
      use: "Education, gender, loss, identity.",
      compare: "Kitchen's Mikage rebuilds a future through work, while Marjane's future is blocked by state policy."
    },
    {
      id: "p16",
      anchor: "'The Key', PDF p. 103",
      speaker: "Mrs Nasrine",
      quote: "They told the boys that if they went to war and were lucky enough to die, this key would get them into heaven.",
      context: "Mrs Nasrine shows the family the plastic key given to her son at school.",
      device: "Reported speech, religious diction, cheap material object.",
      effect: "The state's promise of paradise is exposed as manipulation designed to make poor children accept death.",
      use: "Martyrdom, religion, class, satire.",
      compare: "Godot's deferred 'tomorrow' also sustains hope through language, while Satrapi shows a state deliberately manufacturing that hope."
    },
    {
      id: "p17",
      anchor: "'The Key', PDF p. 103",
      speaker: "Mrs Nasrine",
      quote: "I raised my five kids with the water of my tears. Now they want to trade this key for my oldest son.",
      context: "Mrs Nasrine cries while describing what the school gave her son.",
      device: "Metaphor, parallelism, parental voice.",
      effect: "The mother's grief makes propaganda's cost intimate and bodily, so the reader sees who pays for official rhetoric.",
      use: "Motherhood, grief, class, sacrifice.",
      compare: "Kitchen's Eriko letter preserves a mother's voice after death, while Satrapi lets a mother expose the state before sacrifice occurs."
    },
    {
      id: "p18",
      anchor: "'The Key', PDF p. 106",
      speaker: "Narrator",
      quote: "Thousands of young kids, promised a better life, their keys around their necks.",
      context: "A wide historical caption follows the key's distribution.",
      device: "Wide historical narration, repeated icon of the key.",
      effect: "The individual object expands into a national system, and the reader sees thousands of similar bodies marked for sacrifice.",
      use: "Scale, martyrdom, class, iconicity.",
      compare: "Godot's Lucky is one body marked by rope, while Satrapi multiplies the image into a generation."
    },
    {
      id: "p19",
      anchor: "'The Key', PDF pp. 103-104",
      speaker: "Marjane's family",
      quote: "Listen, child, those are just made-up stories! What paradise?",
      context: "The adults try to counter the school's promise of paradise.",
      device: "Rhetorical question, direct address, counter-dialogue.",
      effect: "The family's skepticism directly contests state ideology and gives the reader an alternative moral interpretation.",
      use: "Religion, propaganda, family, resistance.",
      compare: "Godot's characters cannot secure any explanation, while Persepolis shows a family resisting one official story."
    },
    {
      id: "p20",
      anchor: "'The Cigarette', PDF p. 121",
      speaker: "Marjane",
      quote: "With this first cigarette, I kissed childhood goodbye. Now I was a grown-up.",
      context: "After breaking school rules and smoking a stolen cigarette, Marjane declares herself adult.",
      device: "Metaphor, first-person declaration, comic deflation.",
      effect: "The reader sees agency and immaturity together: the act resists authority but also reveals how childish the available rebellion is.",
      use: "Adolescence, rebellion, identity, humour.",
      compare: "Godot's boots and hats also make self-assertion look comic and incomplete."
    },
    {
      id: "p21",
      anchor: "'The Passport', PDF p. 125",
      speaker: "Narrator",
      quote: "Since the borders were closed, only very sick people... were allowed to leave.",
      context: "The family learns what is required to obtain a passport for Uncle Taher's heart surgery.",
      device: "Bureaucratic explanation, qualification, institutional diction.",
      effect: "Mobility becomes a privilege granted only through illness and state permission.",
      use: "Bureaucracy, mobility, class, slow violence.",
      compare: "Kitchen's Mikage can take a taxi across the night, while Satrapi shows how the state controls whether a body may travel at all."
    },
    {
      id: "p22",
      anchor: "'The Passport', PDF p. 129",
      speaker: "Narrator",
      quote: "Three weeks after these events, Uncle Taher was buried. His real passport arrived the same day...",
      context: "The forged passport fails and the official document arrives only after Taher's death.",
      device: "Tragic timing, ellipsis, stark juxtaposition.",
      effect: "Bureaucratic delay becomes slow violence: the document exists, but too late to preserve life.",
      use: "Death, bureaucracy, irony, family.",
      compare: "Godot's promised tomorrow also arrives too late or never, while Satrapi gives the deferral a fatal material consequence."
    },
    {
      id: "p23",
      anchor: "'Kim Wilde', PDF p. 130",
      speaker: "Narrator and Marjane",
      quote: "A year after my uncle died, the borders were reopened. / Just look at me in this picture, with the scarf on my head.",
      context: "The family gets passports, and Marjane notices how unrecognizable her official photo looks.",
      device: "Time transition, visual juxtaposition of private face and official image.",
      effect: "The passport photograph records how public rules alter the self's visible identity.",
      use: "Identity, mobility, appearance, photography.",
      compare: "Godot's hats likewise show identity as something assigned by an external role."
    },
    {
      id: "p24",
      anchor: "'Kim Wilde', airport inspection, PDF p. 133",
      speaker: "Airport official",
      quote: "What have you got with you? Alcohol? Playing cards? Music? Film? Chess set? Magazines?",
      context: "Customs officers interrogate returning travellers about forbidden cultural goods.",
      device: "Rapid-fire list, interrogative repetition.",
      effect: "The catalogue makes ordinary leisure objects look dangerous and shows how thoroughly the state monitors culture.",
      use: "Surveillance, culture, power, contraband.",
      compare: "Godot's repeated command 'Think, pig!' similarly shows authority regulating mental life."
    },
    {
      id: "p25",
      anchor: "'Kim Wilde', black market, PDF p. 136",
      speaker: "Marjane",
      quote: "I bought two tapes: Kim Wilde and Camel.",
      context: "Marjane buys forbidden Western music from a black-market seller.",
      device: "Specific brand names, first-person testimony.",
      effect: "The reader sees rebellion as concrete consumer choice, while the illegal market reveals the state's inability to control desire completely.",
      use: "Western culture, rebellion, consumerism, identity.",
      compare: "Kitchen's pop-culture references are ordinary urban texture, and in Persepolis they become evidence of political risk."
    },
    {
      id: "p26",
      anchor: "'Kim Wilde', Guardians encounter, PDF p. 137",
      speaker: "Marjane",
      quote: "I wear these because I play basketball.",
      context: "Caught wearing jeans and sneakers, Marjane invents an excuse for the Guardians of the Revolution.",
      device: "Improvised dialogue, comic lying, dramatic irony.",
      effect: "The reader sees quick thinking turn resistance into survival, while the regime's rules appear arbitrary and absurd.",
      use: "Surveillance, adolescence, resistance, humour.",
      compare: "Godot's characters also invent explanations to pass time or avoid power, while Marjane's lie has immediate physical danger."
    },
    {
      id: "p27",
      anchor: "'Kim Wilde' / 'The Shabbat', PDF pp. 139-140",
      speaker: "Narrator",
      quote: "The three minutes seemed like three days. For the first time, I realized just how much danger we were in.",
      context: "Scud missile sirens give the family three minutes to judge whether they will be hit.",
      device: "Hyperbolic simile, temporal distortion, retrospective reflection.",
      effect: "The reader experiences how war changes the felt speed of time and turns ordinary waiting into terror.",
      use: "War, time, fear, childhood.",
      compare: "Godot makes waiting endless, while Persepolis makes three minutes feel endless because death is materially near."
    },
    {
      id: "p28",
      anchor: "'The Shabbat', PDF p. 146",
      speaker: "Marjane",
      quote: "I saw a turquoise bracelet. It was Neda's... No scream in the world could have relieved my suffering and my anger.",
      context: "Marjane finds Neda's bracelet in the ruins of the Baba-Levy home.",
      device: "Close-up object, ellipsis, hyperbole, absence of the body.",
      effect: "A small familiar object carries the whole horror of death, making grief specific and politically undeniable.",
      use: "War, grief, object symbolism, trauma.",
      compare: "Kitchen's katsudon and tea objects preserve life and connection, and Neda's bracelet marks an irreversible loss."
    },
    {
      id: "p29",
      anchor: "'The Dowry', PDF p. 147",
      speaker: "Marjane",
      quote: "I had learned that you should always shout louder than your aggressor.",
      context: "After the war, Marjane argues with a school authority who tries to confiscate her bracelet.",
      device: "Aphorism, retrospective narration, first-person maxim.",
      effect: "Survival becomes a learned performance of defiance, and the reader sees how conflict has hardened the child.",
      use: "Resistance, education, adolescence, trauma.",
      compare: "Godot's Estragon often wants to leave but fails to act, while Marjane turns defiance into a conscious strategy."
    },
    {
      id: "p30",
      anchor: "'The Dowry', PDF p. 148",
      speaker: "Marjane's mother",
      quote: "We've gone from 3,000 prisoners under the Shah to 300,000 under your regime.",
      context: "The parents challenge a school official's claim that the Islamic Republic has no political prisoners.",
      device: "Statistical contrast, direct accusation, historical comparison.",
      effect: "The numbers expose the revolution's betrayal and show how official denial can be contradicted with historical evidence.",
      use: "Two regimes, hypocrisy, state violence, revolution.",
      compare: "Godot shows power changing positions without ending dependence, while Persepolis measures the change through explicit political numbers."
    },
    {
      id: "p31",
      anchor: "'The Dowry', PDF p. 150",
      speaker: "Narrator",
      quote: "To die a martyr is to inject blood into the veins of society.",
      context: "The parents explain the regime's rhetoric after Niloufar's execution.",
      device: "Metaphor, reported slogan, bodily imagery.",
      effect: "The state turns a young woman's death into a circulation of ideological lifeblood, and the metaphor exposes the cruelty of martyrdom discourse.",
      use: "Martyrdom, rhetoric, gender, state power.",
      compare: "Persepolis explicitly shows the state manufacturing sacrifice, while Godot also repeats promises of meaning without delivering them."
    },
    {
      id: "p32",
      anchor: "'The Dowry', PDF p. 151",
      speaker: "Marjane's parents",
      quote: "Your mother and I have decided to send you to Austria.",
      context: "After Marjane is expelled and endangered, her parents decide to send her abroad.",
      device: "Direct dialogue, abrupt plot turn.",
      effect: "The reader sees protection and loss arrive together: exile may save Marjane's body while separating her from family and country.",
      use: "Exile, family, protection, belonging.",
      compare: "Kitchen's Mikage gains a chosen home, while Marjane loses the home she has even as she gains safety."
    },
    {
      id: "p33",
      anchor: "'The Dowry', PDF p. 152",
      speaker: "Marjane's parents",
      quote: "We love you so much that we want you to go.",
      context: "The parents explain why sending their fourteen-year-old daughter away is an act of love.",
      device: "Paradox, direct address, emotional understatement.",
      effect: "The reader feels the contradiction between parental love and forced separation, making exile an act of sacrifice rather than adventure.",
      use: "Exile, family, love, sacrifice.",
      compare: "Kitchen's care is intimate and local, while Persepolis's care must cross borders and begin with separation."
    }
  ],
  godot: [
    {
      id: "g01",
      anchor: "Act I, PDF p. 2",
      speaker: "Estragon",
      quote: "Nothing to be done.",
      context: "Estragon gives up trying to remove his boot.",
      device: "Refrain, short declarative, opening action.",
      effect: "The line makes stalled effort both comic and existential before the plot explains anything.",
      use: "Waiting, habit, inaction, openings.",
      compare: "Kitchen's Mikage also struggles to act after loss, but cleaning and cooking gradually turn routine into agency."
    },
    {
      id: "g02",
      anchor: "Act I, PDF p. 3",
      speaker: "Vladimir",
      quote: "Hope deferred maketh the something sick, who said that?",
      context: "Vladimir half-remembers a biblical proverb while waiting for Godot.",
      device: "Misquotation, biblical allusion, interrogative syntax.",
      effect: "The line defines hope as illness produced by postponement and shows that religious language survives only as broken memory.",
      use: "Hope, deferral, religion, memory.",
      compare: "Kitchen's hope is tentative but embodied, while Godot's hope is a repeated message that does not arrive."
    },
    {
      id: "g03",
      anchor: "Act I, PDF p. 4",
      speaker: "Vladimir",
      quote: "One of the thieves was saved. It's a reasonable percentage.",
      context: "Vladimir discusses the two thieves crucified with Christ.",
      device: "Casual statistical diction, tragicomic understatement.",
      effect: "Salvation becomes a gamble, and the comic calculation makes religious certainty feel arbitrary.",
      use: "Religion, chance, salvation, tragicomedy.",
      compare: "Persepolis shows religion converted into a state promise, while Godot leaves salvation as a statistical uncertainty."
    },
    {
      id: "g04",
      anchor: "Act I, PDF p. 7",
      speaker: "Vladimir and Estragon",
      quote: "We're waiting for Godot. / We'll come back tomorrow. / And then the day after tomorrow. / Possibly.",
      context: "The pair confirm why they remain and imagine repeating the wait.",
      device: "Stichomythic exchange, repetition, modal uncertainty.",
      effect: "The reader sees waiting become a structure of time rather than a temporary action.",
      use: "Waiting, time, repetition, uncertainty.",
      compare: "Kitchen's repeated routines move toward a promised meeting tomorrow, while Godot's tomorrow simply restarts the wait."
    },
    {
      id: "g05",
      anchor: "Act I, PDF p. 11",
      speaker: "Estragon",
      quote: "Let's hang ourselves immediately!",
      context: "Bored and hungry, the pair consider hanging themselves for stimulation.",
      device: "Comic timing, abrupt imperative, vaudeville violence.",
      effect: "Suicide is made flippant and absurd, showing how boredom and inaction distort desire.",
      use: "Tragicomedy, suffering, boredom, agency.",
      compare: "Kitchen's Mikage experiences real despair in 'Full Moon', while Yoshimoto gives suffering interior weight rather than comic deflation."
    },
    {
      id: "g06",
      anchor: "Act I, PDF p. 17",
      speaker: "Pozzo",
      quote: "I am Pozzo! Does that name mean nothing to you?",
      context: "Pozzo announces himself with theatrical force.",
      device: "Exclamatory repetition, interrogative demand.",
      effect: "The reader sees identity as a performance that requires recognition from others.",
      use: "Identity, power, recognition, theatre.",
      compare: "Persepolis's veil and costume also require public recognition of a role."
    },
    {
      id: "g07",
      anchor: "Act I, PDF p. 18",
      speaker: "Vladimir",
      quote: "Oh he's a... he's a kind of acquaintance.",
      context: "Pozzo asks who Godot is.",
      device: "Ellipsis, vague classification, evasion.",
      effect: "The reader realizes that the figure controlling the plot is not even securely known to the characters.",
      use: "Godot, uncertainty, language, waiting.",
      compare: "Persepolis gives historical causes and dates, while Godot makes the central authority structurally undefined."
    },
    {
      id: "g08",
      anchor: "Act I, PDF p. 19",
      speaker: "Pozzo",
      quote: "Up pig! Every time he drops he falls asleep. Up hog!",
      context: "Pozzo controls Lucky with the rope and strips him of human status.",
      device: "Imperatives, animal imagery, stage direction with rope.",
      effect: "Domination becomes physical and verbal at once, while the audience sees how dehumanizing language supports violence.",
      use: "Power, cruelty, props, animalization.",
      compare: "Persepolis's state rhetoric dehumanizes sacrifice, while Godot performs dehumanization directly onstage."
    },
    {
      id: "g09",
      anchor: "Act I, PDF p. 22",
      speaker: "Estragon",
      quote: "Excuse me, Mister... the bones, you won't be wanting the bones?",
      context: "Estragon begs Pozzo for the leftover chicken bones.",
      device: "Hesitant syntax, ellipses, polite register against degradation.",
      effect: "Hunger makes social hierarchy bodily and turns a tiny food waste into an index of power.",
      use: "Food, class, dignity, hunger.",
      compare: "Kitchen makes sharing food a sign of care, while Godot makes food reveal unequal access and humiliation."
    },
    {
      id: "g10",
      anchor: "Act I, PDF p. 27",
      speaker: "Pozzo",
      quote: "The tears of the world are a constant quantity.",
      context: "Pozzo offers a theory of suffering after Lucky stops crying and Estragon begins.",
      device: "Aphorism, pseudo-philosophical register.",
      effect: "Suffering is converted into a tidy exchange system, exposing how powerful figures rationalize inequality.",
      use: "Suffering, power, philosophy, irony.",
      compare: "Kitchen's Eriko also philosophizes about suffering and joy, but her claim is grounded in care and ordinary experience."
    },
    {
      id: "g11",
      anchor: "Act I, PDF p. 31",
      speaker: "Vladimir",
      quote: "Time has stopped.",
      context: "Pozzo consults his watch as evening refuses to change.",
      device: "Short declarative, symbolic prop of the watch.",
      effect: "The line makes recursive time explicit and prepares the audience for an act without normal temporal progress.",
      use: "Time, waiting, circularity, props.",
      compare: "Persepolis uses framing returns to measure historical repetition, while Godot makes time itself stall onstage."
    },
    {
      id: "g12",
      anchor: "Act I, PDF p. 36",
      speaker: "Estragon",
      quote: "Nothing happens, nobody comes, nobody goes, it's awful!",
      context: "The group wait while Pozzo tries to make Lucky perform.",
      device: "Tricolon, parallel negation, exclamation.",
      effect: "The sentence states the play's non-action directly, turning dramatic emptiness into verbal rhythm.",
      use: "Waiting, nothingness, stasis, repetition.",
      compare: "Kitchen fills apparent non-action with cleaning and cooking, while Godot strips action down until absence becomes the event."
    },
    {
      id: "g13",
      anchor: "Act I, PDF p. 37",
      speaker: "Lucky",
      quote: "Given the existence as uttered forth in the public works of Puncher and Wattmann of a personal God...",
      context: "Lucky delivers his torrential monologue while wearing his thinking hat.",
      device: "Paratactic syntax, academic and religious parody, proper-name comedy, lack of punctuation.",
      effect: "The speech parodies the desire for total explanation and collapses philosophy, science, and theology into compulsive noise.",
      use: "Language, thought, religion, absurdity.",
      compare: "Persepolis's captions organize history, while Lucky's language shows explanation breaking apart."
    },
    {
      id: "g14",
      anchor: "Act II, PDF p. 42",
      speaker: "Estragon",
      quote: "They all change. Only we can't.",
      context: "Estragon and Vladimir debate whether Pozzo and Lucky have changed since Act I.",
      device: "Antithesis, short declarative, repetition-with-difference.",
      effect: "The line turns the two-act structure into an explicit problem: others may change, but the central pair remain trapped.",
      use: "Time, change, repetition, identity.",
      compare: "Kitchen's two-part structure changes Mikage from cared-for to carer, while Godot denies equivalent development."
    },
    {
      id: "g15",
      anchor: "Act II, PDF p. 45",
      speaker: "The Boy",
      quote: "Mr. Godot told me to tell you he won't come this evening but surely tomorrow.",
      context: "The Boy repeats Godot's promise in Act II.",
      device: "Reported speech, exact repetition, messenger plot device.",
      effect: "Hope is renewed without evidence, and the audience sees that the promise itself—not its fulfilment—keeps the plot going.",
      use: "Deferral, hope, repetition, the Boy.",
      compare: "Persepolis's plastic key promises paradise after death, and both texts make a future reward justify present suffering."
    },
    {
      id: "g16",
      anchor: "Act II, PDF p. 45",
      speaker: "Estragon and Vladimir",
      quote: "I'm unhappy. / Not really! Since when? / I'd forgotten. / Extraordinary the tricks that memory plays!",
      context: "Estragon suddenly realises he is unhappy but cannot remember when the feeling began.",
      device: "Stichomythia, comic reversal, memory motif.",
      effect: "Suffering is both real and unstable because memory cannot give it a continuous history.",
      use: "Memory, suffering, identity, tragicomedy.",
      compare: "Kitchen's Mikage also moves between grief and ordinary distraction, but sensory memory gives her loss continuity."
    },
    {
      id: "g17",
      anchor: "Act II, PDF p. 47",
      speaker: "Vladimir",
      quote: "Tell him... tell him you saw us. You did see us, didn't you?",
      context: "Vladimir asks the departing Boy to report that the pair existed and were seen.",
      device: "Imperative, hesitation, tag question.",
      effect: "Recognition becomes a fragile substitute for salvation, and the audience feels Vladimir's fear of not existing in another's memory.",
      use: "Recognition, presence, memory, dependence.",
      compare: "Persepolis turns memory into family testimony, while Godot reduces it to one anxious request."
    },
    {
      id: "g18",
      anchor: "Act II, PDF p. 48",
      speaker: "Estragon and Vladimir",
      quote: "Christ did. / All my life I've compared myself to him. / Yes. And they crucified quick.",
      context: "Estragon leaves his boots and compares himself with Christ.",
      device: "Allusion, comic deflation, colloquial syntax.",
      effect: "Religious identification and bitter humour collide, turning suffering into both self-dramatization and joke.",
      use: "Religion, suffering, tragicomedy, boots.",
      compare: "Persepolis uses religious promise politically, while Godot turns Christ into a comic comparison for personal suffering."
    },
    {
      id: "g19",
      anchor: "Act II, PDF p. 48",
      speaker: "Vladimir",
      quote: "Tomorrow everything will be better.",
      context: "Vladimir tries to comfort Estragon after the Boy's second message.",
      device: "Temporal promise, repeated formula, dramatic irony.",
      effect: "The audience hears optimism as repetition rather than evidence and anticipates another cycle of deferral.",
      use: "Hope, tomorrow, repetition, dramatic irony.",
      compare: "Kitchen's promised station pickup is ordinary and actionable, while Godot's tomorrow is pure repetition."
    },
    {
      id: "g20",
      anchor: "Act II, PDF p. 49",
      speaker: "Estragon",
      quote: "We weren't made for the same road. / No, nothing is certain.",
      context: "The pair wonder whether they would have been better alone.",
      device: "Metaphor, repetition of uncertainty, shared pause.",
      effect: "The reader sees companionship as both chosen and uncertain, with neither separation nor togetherness verified.",
      use: "Companionship, uncertainty, dependence, road.",
      compare: "Kitchen's Mikage fears losing Yuichi yet acts to keep him, while Godot's pair cannot decide whether closeness is worthwhile."
    },
    {
      id: "g21",
      anchor: "Act II, PDF p. 49",
      speaker: "Estragon and Vladimir",
      quote: "Well, shall we go? / Yes, let's go. [They do not move.]",
      context: "The play ends with verbal agreement and bodily immobility.",
      device: "Dialogue contradicted by stage direction, circular ending, bathos.",
      effect: "The ending separates speech from action and forces the audience to experience the persistence of habit.",
      use: "Endings, agency, stage directions, circularity.",
      compare: "Kitchen's ending moves toward an ordinary station pickup, while Yoshimoto lets the body cross distance where Beckett's bodies remain still."
    }
  ],
  kitchen: [
    {
      id: "k01",
      anchor: "'Kitchen', PDF p. 4",
      speaker: "Mikage",
      quote: "The place I like best in this world is the kitchen.",
      context: "Mikage opens the novella by explaining her attachment to kitchens.",
      device: "Direct statement, first-person voice, domestic imagery.",
      effect: "The reader immediately understands the kitchen as a structure of feeling rather than decorative setting.",
      use: "Kitchen, home, identity, openings.",
      compare: "Persepolis opens with the veil, and both openings convert a domestic or public object into the work's governing lens."
    },
    {
      id: "k02",
      anchor: "'Kitchen', PDF p. 6",
      speaker: "Mikage",
      quote: "The hum of the refrigerator kept me from thinking of my loneliness.",
      context: "After her grandmother's death, Mikage sleeps beside the refrigerator.",
      device: "Personification, sensory detail, domestic object.",
      effect: "A machine's continuous sound substitutes for lost human company and makes grief physically livable.",
      use: "Grief, home, sound, survival.",
      compare: "Godot's routines also fill silence, and the refrigerator's hum comforts, while the pair's talk often intensifies emptiness."
    },
    {
      id: "k03",
      anchor: "'Kitchen', PDF p. 6",
      speaker: "Mikage",
      quote: "I just wanted to sleep under the stars. I wanted to wake up in the morning light.",
      context: "Mikage describes her exhausted, listless condition after bereavement.",
      device: "Repetition of 'I wanted', simple natural imagery, parallel syntax.",
      effect: "The reader feels the desire for rest and light beneath the more acceptable language of exhaustion.",
      use: "Grief, desire, light, interiority.",
      compare: "Godot's characters also wish for rest and nightfall, while Mikage's wish carries the quieter pressure of possible death."
    },
    {
      id: "k04",
      anchor: "'Kitchen', PDF p. 12",
      speaker: "Yuichi",
      quote: "So why not move in with us?",
      context: "Yuichi invites the grieving Mikage to stay with him and Eriko.",
      device: "Casual interrogative, ordinary diction.",
      effect: "The reader sees care offered without melodrama, making shelter feel like a practical answer to isolation.",
      use: "Chosen family, home, care, invitation.",
      compare: "Godot's Vladimir and Estragon also depend on another body's presence, but their bond never becomes an open invitation to rebuild life."
    },
    {
      id: "k05",
      anchor: "'Kitchen', PDF p. 12",
      speaker: "Mikage describing Eriko",
      quote: "The whole of her gave off a marvelous light that seemed to vibrate with life force.",
      context: "Eriko enters for the first time.",
      device: "Light imagery, kinetic verb, sensory metaphor.",
      effect: "Eriko becomes an image of attachment and life before the reader receives her biography.",
      use: "Eriko, light, vitality, chosen family.",
      compare: "Persepolis often uses black space to figure danger, while Kitchen uses light to signal emotional shelter."
    },
    {
      id: "k06",
      anchor: "'Kitchen', PDF p. 21",
      speaker: "Eriko",
      quote: "But instead of rent, just make us soupy rice once in a while. Yours is so much better than Yuichi's.",
      context: "Eriko welcomes Mikage into the home and turns cooking into a form of belonging.",
      device: "Domestic dialogue, comic comparison, gift economy.",
      effect: "Care is exchanged through food rather than formal obligation, making chosen kinship practical and reciprocal.",
      use: "Food, family, care, domesticity.",
      compare: "Godot's bones expose unequal exchange, while Kitchen turns food into reciprocal attachment."
    },
    {
      id: "k07",
      anchor: "'Kitchen', PDF p. 36",
      speaker: "Mikage",
      quote: "I had a feeling that I wasn't crying over any one sad thing, but rather for many.",
      context: "After seeing a grandmother and child on the bus, Mikage breaks down.",
      device: "Parallel syntax, indeterminate quantity, retrospective reflection.",
      effect: "Grief becomes cumulative rather than traceable to one cause, so the reader feels its overflow.",
      use: "Grief, accumulation, family, interiority.",
      compare: "Godot's tears are a 'constant quantity', while Kitchen's tears carry many losses at once."
    },
    {
      id: "k08",
      anchor: "'Kitchen', PDF p. 36",
      speaker: "Mikage",
      quote: "I implored the gods: Please, let me live.",
      context: "Immediately after crying, Mikage looks toward a lit kitchen and asks to survive.",
      device: "Direct prayer, imperative, short sentence.",
      effect: "The reader experiences survival as a raw plea rather than a philosophical conclusion.",
      use: "Trauma, survival, prayer, hope.",
      compare: "Godot's characters wait for a divine or external answer, while Mikage asks for life while standing near food, steam, and work."
    },
    {
      id: "k09",
      anchor: "'Kitchen', PDF pp. 37-41",
      speaker: "Mikage",
      quote: "I had a dream. I was scrubbing the sink in the kitchen... / I just woke up and I'm starving... maybe I'll make some ramen.",
      context: "Mikage and Yuichi discover that they shared the same kitchen dream and ramen craving.",
      device: "Shared dream, parallel narration, ordinary food inside miraculous event.",
      effect: "Intimacy becomes an event the reader can recognise before the characters can explain it.",
      use: "Dream, subtle magical realism, intimacy, ramen.",
      compare: "Persepolis's imagined God is a private companion, while Kitchen's shared dream makes connection mutual."
    },
    {
      id: "k10",
      anchor: "'Kitchen', PDF p. 42",
      speaker: "Eriko",
      quote: "If a person hasn't ever experienced true despair, she grows old never knowing how to evaluate where she is in life ... never understanding what joy really is.",
      context: "Eriko waters the plants and gives Mikage her philosophy of suffering and joy.",
      device: "Parallel syntax, direct speech, plant-care setting.",
      effect: "Joy gains depth through contrast with suffering, while the reader sees care passed between generations.",
      use: "Suffering, joy, advice, plants.",
      compare: "Godot's tragicomedy keeps joy and suffering unstable, while Kitchen allows both to coexist with more warmth."
    },
    {
      id: "k11",
      anchor: "'Kitchen', PDF p. 43",
      speaker: "Mikage",
      quote: "Again and again I will suffer ... again and again I will get back on my feet. I will not be defeated. I won't let my spirit be destroyed.",
      context: "After Eriko's advice, Mikage anticipates future hardship.",
      device: "Anaphora, future modal, declarative repetition.",
      effect: "The reader hears resilience as a rhythm rather than a guarantee that suffering will disappear.",
      use: "Resilience, survival, future, agency.",
      compare: "Godot's repeated phrases circle without development, while Kitchen's repetition builds resolve."
    },
    {
      id: "k12",
      anchor: "'Full Moon', PDF p. 49",
      speaker: "Mikage",
      quote: "From the bottom of my heart, I wanted to give up ... I wanted to give up on living... In spite of the tempest raging within me, I walked the night path calmly.",
      context: "After learning of Eriko's death, Mikage walks to Yuichi's apartment.",
      device: "Intensifying repetition, storm metaphor, paradox of calm movement.",
      effect: "The reader sees despair and ordinary functioning coexist, which makes the grief feel physically credible.",
      use: "Trauma, despair, walking, survival.",
      compare: "Godot's pair also keep moving through routine while suffering, but Kitchen gives the inner tempest direct voice."
    },
    {
      id: "k13",
      anchor: "'Full Moon', PDF p. 52",
      speaker: "Yuichi and Mikage",
      quote: "So I've become an orphan. / That goes double for me.",
      context: "After Eriko's death, Yuichi and Mikage recognise their shared abandonment.",
      device: "Dark humour, reciprocal dialogue, compressed syntax.",
      effect: "The reader sees grief held between two people through a joke that prevents sentimentality while confirming closeness.",
      use: "Grief, companionship, dark humour, orphans.",
      compare: "Godot's Vladimir and Estragon also pair companionship with comic banter after loss, while Kitchen turns the joke toward tenderness."
    },
    {
      id: "k14",
      anchor: "Eriko's letter, 'Full Moon', PDF p. 53",
      speaker: "Eriko",
      quote: "But I find that I'm body and soul a woman. A mother in name and in fact.",
      context: "Eriko's will defines her identity after death.",
      device: "Direct declarative, bodily metaphor, epistolary voice.",
      effect: "Eriko claims her womanhood and motherhood in her own words, preserving agency even after transphobic violence.",
      use: "Eriko, gender, motherhood, identity.",
      compare: "Persepolis's veil is femininity enforced by the state, while Eriko's womanhood is asserted through authorship and care."
    },
    {
      id: "k15",
      anchor: "'Full Moon', PDF p. 56",
      speaker: "Mikage",
      quote: "Truly great people emit a light that warms the hearts of those around them.",
      context: "Mikage thinks of Eriko after her death.",
      device: "Light metaphor, aphorism, retrospective narration.",
      effect: "Eriko's care is remembered as warmth, but the image also measures how dark the world feels without her.",
      use: "Eriko, light, memory, loss.",
      compare: "Godot waits for a light or arrival that never appears, while Kitchen preserves the light of another person in memory."
    },
    {
      id: "k16",
      anchor: "'Full Moon', PDF p. 57",
      speaker: "Mikage",
      quote: "Despair does not necessarily result in annihilation, that one can go on as usual in spite of it... Was that what it means to be an adult, to live with ugly ambiguities?",
      context: "Mikage reflects on grief becoming part of ordinary life.",
      device: "Abstract diction, rhetorical question, retrospective reflection.",
      effect: "The reader understands adulthood as endurance of contradiction, not emotional resolution.",
      use: "Grief, adulthood, ambiguity, survival.",
      compare: "Godot calls habit a deadener, while Kitchen makes ordinary continuation both necessary and morally difficult."
    },
    {
      id: "k17",
      anchor: "'Full Moon', PDF p. 60",
      speaker: "Mikage",
      quote: "But—that one summer of bliss. In that kitchen. / No matter what, I want to continue living with the awareness that I will die. Without that, I am not alive.",
      context: "Mikage remembers learning to cook and living with Eriko and Yuichi.",
      device: "Fragmented syntax, domestic image, paradox.",
      effect: "The kitchen becomes the memory that makes life worth continuing, while death-awareness prevents easy happiness.",
      use: "Kitchen, joy, death, survival.",
      compare: "Godot's tree and routines offer weak continuity, while Kitchen makes a specific room carry the force of life."
    },
    {
      id: "k18",
      anchor: "'Full Moon', PDF p. 65",
      speaker: "Mikage to Yuichi",
      quote: "It was all your imagination. And imagination is sometimes worse than reality.",
      context: "Yuichi describes fearing that Mikage would reject him after Eriko's death.",
      device: "Antithesis, aphorism, direct dialogue.",
      effect: "The reader sees fear create a second reality that isolates Yuichi more than the relationship itself does.",
      use: "Fear, imagination, dependence, communication.",
      compare: "Godot's characters also invent explanations for absence, while Kitchen shows how honest contact can correct imagination."
    },
    {
      id: "k19",
      anchor: "'Full Moon', PDF p. 76",
      speaker: "Mikage",
      quote: "Much of one's life history is etched in the senses. And things of no particular importance, or irreplaceable things, can suddenly resurface in a cafe one winter night.",
      context: "Mikage and Yuichi drink Earl Grey tea in a quiet café.",
      device: "Sensory metaphor, aphorism, retrospective narration.",
      effect: "The reader understands memory as involuntary and sensory rather than orderly recall.",
      use: "Memory, senses, tea, café.",
      compare: "Persepolis consciously draws memory as testimony, while Kitchen shows memory arriving involuntarily through taste and atmosphere."
    },
    {
      id: "k20",
      anchor: "'Full Moon', PDF p. 78",
      speaker: "Mikage",
      quote: "This must be jealousy. Like children when they first learn why people say 'ouch,' this was my first experience of it.",
      context: "Mikage realises she is jealous when Yuichi says Eriko taught him to open car doors for women.",
      device: "Simile, childhood comparison, sudden self-awareness.",
      effect: "The reader sees Mikage's youth and growing romantic attachment in one small, comic recognition.",
      use: "Jealousy, adolescence, love, interiority.",
      compare: "Godot's jealousy over food and recognition is more overt, while Kitchen makes romantic jealousy quiet and internal."
    },
    {
      id: "k21",
      anchor: "'Full Moon', PDF p. 85",
      speaker: "Chika",
      quote: "Then it hit me—they're in love. Of course, no doubt about it, you're in love.",
      context: "Chika tells Mikage what she inferred from Yuichi's fear of burdening Mikage.",
      device: "External focalizer, repetition, comic certainty.",
      effect: "An outside voice converts diffuse attachment into a named possibility, while the reader also sees how confidently others can misread intimacy.",
      use: "Love, recognition, outside perspective, catalyst.",
      compare: "Godot's Vladimir needs a Boy to recognise him, while Kitchen uses Chika's judgement to make love visible."
    },
    {
      id: "k22",
      anchor: "'Full Moon', PDF p. 86",
      speaker: "Mikage",
      quote: "Maybe he was even thinking of not coming back for some time. I was sure of it.",
      context: "Mikage tries to understand why Yuichi has gone to the inn.",
      device: "Free indirect uncertainty, modal repetition, interiority.",
      effect: "The reader shares Mikage's fear that Yuichi may disappear into grief.",
      use: "Fear, disappearance, Yuichi, suspense.",
      compare: "Godot is defined by the fear of someone not arriving, while Kitchen turns that fear toward someone who may be leaving."
    },
    {
      id: "k23",
      anchor: "'Full Moon', PDF p. 87",
      speaker: "Chika",
      quote: "I can't believe in the gods. We'll never see dear Eriko again, and I can't bear it.",
      context: "Chika sobs in the soba shop after speaking about Eriko's murder.",
      device: "Direct speech, lament, repetition of disbelief.",
      effect: "Grief becomes communal and irreverent, allowing the reader to see Eriko's absence as unbearable rather than explained.",
      use: "Grief, Eriko, religion, lament.",
      compare: "Persepolis's Marjane loses faith after Anoosh's execution, while Kitchen's Chika loses belief in gods after Eriko's death."
    },
    {
      id: "k24",
      anchor: "'Full Moon', PDF p. 92",
      speaker: "Yuichi and Mikage",
      quote: "Both of us under the same night sky, both with empty bellies. / It seemed like the worst kind of treachery.",
      context: "Yuichi eats only tofu at the inn while Mikage secretly sits before a katsudon.",
      device: "Parallel syntax, comic irony, sensory contrast.",
      effect: "The reader sees food distinguish their situations while shared hunger still creates intimacy.",
      use: "Food, distance, companionship, humour.",
      compare: "Godot's bone scene exposes inequality through food, while Kitchen uses food contrast to show care, guilt, and desire."
    },
    {
      id: "k25",
      anchor: "'Full Moon', PDF p. 98",
      speaker: "Mikage",
      quote: "We all believe we can choose our own path... But perhaps it's more accurate to say that we make the choice unconsciously... with the daily actions we do over and over, we decide as though by instinct.",
      context: "Mikage lies injured on the inn roof after climbing up with the katsudon.",
      device: "Philosophical reflection, repetition, action theory embedded in plot.",
      effect: "The reader sees agency as formed through repeated small actions rather than a single heroic decision.",
      use: "Agency, habit, choice, action.",
      compare: "Godot's characters repeat actions without change, while Kitchen suggests repetition can train the self toward care."
    },
    {
      id: "k26",
      anchor: "'Full Moon', PDF p. 99",
      speaker: "Mikage",
      quote: "I came to deliver a katsudon. It didn't seem fair that only I should get to eat.",
      context: "Mikage arrives at Yuichi's window with takeout food.",
      device: "Comic understatement, concrete object, first-person explanation.",
      effect: "Heroic rescue is scaled down to food delivery, making care ordinary, funny, and believable.",
      use: "Katsudon, care, understatement, humour.",
      compare: "Godot's characters plan grand changes and fail to move, while Mikage's small delivery becomes real action."
    },
    {
      id: "k27",
      anchor: "'Full Moon', PDF p. 100",
      speaker: "Mikage to Yuichi",
      quote: "But right now there's this katsudon. Go ahead, eat it.",
      context: "Mikage refuses Yuichi's abstraction and directs him to eat.",
      device: "Imperative, demonstrative, concrete noun.",
      effect: "The reader sees care become direct and practical when explanation and argument are insufficient.",
      use: "Care, katsudon, action, survival.",
      compare: "Godot's endless talk postpones action, while Kitchen interrupts rumination with food."
    },
    {
      id: "k28",
      anchor: "'Full Moon', PDF p. 102",
      speaker: "Yuichi and Mikage",
      quote: "I wanted you to see me when I'm feeling more manly, when I'm feeling strong. / Will you tear a telephone book in half for me?",
      context: "Yuichi admits his shame about vulnerability, and Mikage responds with an absurd joke.",
      device: "Dialogue, comic hyperbole, role reversal.",
      effect: "The joke exposes conventional masculinity as ridiculous while making vulnerability speakable between them.",
      use: "Masculinity, vulnerability, gender, humour.",
      compare: "Godot's Pozzo performs mastery through command and collapses into dependence, while Kitchen makes the same performance laughable."
    },
    {
      id: "k29",
      anchor: "'Full Moon', PDF p. 105",
      speaker: "Mikage",
      quote: "There will be so much pleasure, so much suffering. With or without Yuichi. The beacon of the faraway lighthouse revolved.",
      context: "Mikage walks by the dark sea after reviving Yuichi with food.",
      device: "Parallel syntax, light-in-darkness imagery, lighthouse symbol.",
      effect: "Hope becomes directional but not absolute: the light turns toward her without removing the darkness.",
      use: "Lighthouse, hope, suffering, independence.",
      compare: "Persepolis returns to repeated historical patterns, while Kitchen returns to a beam that guides without promising rescue."
    },
    {
      id: "k30",
      anchor: "'Full Moon', PDF p. 106",
      speaker: "Mikage narrating",
      quote: "Yuichi sounded happy. / 'I'm picking you up at the station tomorrow... What time are you getting in?' / The room was warm, filling with steam from the boiling water.",
      context: "After Yuichi calls, Mikage imagines their ordinary reunion.",
      device: "Quoted dialogue, domestic sensory detail, open ending.",
      effect: "The reader sees hope in ordinary logistics and steam rather than marriage or complete recovery.",
      use: "Endings, hope, home, steam, ordinary care.",
      compare: "Godot's final agreement to leave is contradicted by non-movement, while Kitchen's pickup is ordinary, tentative, and more possible."
    }
  ]
};

const LENSES = [
  {
    id: "power",
    label: "Power and resistance",
    question: "Where does power live, and what forms can resistance take?",
    shared: "All three works make authority visible through repeated bodily practices and ordinary objects rather than treating power as an abstract idea.",
    difference: "Satrapi locates power in a named state, Beckett makes it relational and performative, and Yoshimoto traces it through gender norms, intimacy, violence, and the limits of care.",
    thesis: "Although all three writers show that power is reproduced through small, repeated gestures, Satrapi exposes an external state that must police private life, Beckett reveals domination as a mutual performance, and Yoshimoto locates power in the intimate scripts through which people care for or constrain one another.",
    caution: "Do not claim that Kitchen is apolitical. Eriko's murder and Yuichi's fear of unmanliness show that gender norms and violence structure private life.",
    pairs: ["pg", "pk", "gk"],
    moves: {
      persepolis: {
        choice: "Iconic object, satire, and compulsory public visibility",
        evidence: "The veil, the gold-painted key, the passport, and the punk raid",
        effect: "The state enters clothing, belief, mobility, and taste, and resistance becomes small, private, compromised, and often reproduced as new authority."
      },
      godot: {
        choice: "Blocking, rope, command, and role reversal",
        evidence: "Pozzo drives Lucky with rope and whip, and in Act II he is blind and helpless while Vladimir repeats his language",
        effect: "Domination is a bond: mastery needs the subordinate body to perform itself, and reversal does not abolish the script."
      },
      kitchen: {
        choice: "Character contrast, delayed revelation, and domestic action",
        evidence: "Eriko's self-authored motherhood, Yuichi's shame, Okuno's accusation, and Mikage's rescue",
        effect: "Power operates through gender scripts and vulnerability, and care can answer constraint, but Eriko's murder and the lovers' dependence limit any easy liberation."
      }
    }
  },
  {
    id: "ritual",
    label: "Waiting, ritual, and agency",
    question: "When does repetition create continuity, and when does it replace choice?",
    shared: "Each text builds meaning through recurring actions: waiting, play, cleaning, eating, calling, leaving, and returning.",
    difference: "Beckett makes repetition circular and largely deadening, Satrapi makes it historical and ironic, and Yoshimoto tests whether domestic ritual can become restorative action.",
    thesis: "All three texts treat ritual as a structure for enduring time, but Satrapi uses recurrence to expose political repetition, Beckett shows habit substituting for agency, and Yoshimoto asks whether ordinary routines can be converted into decisive care.",
    caution: "Avoid turning Kitchen into a simple progress narrative. Mikage's final journey is tentative, impulsive, and still shadowed by grief.",
    pairs: ["pg", "pk", "gk"],
    moves: {
      persepolis: {
        choice: "Episodic return, framing effect, and ironic repetition",
        evidence: "The repeated veil, the tier return in 'The Bicycle,' and the cycle from Shah to Islamic Republic",
        effect: "Repetition reveals history as a pattern of coercion and compromised resistance rather than linear liberation."
      },
      godot: {
        choice: "Two-act repetition-with-difference and failed stage action",
        evidence: "Boots, hats, the Boy's message, returning pairs, and 'They do not move'",
        effect: "Ritual creates an impression of existence and fills time, while the final contradiction shows speech separated from agency."
      },
      kitchen: {
        choice: "Domestic action as plot and two-part structure",
        evidence: "Cleaning, cooking, the shared dream, work, calling, and the katsudon journey",
        effect: "Mikage's routines move from private refuge to practical agency, and action becomes care without becoming a cure."
      }
    }
  },
  {
    id: "grief",
    label: "Suffering, grief, and hope",
    question: "How can a text make pain meaningful without making it redemptive or sentimental?",
    shared: "All three texts refuse to separate suffering from ordinary life: violence, loneliness, and loss enter bodies, jokes, meals, and daily routines.",
    difference: "Satrapi answers loss with memory and art, Beckett leaves companionship and tomorrow unverified, and Yoshimoto makes bodily care and shared appetite carry tentative hope.",
    thesis: "Satrapi, Beckett, and Yoshimoto all resist sentimental consolation, but Satrapi turns grief into counter-history, Beckett makes hope structurally uncertain, and Yoshimoto locates survival in the ordinary transfer of care.",
    caution: "Do not equate Beckett's ambiguity with complete nihilism or Yoshimoto's hope with resolution. Both texts preserve counter-evidence.",
    pairs: ["pg", "pk", "gk"],
    moves: {
      persepolis: {
        choice: "Juxtaposition, object symbolism, and retrospective testimony",
        evidence: "The water cell, Anoosh's bread swan, Neda's body, and the command never to forget",
        effect: "Memory and art preserve humanity and create political testimony, but they do not reverse death or restore innocence."
      },
      godot: {
        choice: "Tragicomedy, pause, and deferred message",
        evidence: "Hanging as banter, bones and hunger, the Boy's tomorrow, and Vladimir's 'habit is a great deadener'",
        effect: "Comedy and companionship make suffering bearable without giving it a stable meaning or secure redemption."
      },
      kitchen: {
        choice: "Sensory interiority, light-in-darkness, and domestic action",
        evidence: "The refrigerator, Eriko's letter, cleaning, the lighthouse, and katsudon",
        effect: "Grief remains physical and ongoing, while care and appetite make joy vivid inside suffering."
      }
    }
  },
  {
    id: "identity",
    label: "Identity, gender, and self-making",
    question: "Who defines the self: the state, social scripts, memory, relationships, or the person acting?",
    shared: "Each text investigates identity as something made and tested through roles, bodies, names, clothing, memory, and recognition.",
    difference: "Satrapi's self forms against public regulation, Beckett's selves dissolve into unreliable memory and role-play, and Yoshimoto's identity emerges through care, gender authorship, and relationship.",
    thesis: "All three writers reject fixed identity, but Satrapi stages the self against state scripts, Beckett exposes identity as an unstable performance, and Yoshimoto imagines selfhood as relational without making it merely dependent.",
    caution: "Do not flatten Eriko into a symbol of gender freedom, because Yoshimoto gives her agency, maternal love, social danger, and mortality.",
    pairs: ["pg", "pk", "gk"],
    moves: {
      persepolis: {
        choice: "Veil, contraband costume, and double focalization",
        evidence: "The Veil, the Che Guevara mirror sequence, and Kim Wilde",
        effect: "Identity is tested between public conformity and private self-fashioning, while the adult narrator judges the child's provisional roles."
      },
      godot: {
        choice: "Hats, names, role-play, and forgetting",
        evidence: "Lucky's thinking hat, the hat exchange, and uncertain recognition of Pozzo, Lucky, and the Boy",
        effect: "Identity becomes a transferable prop and a memory effect, so selfhood cannot be secured by name, costume, or recognition alone."
      },
      kitchen: {
        choice: "Character contrast, dialogue, and inversion of gender scripts",
        evidence: "Eriko's letter, Yuichi's fear of weakness, and Mikage's rescue",
        effect: "Gender is asserted through practice, yet social scripts still wound, and identity becomes stable only through repeated relational action."
      }
    }
  },
  {
    id: "memory",
    label: "Memory, time, and truth",
    question: "How does memory make the past present, and what happens when it fails?",
    shared: "All three works use non-linear echoes, recurring images, and gaps to show that the past does not stay safely behind the present.",
    difference: "Satrapi reconstructs memory as ethical testimony, Beckett shows memory eroding into repetition, and Yoshimoto makes the past return through sensory attachment.",
    thesis: "Memory functions differently across the three texts: Satrapi turns retrospection into testimony, Beckett makes forgetting a crisis of identity and time, and Yoshimoto uses sensory recollection to connect loss to present care.",
    caution: "For Persepolis, separate what the panel shows, what is historically documented, and what is family testimony.",
    pairs: ["pg", "pk", "gk"],
    moves: {
      persepolis: {
        choice: "Adult caption, gutter, archive, and family testimony",
        evidence: "The water cell and bath, the return to childhood scenes, the dedication",
        effect: "Memory assembles fragments into counter-history, while the reader is asked to notice the difference between experience and later understanding."
      },
      godot: {
        choice: "Recursive time, forgetting, and uncertain return",
        evidence: "Act II's few leaves, Estragon's forgotten visitors, and the Boy who may be different",
        effect: "Time moves enough to make repetition visible but not enough to secure progress, identity, or a reliable account of the past."
      },
      kitchen: {
        choice: "Sensory trigger, shared dream, and recurring image",
        evidence: "Tea and cake, the lighthouse song, the kitchen sounds, and Eriko's letter",
        effect: "Memory returns through the body and makes past attachment available for present care, without reversing loss."
      }
    }
  },
  {
    id: "home",
    label: "Home, exile, and belonging",
    question: "Is home a place, a relationship, a practice, or an absence?",
    shared: "Each text places pressure on the idea of a stable home and asks what people do when the place that should hold them is lost or uninhabitable.",
    difference: "Satrapi's home is crossed by state power and exile, Beckett's stage removes home entirely, and Yoshimoto makes home a portable practice of care.",
    thesis: "All three texts show that belonging is precarious, but Satrapi moves home across borders under political pressure, Beckett reduces it to a bare road and temporary company, and Yoshimoto makes it through kitchens, meals, and chosen kin.",
    caution: "Kitchen's home is not purely safe, because distance, jealousy, and grief show that made homes remain fragile.",
    pairs: ["pg", "pk", "gk"],
    moves: {
      persepolis: {
        choice: "Two-part structure, threshold imagery, and repeated veil",
        evidence: "The departure to Vienna, return to Iran, marriage, divorce, and second departure",
        effect: "Home becomes layered and mobile, and neither Iran nor Vienna supplies simple belonging."
      },
      godot: {
        choice: "Bare setting, entrances/exits, and the repeated road",
        evidence: "The country road, one tree, temporary company, and failure to leave",
        effect: "The stage removes domestic shelter, turning presence itself into the only fragile form of home."
      },
      kitchen: {
        choice: "Domestic space, plants, meals, calls, and night travel",
        evidence: "The refrigerator, Tanabe apartment, shared sofa, tea, and the inn",
        effect: "Home is made through repeated attention and can travel with care, although dependence and loss keep it provisional."
      }
    }
  },
  {
    id: "objects",
    label: "Objects, food, and material evidence",
    question: "How do ordinary things carry political systems, emotions, and relationships?",
    shared: "All three writers make meaning through concrete objects and bodily practices rather than relying only on abstract statement.",
    difference: "Satrapi's objects are evidence of state power and class, Beckett's props externalize abstract conditions onstage, and Yoshimoto's food and rooms become media of memory and care.",
    thesis: "Material things function as compressed arguments: Satrapi turns objects into political evidence, Beckett makes props perform power and habit, and Yoshimoto converts food and domestic objects into a language of care.",
    caution: "Never write 'the object symbolizes X' without showing the action or change that produces the meaning.",
    pairs: ["pg", "pk", "gk"],
    moves: {
      persepolis: {
        choice: "Recurring icon and satirical material contrast",
        evidence: "The veil, cheap gold key, bread swan, cigarette, tapes, and passport",
        effect: "Objects expose who is regulated, sacrificed, consoled, or allowed to move, and their material cheapness or fragility critiques ideology."
      },
      godot: {
        choice: "Prop symbolism and blocking",
        evidence: "Rope and whip, boots, hats, bones, tree, and baggage",
        effect: "Props turn power, habit, thought, and hunger into visible relations that can be repeated, exchanged, or reversed."
      },
      kitchen: {
        choice: "Motif, sensory detail, and domestic action",
        evidence: "The kitchen, refrigerator, tea, ramen, plants, telephone, and katsudon",
        effect: "Objects mediate attachment and agency: feeding becomes a way of speaking and moving when explanation is insufficient."
      }
    }
  },
  {
    id: "form",
    label: "Form, perspective, and reader position",
    question: "How does the medium make the central idea something the reader or audience experiences?",
    shared: "All three texts make form part of the argument: comics, drama, and lyrical prose do not merely deliver similar themes in different containers.",
    difference: "Satrapi positions the reader between child and adult, Beckett makes the audience wait in the theatre, and Yoshimoto places the reader inside Mikage's sensory consciousness.",
    thesis: "The three forms produce different kinds of knowledge: Satrapi's graphic counterpoint creates critical empathy, Beckett's stagecraft forces audiences to experience stalled time, and Yoshimoto's sensory interiority makes grief and care bodily.",
    caution: "Name the medium-specific choice first. 'Narrative perspective' is too vague unless you explain whose view, through what device, and with what effect.",
    pairs: ["pg", "pk", "gk"],
    moves: {
      persepolis: {
        choice: "Panels, gutters, captions, scale, and framing effect",
        evidence: "The Veil opening and the nine-panel ending of 'The Bicycle'",
        effect: "The reader sees a child's experience and an adult's judgment at once, producing irony and empathy without a narrator's direct verdict."
      },
      godot: {
        choice: "Dialogue, silence, blocking, stage directions, and meta-theatrical waiting",
        evidence: "Pauses, Lucky's monologue, the hat play, and 'They do not move'",
        effect: "The audience experiences absence and duration directly, while spoken intention is corrected by stage action."
      },
      kitchen: {
        choice: "First-person interiority, sensory prose, motifs, and subtle magical realism",
        evidence: "The refrigerator, shared dream, tactile cleaning, and final lighthouse",
        effect: "The reader is placed close to embodied grief and can feel how ordinary action becomes care."
      }
    }
  }
];

const CROSSWALK = [
  {
    technique: "Repetition with difference",
    function: "Shows development, entrapment, or historical pattern without linear explanation.",
    persepolis: "Episodic chapters and tier returns repeat images with changed historical understanding.",
    godot: "Act II repeats the road, visitors, message, and routines while memory and bodies change unpredictably.",
    kitchen: "'Full Moon' repeats loss with a shift in agency: Mikage moves from receiving care to offering it."
  },
  {
    technique: "Framing and return",
    function: "Turns recurrence into judgment, irony, or uncertain change.",
    persepolis: "The final tier of 'The Bicycle' echoes the opening composition to expose Marjane's false heroic understanding.",
    godot: "The final 'They do not move' returns the play to the wait while contradicting the dialogue's decision to leave.",
    kitchen: "The lighthouse moves from dream to final shore, returning as orientation rather than resolution."
  },
  {
    technique: "Object as compressed argument",
    function: "Makes systems, emotions, or relations visible and repeatable.",
    persepolis: "The cheap plastic key condenses religion, class, war, and propaganda into one satirical object.",
    godot: "The rope makes domination a visible bond that outlasts Pozzo's authority.",
    kitchen: "Katsudon turns care into an action a body can carry across distance."
  },
  {
    technique: "Juxtaposition",
    function: "Pressures one idea by placing it beside an opposing image, action, or register.",
    persepolis: "Childhood play sits beside adult protest, state violence, and martyrdom.",
    godot: "Vaudeville comedy sits beside hunger, abuse, and thoughts of suicide.",
    kitchen: "Warmth, appetite, and laughter appear inside grief and fear rather than after they disappear."
  },
  {
    technique: "Irony and comic deflection",
    function: "Prevents sentimentality and critiques power, while keeping suffering ethically present.",
    persepolis: "Retrospective framing makes the child's heroic certainty ironic.",
    godot: "Comic timing makes cruelty and despair difficult to place morally, and laughter becomes both relief and evasion.",
    kitchen: "Dark jokes about masculinity and destruction defuse panic without denying it."
  },
  {
    technique: "Voice, perspective, and uncertainty",
    function: "Controls how knowledge is limited, trusted, or made intimate.",
    persepolis: "Adult captions and child focalization create double vision and retrospective judgment.",
    godot: "No narrator exists, and dialogue and stage directions contradict each other, so truth is unstable and embodied.",
    kitchen: "Controlled first-person interiority gives immediate sensory knowledge while remaining a shaped, retrospective narrative."
  },
  {
    technique: "Silence, gap, and withholding",
    function: "Makes absence an active formal force.",
    persepolis: "Gutters and blank space ask the reader to infer what connects moments and what was not understood.",
    godot: "Pauses and the withheld arrival make duration and absence audible and visible.",
    kitchen: "Delayed news of Eriko's death and unspoken feeling create gaps that actions such as calling and feeding later cross."
  },
  {
    technique: "Open ending",
    function: "Defines the meaning of hope, agency, or resolution by what is withheld.",
    persepolis: "Departure remains open, and memory continues across borders without producing a settled home.",
    godot: "The promise to leave is contradicted by non-movement, reopening the wait.",
    kitchen: "A station pickup, warm apartment, and steam project continuity without declaring grief cured or romance complete."
  }
];

const PAIRS = [
  {
    id: "pg",
    short: "Persepolis + Godot",
    label: "Power, waiting, and form",
    headline: "Persepolis and Waiting for Godot",
    chooseWhen: "Relevant topics: power, habit, time, memory, recognition, suffering, endings, and form.",
    claim: "Both Satrapi and Beckett show that domination and waiting become durable when people repeat the gestures available to them, but Satrapi locates that pattern in a named state and historical struggle, while Beckett abstracts it into command, role-play, and dependence.",
    contrast: "Satrapi supplies historical direction and retrospective judgment, while Beckett removes historical explanation and replaces progress with recursive stage time.",
    moves: [
      {
        point: "Power is reproduced through ordinary gestures",
        relation: "Both make ideology visible in small practices, but Satrapi's practices are enforced by a state while Beckett's are performed through unequal relations."
      },
      {
        point: "Repetition can expose or deaden agency",
        relation: "Satrapi's returns create historical irony and memory, while Beckett's repetitions suspend progress and separate speech from action."
      },
      {
        point: "Recognition is fragile",
        relation: "Marjane seeks a counter-history that will be remembered, while Vladimir asks the Boy for proof that he was seen."
      },
      {
        point: "Form judges or withholds",
        relation: "Graphic counterpoint gives the reader two layers of understanding, while theatre makes the audience wait without an explanatory narrator."
      }
    ],
    pitfalls: [
      "Do not reduce Persepolis to politics and Godot to philosophy, and compare the mechanisms that make each structure work.",
      "Do not say Godot means nothing. Its uncertainty is carefully produced and can be analysed."
    ]
  },
  {
    id: "pk",
    short: "Persepolis + Kitchen",
    label: "Public history and intimate care",
    headline: "Persepolis and Kitchen",
    chooseWhen: "Relevant topics: ordinary objects, memory, family, gender, identity, suffering, hope, home, and private life.",
    claim: "Satrapi and Yoshimoto both turn ordinary objects into archives of loss and attachment, but Satrapi's veil, key, and passport expose how public power invades private life, while Yoshimoto's kitchens, food, and plants reclaim domestic practice as a means of repair.",
    contrast: "Persepolis asks what memory must preserve against the state, while Kitchen asks what care can restore after loss. Their openings are especially comparable: both begin with a girl or young woman whose familiar world has been stripped away, but Satrapi's child moves into history while Mikage's body moves into a kitchen.",
    moves: [
      {
        point: "Objects carry systems and relationships",
        relation: "Satrapi's objects are evidence of regulation and sacrifice, while Yoshimoto's objects are media through which care is given and received."
      },
      {
        point: "Grief becomes bodily",
        relation: "Marjane reenacts the water cell in a bath, while Mikage scrubs, cooks, travels, and feeds. Both make historical or emotional pain physical."
      },
      {
        point: "Gender is scripted and contested",
        relation: "The veil imposes femininity publicly, while Eriko authors womanhood and motherhood, while Yuichi struggles with masculine shame."
      },
      {
        point: "Memory seeks continuity",
        relation: "Satrapi preserves memory as counter-history, while Yoshimoto lets sensory memory connect the dead to present acts of care."
      }
    ],
    pitfalls: [
      "Do not let emotional overlap become plot summary. Keep public scale, form, and the different functions of objects in every comparison.",
      "Kitchen should not be presented as simply hopeful, because the ending remains provisional."
    ]
  },
  {
    id: "gk",
    short: "Godot + Kitchen",
    label: "Ritual, care, and endings",
    headline: "Waiting for Godot and Kitchen",
    chooseWhen: "Relevant topics: waiting, habit, ritual, food, companionship, dependence, action, hope, endings, and suffering.",
    claim: "Both Beckett and Yoshimoto use ritual to manufacture continuity, but Beckett's circular stage action exposes routine as a substitute for agency, while Yoshimoto's sensory practices become a means of surviving grief and choosing life.",
    contrast: "Godot keeps intention and movement apart, while Kitchen makes a phone call, taxi, wall, and meal cross the threshold between feeling and action.",
    moves: [
      {
        point: "Ritual structures time",
        relation: "Boots, hats, and messages repeat without development, and cleaning, cooking, and calling become a rhythm that enables movement."
      },
      {
        point: "Companionship is necessary but uneven",
        relation: "Vladimir and Estragon stay together despite irritation, while Mikage and Yuichi depend on each other, yet care must become action rather than mere closeness."
      },
      {
        point: "Food defines dignity or care",
        relation: "Bones expose hierarchy and hunger, and katsudon becomes embodied care and revived appetite."
      },
      {
        point: "Endings test agency",
        relation: "Godot's 'They do not move' contradicts the decision to leave, while Kitchen projects an ordinary station pickup, warm room, and steam without claiming complete resolution."
      }
    ],
    pitfalls: [
      "Do not romanticize Beckett's ambiguity as freedom or resolve Kitchen into a simple happy ending.",
      "Compare intention and action as formal problems, not only as character decisions."
    ]
  }
];

const RELATIONSHIP_PAIRS = {
  pg: {
    label: "Persepolis + Waiting for Godot",
    edge: "Power / memory / form",
    fit: "Broadest overall question range",
    shared: "Both texts show how power, repetition, memory, and uncertain endings shape what people can do.",
    difference: "Satrapi places these pressures in a named state and historical struggle, while Beckett turns them into relational performance and stalled stage time.",
    bestFor: [
      "Power and resistance",
      "Memory and forgetting",
      "Repetition and endings",
      "Graphic memoir versus drama",
      "Individual versus public role"
    ],
    coverage: {
      power: 5,
      trauma: 3,
      companionship: 4,
      memory: 5,
      identity: 4,
      home: 3,
      ritual: 5,
      form: 5
    },
    connections: [
      {
        label: "Power becomes visible in ordinary objects",
        a: "Persepolis: the veil is worn on the body, while the gold-painted plastic key converts a religious promise into class sacrifice.",
        b: "Waiting for Godot: Pozzo's rope and whip turn mastery into blocking, and Lucky carries the baggage that sustains Pozzo's status.",
        bridge: "Both texts materialize authority in objects, but Satrapi's objects expose state ideology while Beckett's props perform a relational bond."
      },
      {
        label: "Repetition produces judgment or entrapment",
        a: "Persepolis: adult captions and the tier return in 'The Bicycle' turn retrospective repetition into irony and judgment.",
        b: "Waiting for Godot: Act II repeats the road, tree, visitors, message, and routines while forgetting destabilizes identity.",
        bridge: "Satrapi's repetition builds counter-history and critical distance, while Beckett's repetition suspends progress and separates intention from action."
      },
      {
        label: "Suffering depends on recognition from another",
        a: "Persepolis: Anoosh's execution destroys Marjane's heroic narrative, and Neda's body makes political violence intimate.",
        b: "Waiting for Godot: companionship interrupts loneliness, but Vladimir's plea that the Boy remember seeing him leaves recognition fragile.",
        bridge: "Both texts make suffering depend on another person's response, but Satrapi preserves testimony while Beckett leaves recognition unverified."
      },
      {
        label: "Form controls distance and contradiction",
        a: "Persepolis: panels, gutters, and captions create a gap between the child's experience and the adult's understanding before an open departure.",
        b: "Waiting for Godot: pauses, stage directions, and dialogue create contradiction before 'They do not move' reopens the wait.",
        bridge: "Graphic form gives the reader retrospective distance, while theatre makes the audience experience contradiction as duration."
      }
    ],
    thesis: "Both Satrapi and Beckett show that domination and waiting become durable through repeated gestures, but Satrapi locates the pattern in historical state power while Beckett makes it relational and performative."
  },
  pk: {
    label: "Persepolis + Kitchen",
    edge: "Memory / objects / home",
    fit: "Strongest for memory, gender, family, and material culture",
    shared: "Both texts turn ordinary objects and domestic experience into archives of loss, identity, and attachment.",
    difference: "Satrapi makes objects evidence of public power and class, while Yoshimoto makes domestic practice a medium of memory and care.",
    bestFor: [
      "Memory and loss",
      "Objects and material culture",
      "Gender and identity",
      "Family and home",
      "Suffering and hope"
    ],
    coverage: {
      power: 4,
      trauma: 4,
      companionship: 4,
      memory: 5,
      identity: 5,
      home: 5,
      ritual: 4,
      form: 5
    },
    connections: [
      {
        label: "Ordinary objects become archives",
        a: "Persepolis: the veil, plastic key, bread swan, and passport carry coercion, sacrifice, dignity, and unequal mobility.",
        b: "Kitchen: the refrigerator, kitchen tools, tea, and food carry memory, survival, appetite, and attachment.",
        bridge: "Satrapi turns objects into evidence of what power does to people, while Yoshimoto turns domestic objects into practices through which people act on loss."
      },
      {
        label: "Memory is registered through the body",
        a: "Persepolis: Marjane fills a deep bath until her hands wrinkle in order to imagine her grandfather's water cell.",
        b: "Kitchen: Mikage cleans, cooks, travels, and feeds Yuichi, giving grief a tactile rhythm that the body can perform.",
        bridge: "Both texts make inherited history or personal loss physical, but Satrapi directs the body toward testimony while Yoshimoto directs it toward care."
      },
      {
        label: "Gender is regulated, authored, and vulnerable",
        a: "Persepolis: veiling and public morality policing make women's bodies visible sites of state authority.",
        b: "Kitchen: Eriko authors her womanhood and motherhood, while Yuichi's shame and Eriko's murder expose the violence of gender norms.",
        bridge: "State regulation and intimate self-authorship differ, but both texts show that gender scripts determine who may appear, love, and act freely."
      },
      {
        label: "Home is disrupted and remade",
        a: "Persepolis: revolution, exile to Vienna, return, marriage, divorce, and departure prevent home from becoming stable.",
        b: "Kitchen: the Tanabe apartment becomes a chosen home, while Izu and the final promised pickup test whether care can survive distance.",
        bridge: "Satrapi's home is crossed by public history, while Yoshimoto's home is made through repeated domestic attention and remains provisional."
      }
    ],
    thesis: "Satrapi and Yoshimoto both turn ordinary objects into archives of loss, but Persepolis exposes how public power invades private life while Kitchen reclaims domestic practice as repair."
  },
  gk: {
    label: "Waiting for Godot + Kitchen",
    edge: "Trauma / companionship / ritual",
    fit: "Best for paired figures enduring trauma, grief, or uncertainty",
    shared: "Both centre two people whose companionship is necessary but imperfect while they live through grief, waiting, and uncertain recovery.",
    difference: "Godot traps the bond in circular inaction and comic repetition, while Kitchen lets care become practical action through cleaning, travel, food, and feeding, though dependence remains.",
    bestFor: [
      "Trauma and grief",
      "Companionship and dependence",
      "Waiting versus action",
      "Suffering and hope",
      "Ritual, food, and endings"
    ],
    coverage: {
      power: 2,
      trauma: 5,
      companionship: 5,
      memory: 4,
      identity: 4,
      home: 3,
      ritual: 5,
      form: 5
    },
    connections: [
      {
        label: "Trauma is lived as waiting, repetition, and grief",
        a: "Waiting for Godot: Estragon is beaten again, Vladimir fears loneliness, and Pozzo turns birth and death into a single grim interval.",
        b: "Kitchen: Mikage says she wanted to give up living, while Eriko's murder returns grief as a delayed revelation and physical shock.",
        bridge: "Both texts refuse a clean recovery, but Beckett makes trauma circular and uncertain, while Yoshimoto tests whether ordinary action can restore movement."
      },
      {
        label: "Companionship is necessary but entangled with dependence",
        a: "Waiting for Godot: Vladimir wakes Estragon when lonely, and the pair repeatedly threaten separation while remaining bound to each other.",
        b: "Kitchen: Mikage and Yuichi rely on each other after loss, but Okuno exposes jealousy, and Chiko's certainty about their love increases the pressure to act.",
        bridge: "In both works, another person keeps loneliness at bay without resolving it, while Kitchen asks whether care can become action, while Godot shows how easily care remains routine."
      },
      {
        label: "Food and ritual expose dignity, dependence, and care",
        a: "Waiting for Godot: bones and root vegetables turn hunger and rank into bodily fact, while boots, hats, and songs fill empty time.",
        b: "Kitchen: tea creates intimacy, cleaning restores rhythm, and katsudon becomes embodied care when Mikage carries it across the night.",
        bridge: "Godot's rituals mainly expose what is withheld or failing, while Kitchen tests whether the same ordinary practices can become restorative."
      },
      {
        label: "Endings measure the distance between intention and movement",
        a: "Waiting for Godot: 'Yes, let's go' is contradicted by 'They do not move,' so the ending reopens the wait.",
        b: "Kitchen: Mikage scales a wall and feeds Yuichi, while the promised station pickup and warm apartment project tentative continuity.",
        bridge: "Beckett leaves agency trapped inside contradiction, while Yoshimoto makes movement modest, impulsive, and incomplete, but real."
      }
    ],
    thesis: "Both Beckett and Yoshimoto present companionship as a way of surviving trauma and time, but Beckett's circular rituals expose habit as a substitute for agency while Yoshimoto's domestic practices become tentative care and action."
  }
};

const RELATIONSHIP_DIMENSIONS = [
  ["power", "Power and politics"],
  ["trauma", "Trauma and grief"],
  ["companionship", "Companionship and dependence"],
  ["memory", "Memory and objects"],
  ["identity", "Identity and gender"],
  ["home", "Home and family"],
  ["ritual", "Ritual and waiting"],
  ["form", "Form and endings"]
];

const ADAPTATION_CASES = [
  {
    id: "gk-companionship",
    pair: "gk",
    title: "Companionship during trauma",
    anchor: "Two people remain together while grief and waiting continue.",
    evidenceA: "Waiting for Godot: Estragon is beaten, Vladimir fears loneliness, and the pair repeatedly threaten separation while staying together.",
    evidenceB: "Kitchen: Mikage and Yuichi depend on one another after Eriko's death, and Okuno and Chika complicate whether their bond is family, love, or mutual need.",
    angles: [
      {
        type: "Concept-based",
        question: "How do writers explore the relationship between trauma and dependence?",
        focus: "Trauma and dependence",
        deviceA: "Repetition, vaudeville exchange, pauses, and the recurring image of the pair together.",
        deviceB: "Controlled first-person interiority, sensory detail, and Chiko's external declaration of love.",
        effectA: "The audience feels how repetition simultaneously sustains companionship and prevents change.",
        effectB: "The reader feels intimacy through Mikage's body and uncertainty through the competing explanations of others.",
        message: "Beckett presents companionship as necessary but unable to resolve trauma, and Yoshimoto presents dependence as potentially healing once it becomes active care.",
        thesis: "Both Beckett and Yoshimoto present companionship as a response to trauma, but Beckett's repeated routines keep dependence trapped in an unresolved present, while Yoshimoto makes dependence meaningful only when Mikage turns it into action.",
        topic: "Although both texts treat companionship as a way of surviving trauma, they differ in whether closeness remains a repeated condition or becomes the basis for care."
      },
      {
        type: "Theme-based",
        question: "How do two works present companionship and survival?",
        focus: "Companionship and survival",
        deviceA: "Parallel pairs, circular two-act structure, and the contradiction between dialogue and final stage direction.",
        deviceB: "Two-part structure, tactile verb catalogues, and the movement from the Tanabe home to the inn.",
        effectA: "Company prevents total isolation but remains ethically uneven and politically patterned.",
        effectB: "Care moves from being received to being given, making survival relational and practical.",
        message: "Godot asks whether companionship is enough to make endurance meaningful, and Kitchen suggests that survival becomes more possible when care is acted on.",
        thesis: "Both writers make survival depend on another person, but Beckett's companionship remains trapped inside repetition, whereas Yoshimoto tests whether care can move from comfort to decisive action.",
        topic: "Companionship in both texts is a condition of survival, yet only Kitchen converts dependence into practical care."
      },
      {
        type: "Concept-based",
        question: "How is vulnerability represented in two works?",
        focus: "Vulnerability and masculine expectation",
        deviceA: "Comic deflation, physical dependency, and Pozzo's collapse from mastery into blindness.",
        deviceB: "Dialogue about weakness and manliness, the night rescue, and the joke about tearing a telephone book.",
        effectA: "The audience sees mastery as fragile and vulnerability as unavoidable.",
        effectB: "The reader sees Yuichi's shame made comic and finally speakable through another person's care.",
        message: "Both texts expose masculine mastery as a vulnerable performance, and Kitchen offers a way to joke about and survive that exposure.",
        thesis: "Both Beckett and Yoshimoto expose masculinity as a fragile performance, but Beckett leaves vulnerability trapped in dependence, while Yoshimoto uses humour, care, and role reversal to make vulnerability shareable.",
        topic: "Vulnerability dismantles masculine mastery in both works, though Yoshimoto presents that dismantling as the beginning of intimacy rather than the end of agency."
      }
    ]
  },
  {
    id: "gk-action",
    pair: "gk",
    title: "The final non-departure and the katsudon journey",
    anchor: "A decision to move is tested by whether the body actually acts.",
    evidenceA: "Waiting for Godot: Estragon says 'Yes, let's go,' but the stage direction states 'They do not move.'",
    evidenceB: "Kitchen: Mikage eats katsudon, calls Yuichi, takes a taxi, climbs the wall, and feeds him takeout food.",
    angles: [
      {
        type: "Concept-based",
        question: "How do writers explore the tension between intention and action?",
        focus: "Intention and action",
        deviceA: "Contradiction between dialogue and stage direction.",
        deviceB: "Impulsive plot action supported by tactile verbs and concrete objects.",
        effectA: "The audience experiences speech and agency pulling apart.",
        effectB: "The reader sees care become bodily, risky, and consequential.",
        message: "Beckett presents action as blocked by habit and uncertainty, and Yoshimoto presents action as modest and impulsive, but real.",
        thesis: "Both texts test whether intention can become action, but Beckett's stage direction traps intention in contradiction while Yoshimoto makes Mikage's care bodily and decisive.",
        topic: "The comparison turns on the movement from intention to action: Beckett separates them through stage direction, while Yoshimoto joins them through the body."
      },
      {
        type: "Theme-based",
        question: "How have writers made endings memorable?",
        focus: "Endings and hope",
        deviceA: "Circular ending, final contradiction, reopening of the wait.",
        deviceB: "Night journey, lighthouse, promised station pickup, and imagined warmth and steam.",
        effectA: "The ending denies closure and leaves the audience inside repetition.",
        effectB: "The ending offers ordinary continuity without pretending grief is cured.",
        message: "Godot defines hope by what is withheld, and Kitchen defines hope through small acts that remain open to failure.",
        thesis: "Both endings avoid complete resolution, but Beckett makes memorable uncertainty through contradiction, while Yoshimoto makes memorable hope through ordinary movement, food, and the promise of return.",
        topic: "The endings are memorable because they define hope differently: Beckett withholds movement, while Yoshimoto makes provisional movement carry hope."
      }
    ]
  },
  {
    id: "pg-power",
    pair: "pg",
    title: "The veil and plastic key / Pozzo's rope and command",
    anchor: "Power becomes visible through repeated objects and bodily gestures.",
    evidenceA: "Persepolis: the veil regulates public femininity, and the plastic key turns religious promise into class sacrifice.",
    evidenceB: "Waiting for Godot: Pozzo controls Lucky with rope, whip, baggage, food, and commands.",
    angles: [
      {
        type: "Concept-based",
        question: "How do writers show how power becomes habitual?",
        focus: "Power and habit",
        deviceA: "Iconic recurring objects, satire, and compulsory public repetition.",
        deviceB: "Prop symbolism, blocking, command, and role reversal.",
        effectA: "The reader sees ideology enter clothing, belief, class, and daily behaviour.",
        effectB: "The audience sees domination as a repeated performance that survives the master's decline.",
        message: "Satrapi locates habitual power in a named state, and Beckett makes it relational and performative.",
        thesis: "Both texts show that power survives by becoming habitual, but Satrapi materializes it in state objects and public rules, while Beckett stages it as a relational performance between master and subordinate.",
        topic: "Power becomes durable in both works through repetition, though Satrapi locates that repetition in state ideology and Beckett locates it in performed dependence."
      },
      {
        type: "Theme-based",
        question: "How do writers present power and resistance?",
        focus: "Power and resistance",
        deviceA: "Satirical contrast, framing returns, and private contraband.",
        deviceB: "Hat exchange, role-play, failure to move, and uncertainty about who holds power.",
        effectA: "Resistance appears brave, compromised, private, and sometimes reproduced as new authority.",
        effectB: "Resistance is weakened by dependence, habit, and the internalization of the master's script.",
        message: "Both texts question simple rebellion: Satrapi shows revolutionary power repeating old coercion, while Beckett shows subordinates playing out the roles they inherit.",
        thesis: "Both writers question the simplicity of resistance, but Satrapi traces how revolution can reproduce state coercion, while Beckett shows resistance weakened by dependence and role-play.",
        topic: "Resistance is compromised in both works because power has already shaped the gestures through which characters oppose it."
      }
    ]
  },
  {
    id: "pk-memory",
    pair: "pk",
    title: "The water-cell bath and cleaning the kitchen",
    anchor: "Memory and grief are performed through the body and ordinary domestic action.",
    evidenceA: "Persepolis: Marjane fills a deep bath until her hands wrinkle in order to imagine her grandfather's imprisonment.",
    evidenceB: "Kitchen: Mikage scrubs, wipes, cooks, and later crosses the night to feed Yuichi.",
    angles: [
      {
        type: "Concept-based",
        question: "How is memory embodied in two works?",
        focus: "Embodiment and memory",
        deviceA: "Symbolic water, bodily reenactment, and layered generational framing.",
        deviceB: "Sensory diction, tactile verb catalogues, and recurring domestic motifs.",
        effectA: "The reader feels inherited history enter the child's body as empathy.",
        effectB: "The reader feels grief become a rhythm the body can repeat and eventually direct toward care.",
        message: "Satrapi makes memory an ethical inheritance, and Yoshimoto makes memory a practical resource for continuing.",
        thesis: "Both writers make memory bodily, but Satrapi turns the body toward historical empathy and testimony, while Yoshimoto turns ordinary action toward care and survival.",
        topic: "In both texts the body becomes an archive, yet it preserves political history in Persepolis and converts grief into domestic agency in Kitchen."
      },
      {
        type: "Theme-based",
        question: "How do writers present loss and survival?",
        focus: "Loss and survival",
        deviceA: "Object symbolism, graphic juxtaposition, and retrospective captions.",
        deviceB: "Motif modulation, two-part structure, and the movement from cleaning to cooking and feeding.",
        effectA: "Loss is preserved through objects and memory without being overcome.",
        effectB: "Survival appears as repeatable action and tentative attachment rather than recovery.",
        message: "Both texts refuse clean recovery: Satrapi answers loss with remembrance, while Yoshimoto answers it with ordinary care.",
        thesis: "Both texts refuse to resolve loss completely, but Satrapi makes survival depend on memory and testimony, while Yoshimoto makes it depend on repeated domestic care.",
        topic: "Loss does not disappear in either text, and the difference lies in whether ordinary action serves remembrance or recovery."
      }
    ]
  }
];

const PAPER2 = {
  facts: [
    ["Task", "Compare two works in one argument, using both content and form"],
    ["Time", "1 hour 45 minutes"],
    ["No texts", "Use precise scenes, short quotations, panels, props, and stage actions from memory"],
    ["Balance", "Give both works comparable analytical depth"],
    ["Central rule", "Put explicit comparison in every body paragraph"]
  ],
  criteria: [
    {
      code: "A",
      title: "Knowledge and interpretation",
      text: "Accurate, detailed knowledge of both works, and interpretation beyond plot."
    },
    {
      code: "B1",
      title: "Analysis of choices",
      text: "Name the writer's technique or formal choice and explain its effect."
    },
    {
      code: "B2",
      title: "Comparative analysis",
      text: "Make similarities and differences do interpretive work in explicit comparative sentences."
    },
    {
      code: "C",
      title: "Focus and organisation",
      text: "One thesis drives coherent, balanced paragraphs that keep answering the question."
    },
    {
      code: "D",
      title: "Language",
      text: "Precise, controlled academic register and accurate medium-specific terminology."
    }
  ],
  timing: [
    ["5 min", "Decode command, focus, qualifier, and required relation"],
    ["5 min", "Choose the pair with the strongest three points of evidence"],
    ["10 min", "Draft thesis and outline three comparative body paragraphs"],
    ["75 min", "Write introduction, body, and conclusion"],
    ["10 min", "Proofread thesis alignment, comparison, accuracy, and register"]
  ],
  planningModels: {
    pg: {
      thesis: "Both Satrapi and Beckett show that power and waiting become durable through repeated gestures, but Satrapi locates the pattern in a named state and historical struggle, while Beckett abstracts it into command, role-play, and dependence.",
      paragraphs: [
        {
          point: "Power is reproduced through ordinary objects and repeated bodily practices.",
          a: "Persepolis: the veil and plastic key turn state ideology into things worn, distributed, and obeyed. Satrapi's iconic objects expose how authority enters clothing, belief, and class.",
          b: "Waiting for Godot: Pozzo's rope and whip turn domination into visible blocking. The stage image shows that mastery depends on the subordinate body it claims to own.",
          link: "Both texts materialize power, but Satrapi's objects expose an external state, while Beckett's props perform a relational bond that survives reversal."
        },
        {
          point: "Repetition determines whether characters can turn habit into agency.",
          a: "Persepolis: recurring images and framing returns produce historical irony. The repetition of authoritarian practices exposes revolution betrayed by a new regime.",
          b: "Waiting for Godot: Act II repeats the road, visitors, message, and routines. Repetition creates the impression of existence while separating speech from action.",
          link: "Satrapi's recurrence produces memory and judgment, while Beckett's recurrence suspends progress and makes habit both survivable and deadening."
        },
        {
          point: "Form controls whether the reader judges the pattern or experiences its uncertainty.",
          a: "Persepolis: child focalization and adult captions create double vision. The reader sees what young Marjane cannot yet understand, producing retrospective irony.",
          b: "Waiting for Godot: dialogue, silence, and stage directions create no authoritative narrator. The audience must wait without an explanatory frame.",
          link: "Graphic counterpoint supplies critical distance, while theatre makes uncertainty and duration harder to master."
        }
      ]
    },
    pk: {
      thesis: "Satrapi and Yoshimoto both turn ordinary objects into archives of loss and attachment, but Persepolis makes objects evidence of public power, while Kitchen makes domestic practice a medium of care.",
      paragraphs: [
        {
          point: "Ordinary objects condense larger systems of power, memory, and value.",
          a: "Persepolis: the plastic key condenses religion, class, and war into a cheap object. Its material triviality satirizes the state's promise of paradise.",
          b: "Kitchen: the refrigerator, kitchen utensils, and food carry memory and survival. Domestic objects become practical media through which Mikage can act.",
          link: "Satrapi's objects expose what an institution does to a person, while Yoshimoto's objects show what a person can do for another."
        },
        {
          point: "Grief and political history become bodily experiences.",
          a: "Persepolis: Marjane fills a deep bath to imagine her grandfather's water cell. Bodily reenactment turns inherited history into empathy.",
          b: "Kitchen: Mikage cleans, cooks, travels, and feeds Yuichi. Tactile action gives grief a rhythm that the body can perform.",
          link: "Both texts make history or loss physical, but Satrapi turns the body toward testimony, while Yoshimoto turns it toward care."
        },
        {
          point: "Memory and domestic practice produce different forms of continuity.",
          a: "Persepolis: adult captions and episodic panels reconstruct memory as counter-history against official forgetting.",
          b: "Kitchen: sensory memory, the shared dream, and the lighthouse connect loss to present attachment without reversing it.",
          link: "Memory in Satrapi preserves evidence and demands judgment, and memory in Yoshimoto makes attachment available for present action."
        }
      ]
    },
    gk: {
      thesis: "Both Beckett and Yoshimoto use ritual to give time a repeatable shape, but Beckett exposes routine as a substitute for agency, while Yoshimoto makes domestic rhythm the means by which Mikage acts.",
      paragraphs: [
        {
          point: "Ritual organizes time and makes endurance possible.",
          a: "Waiting for Godot: boots, hats, songs, complaints, and repeated plans fill time. Habit gives the impression of existence but keeps the pair from leaving.",
          b: "Kitchen: cleaning, cooking, work, and calls give grief a repeatable rhythm. Mikage's routines create continuity when meaning is unavailable.",
          link: "Both texts use repetition to survive time, but Beckett asks whether habit deadens agency, while Yoshimoto tests whether ritual can enable it."
        },
        {
          point: "Food and practical care define dignity and relationship.",
          a: "Waiting for Godot: Pozzo's chicken bones and Estragon's hunger turn status into something bodily. Food reveals unequal access and dependence.",
          b: "Kitchen: katsudon becomes embodied care when Mikage carries it across the night to Yuichi. Feeding converts feeling into a decisive action.",
          link: "Food marks domination in Godot and repair in Kitchen, reversing the same material detail from evidence of hierarchy into a medium of care."
        },
        {
          point: "Endings test the distance between intention and action.",
          a: "Waiting for Godot: 'They do not move' contradicts the dialogue's agreement to leave, reopening the wait.",
          b: "Kitchen: Mikage's night journey and the promised station pickup project ordinary continuity without declaring grief resolved.",
          link: "Beckett leaves agency trapped in contradiction, while Yoshimoto makes movement tentative but real."
        }
      ]
    }
  },
  decoder: [
    {
      label: "Command",
      prompt: "What mental action is required?",
      examples: "Compare, discuss, examine, explore, in what ways, to what extent",
      instruction: "Use the command to choose your mode: relation, evaluation, causal explanation, or degree of agreement."
    },
    {
      label: "Focus",
      prompt: "Which concept must govern every paragraph?",
      examples: "Power, identity, memory, suffering, ritual, home, form, endings",
      instruction: "Put the focus word or a clear synonym in the thesis and every topic sentence."
    },
    {
      label: "Qualifier",
      prompt: "What limits, conditions, or comparisons does the question set?",
      examples: "In the opening sections, to what extent, how far, with what effect",
      instruction: "A qualifier is not decoration. It determines the scope and strength of your claim."
    },
    {
      label: "Required relation",
      prompt: "What must the comparison reveal?",
      examples: "Similar methods, different effects, one reversal, a shared concern, a changing pattern",
      instruction: "Decide the relation before selecting evidence, so the evidence does not become two isolated lists."
    }
  ],
  blueprints: [
    {
      step: "01",
      title: "Introduction",
      parts: [
        "One sentence establishing the topic or tension in the question.",
        "Brief orientation to both titles and the relevant aspect of each world.",
        "A comparative thesis naming both works, the focus, a shared claim, and a decisive difference.",
        "Optional signpost of the three comparative points."
      ],
      avoid: "Do not summarize both plots or announce that 'both works are similar and different.'"
    },
    {
      step: "02",
      title: "Body paragraph",
      parts: [
        "Comparative topic sentence naming both works and the point of comparison.",
        "Text A: precise evidence -> authorial choice -> effect -> interpretation.",
        "Bridge and explicit relation to Text B.",
        "Text B: equally precise evidence -> choice -> effect -> difference or complication.",
        "Synthesis: what the relation reveals that neither example alone could show."
      ],
      avoid: "Do not save comparison for the final sentence if the paragraph has so far been two separate mini-readings."
    },
    {
      step: "03",
      title: "Conclusion",
      parts: [
        "Reformulate the thesis rather than copying it.",
        "Draw the three body points into one final insight about the question's focus.",
        "State what the comparison reveals that a single-text reading would miss."
      ],
      avoid: "Do not introduce new evidence, new terms, or a final rhetorical question."
    }
  ],
  paragraphModel: [
    {
      label: "Comparative claim",
      text: "Both Satrapi and Yoshimoto turn ordinary objects into archives of loss, but where Satrapi makes the object evidence of public power, Yoshimoto makes domestic practice a medium of repair."
    },
    {
      label: "Text A: choice",
      text: "In Persepolis, the gold-painted plastic key given to poor boys condenses religion, class, and war into a deliberately cheap object."
    },
    {
      label: "Text A: effect",
      text: "Its material triviality satirizes the state's promise of paradise, while the fact that it is distributed to poor children exposes sacrifice as a class structure rather than a universal religious duty."
    },
    {
      label: "Bridge",
      text: "Yoshimoto also uses a modest object to carry value, but she redirects materiality from ideological evidence toward care."
    },
    {
      label: "Text B: choice and effect",
      text: "When Mikage carries katsudon across the night to Yuichi, the takeout container transforms food into a physical argument: care means crossing distance and placing something edible in another person's hands."
    },
    {
      label: "Comparative synthesis",
      text: "The comparison therefore reveals two opposite functions for the ordinary object: Satrapi's key reveals how an institution manufactures sacrifice, while Yoshimoto's meal reveals how a private person can manufacture continuity after loss."
    }
  ],
  thesisRoutes: [
    {
      focus: "Power and control",
      pair: "Persepolis + Godot",
      thesis: "While Satrapi and Beckett both show that domination survives by becoming habitual, Satrapi locates it in an external state that regulates bodies and objects, whereas Beckett makes it a relational performance in which master and subordinate remain bound to the same script.",
      plan: [
        "Power enters through ordinary objects: veil/key versus rope/whip.",
        "Repetition turns domination into habit: history repeats, and Act II replays command.",
        "Form judges or withholds: graphic irony versus stage contradiction."
      ]
    },
    {
      focus: "Ordinary objects and memory",
      pair: "Persepolis + Kitchen",
      thesis: "Both Satrapi and Yoshimoto make ordinary objects carry loss across time, but Persepolis turns objects into political evidence that must be remembered against the state, while Kitchen turns sensory objects into practices through which care can continue.",
      plan: [
        "Objects condense systems: key/passport versus kitchen/food.",
        "Memory becomes bodily: bath reenactment versus cleaning and sensory recall.",
        "Hope differs: counter-history versus tentative continuity."
      ]
    },
    {
      focus: "Ritual and agency",
      pair: "Godot + Kitchen",
      thesis: "Although Beckett and Yoshimoto both use ritual to give time a repeatable shape, Beckett's circular routines expose habit as a substitute for action, while Yoshimoto's domestic rhythms become the means by which Mikage moves from endurance to embodied care.",
      plan: [
        "Ritual organizes time: boots/hats versus cleaning/cooking.",
        "Repetition tests change: Act II returns without progress, while 'Full Moon' repeats loss with new agency.",
        "Endings test movement: non-departure versus the night journey and promised pickup."
      ]
    },
    {
      focus: "Suffering and hope",
      pair: "Godot + Kitchen",
      thesis: "Both Godot and Kitchen refuse to separate hope from suffering, but Beckett's tragicomic companionship leaves hope as an unverified tomorrow, whereas Yoshimoto makes hope concrete through food, touch, movement, and the decision to act for another person.",
      plan: [
        "Comic deflation keeps suffering unstable.",
        "Companionship enables survival but does not guarantee agency.",
        "Endings withhold certainty in different ways."
      ]
    },
    {
      focus: "Identity and gender",
      pair: "Persepolis + Kitchen",
      thesis: "Satrapi and Yoshimoto both show identity being shaped by social scripts, yet Persepolis stages selfhood against the state's compulsory public femininity, while Kitchen explores gender as authored practice and relational care that remains vulnerable to violence and dependence.",
      plan: [
        "Public script versus self-authored role: veil versus Eriko.",
        "Bodies become sites of judgment: Marjane's visibility, Yuichi's shame.",
        "Agency remains limited through exile and complicity, and through murder and dependence."
      ]
    },
    {
      focus: "Home and belonging",
      pair: "Persepolis + Kitchen",
      thesis: "Both texts ask whether home can survive loss, but Satrapi represents home as a place crossed by state power and exile, whereas Yoshimoto makes home a portable practice of kitchens, meals, calls, and chosen kin.",
      plan: [
        "Initial shelter is disrupted: revolution/exile versus grandmother's death.",
        "Domestic objects create or expose belonging.",
        "Open endings redefine home as memory and care rather than fixed location."
      ]
    }
  ],
  phrasebank: [
    {
      category: "Choice and effect",
      phrases: [
        ["encodes", "The veil encodes the state's demand that femininity remain publicly legible."],
        ["dramatizes", "The hat exchange dramatizes identity as a transferable role rather than a stable essence."],
        ["materializes", "The tactile verb catalogue materializes grief as a sequence of small bodily actions."],
        ["positions", "Double focalization positions the reader between the child's sincerity and the adult's retrospective judgment."],
        ["unsettles", "The final stage direction unsettles the apparent agreement to leave."],
        ["withholds", "Beckett withholds the arrival that a conventional plot would use to orient the audience."]
      ]
    },
    {
      category: "Comparison and contrast",
      phrases: [
        ["Both writers...", "Both writers make ordinary objects carry abstract systems, but they assign those objects different ethical work."],
        ["Where Satrapi..., Beckett...", "Where Satrapi supplies historical explanation, Beckett removes the coordinates that would make suffering causally intelligible."],
        ["The contrast is not simply..., but...", "The contrast is not simply public versus private, because it is between memory that preserves evidence and ritual that fills an absence."],
        ["This pattern reverses...", "The pattern reverses across the texts: repetition deadens agency in Godot, while repetition becomes the rhythm through which Mikage acts."],
        ["A comparable move occurs...", "A comparable move occurs when Mikage feeds Yuichi, though Yoshimoto converts the object from evidence of power into a medium of care."]
      ]
    },
    {
      category: "Qualification",
      phrases: [
        ["seems to... but ultimately...", "The ending seems to promise departure, but the final stage direction ultimately exposes the persistence of habit."],
        ["qualified by", "The redemptive force of food is qualified by Mikage's dependence, impulsiveness, and still-visible grief."],
        ["not merely", "Eriko is not merely a symbol of gender freedom, because her murder exposes the social violence that limits self-authorship."],
        ["although... nevertheless...", "Although the kitchen begins as a private refuge, it nevertheless becomes the site from which Mikage acts for another person."],
        ["this does not erase", "This hope does not erase loss, and it makes ordinary continuity visible beside it."]
      ]
    },
    {
      category: "Evidence and structure",
      phrases: [
        ["This choice is clearest when...", "This choice is clearest when the nine-panel sequence returns to its opening tier."],
        ["The effect is reinforced by...", "The effect is reinforced by the gutter, which asks the reader to infer the political danger between heroic poses."],
        ["The sequence moves from... to...", "The sequence moves from refuge to agency as cleaning becomes cooking, calling, travelling, and feeding."],
        ["Across the two acts...", "Across the two acts, the return of the road, tree, visitors, and message makes difference visible without making progress certain."],
        ["Taken together...", "Taken together, these patterns show that materiality can expose domination or become a practice of care."]
      ]
    },
    {
      category: "Interpretive synthesis",
      phrases: [
        ["Read together, the texts suggest...", "Read together, the texts suggest that care is not the opposite of power, because care must be practised against the scripts that make people dependent."],
        ["The comparison reveals...", "The comparison reveals that objects do not carry one stable meaning: their significance depends on the action they enable."],
        ["This difference matters because...", "This difference matters because it changes whether repetition is understood as political pattern, existential trap, or restorative rhythm."],
        ["What links the works is not..., but...", "What links the works is not a shared answer about suffering, but a shared refusal to make suffering meaningful too quickly."],
        ["Neither text allows...", "Neither text allows ritual to be read one-sidedly: habit may deaden, yet it also makes unbearable time survivable."]
      ]
    }
  ],
  checklist: [
    "Thesis names both works, the question's focus, a shared claim, and a meaningful difference.",
    "Each body paragraph opens with a point of comparison involving both works.",
    "Every example moves through evidence, authorial choice, effect, and interpretation.",
    "Each paragraph contains an explicit comparative sentence that does interpretive work.",
    "Medium-specific vocabulary is accurate: panel, gutter, caption, stage direction, blocking, interiority, motif.",
    "Both works receive comparable space and analytical depth.",
    "Counter-evidence or qualification prevents a one-note reading.",
    "Conclusion synthesizes the comparison and introduces no new evidence."
  ]
};

const QUESTION_BANK = [
  {
    question: "How and to what effect do writers use ordinary objects to explore larger conflicts?",
    focus: "Objects / power / form",
    pair: "Persepolis + Kitchen",
    route: "Compare objects as political evidence with objects as practices of care, and use Godot props as a third reference only if useful."
  },
  {
    question: "What questions about power has your study of two works raised?",
    focus: "Power / resistance",
    pair: "Persepolis + Godot",
    route: "External state versus relational performance, so compare the veil and key with rope, command, and role reversal."
  },
  {
    question: "What can a writer accomplish through repetition?",
    focus: "Ritual / structure",
    pair: "Godot + Kitchen",
    route: "Circular repetition as deadening habit versus two-part repetition as shifted agency."
  },
  {
    question: "How have two writers presented the relationship between suffering and hope?",
    focus: "Grief / hope",
    pair: "Godot + Kitchen",
    route: "Tragicomic unverified tomorrow versus embodied care and tentative continuity."
  },
  {
    question: "To what extent can the individual be separated from a public role?",
    focus: "Identity / power",
    pair: "Persepolis + Godot",
    route: "Marjane's private self under state visibility, and Pozzo and Lucky's inability to separate mastery from dependence."
  },
  {
    question: "How do two works use private or solitary moments to explore public concerns?",
    focus: "Home / memory / interiority",
    pair: "Persepolis + Kitchen",
    route: "The hidden home as political resistance versus the kitchen as refuge, memory, and care."
  },
  {
    question: "How have writers made endings memorable?",
    focus: "Endings / form",
    pair: "Godot + Kitchen",
    route: "Contradiction and non-movement versus ordinary arrivals, steam, and provisional hope."
  },
  {
    question: "In what ways do works of literature present memory as both necessary and unreliable?",
    focus: "Memory / time",
    pair: "Persepolis + Godot",
    route: "Counter-history and retrospective framing versus forgetting, uncertain identity, and failed recognition."
  },
  {
    question: "How and to what effect do writers challenge conventional gender roles?",
    focus: "Gender / identity",
    pair: "Persepolis + Kitchen",
    route: "State-imposed femininity versus self-authored motherhood and male vulnerability, and use Pozzo as a supporting contrast."
  },
  {
    question: "How do writers use settings to shape meaning?",
    focus: "Home / place",
    pair: "Persepolis + Godot",
    route: "Named historical Iran and Vienna versus an unspecified road and tree, and exile versus placelessness."
  },
  {
    question: "How do two works turn ordinary routines into sources of meaning?",
    focus: "Ritual / agency",
    pair: "Godot + Kitchen",
    route: "Habit as deadener and impression of existence versus cleaning, cooking, and feeding as restorative action."
  },
  {
    question: "How do two writers combine comedy with serious subject matter?",
    focus: "Tone / form",
    pair: "Persepolis + Godot",
    route: "Satirical graphic irony versus vaudeville tragicomedy, and compare how laughter creates critical distance and discomfort."
  }
];
