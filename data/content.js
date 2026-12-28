/**
 * Site Content for craigglendenning.com
 * -------------------------------------
 * Edit this file to update your bio, mentors, and entries across
 * Mind, Body, and Spirit. No build step required.
 *
 * Authorship tracking:
 * Set `authoredBy: "ai"` (Gemini 4 Neon) or `authoredBy: "human"` (Craig Glendenning)
 * on the homepage or any section to display its provenance badge automatically.
 */

export const AUTHORSHIP = {
  ai: {
    label: "Authored by Craig, in partnership with Gemini 4 Neon",
    type: "ai",
  },
  aiClaude: {
    label: "Authored by Craig, in partnership with Gemini 4 Neon and Claude Opus 5.5",
    type: "ai",
  },
  human: {
    label: "Human-Generated · Craig Glendenning",
    type: "human",
  },
};

export const SITE = {
  name: "Craig Glendenning",
  tagline: "Mind · Body · Spirit",
  photoPath: "assets/craig.jpg", // Drop your portrait image here as assets/craig.jpg
  authoredBy: "ai",
  heroLead:
    "Hi, I'm Craig — a lifelong builder exploring what it means to think clearly, stay physically strong, and live with presence and intention.",
  heroSummary: [
    {
      label: "Mind",
      text: "Here you'll find the Mentors who have deeply shaped my perspective across psychology, awakening, courage, metabolic science, consciousness, and entrepreneurship; the Mental Models I return to for clear reasoning; the Books that have shaped how I think and build; my personality Profiles (Myers-Briggs, DISC, Love Languages, and Kolbe); and my Interests across Technology, specialty Coffee, Guitar, and Audio Engineering.",
    },
    {
      label: "Body",
      text: "Physical capability is the foundation for everything else. This tab covers how I train and build resilience through CrossFit, fuel energy and metabolic health through intentional Nutrition, and maintain joint longevity through daily Mobility work.",
    },
    {
      label: "Spirit",
      text: "Beneath intellect and physical strength is stillness and meaning. Here I gather reflections from my SKY practice, the nuanced power of words in Synonyms, my core Philosophy of pure awareness, and the Music and Movies that move me.",
    },
  ],
};

export const PILLARS = {
  mind: {
    id: "mind",
    index: "01",
    title: "Mind",
    summary:
      "The people who sharpen my thinking, the mental models and books I return to, self-awareness profiles, and my interests across technology, coffee, guitar, and audio engineering.",
    intro:
      "Sharpening judgment through mentors, timeless mental models, foundational books, and deep interests in technology, coffee, guitar, and sound.",
    sections: [
      {
        id: "mentors",
        title: "Mentors",
        layout: "mentors",
        authoredBy: "ai",
        description:
          "Teachers, scientists, builders, and thinkers whose work has deeply moved me and reshaped how I see mind, health, courage, and consciousness.",
        items: [
          {
            slug: "david-burns",
            initials: "DB",
            photo: "assets/mentors/david-burns.jpg",
            credit: {
              license: "CC BY-SA 4.0",
              artist: "Muboshgu",
              url: "https://commons.wikimedia.org/wiki/File:David_Burns_1.jpg",
            },
            tag: "Psychology & CBT",
            name: "Dr. David Burns",
            role: "Psychiatrist & Author of Feeling Good",
            body: "Dr. David Burns showed me that our emotional life is deeply shaped by the stories and cognitive distortions we tell ourselves — and that those patterns can be examined with honesty and rewritten. His practical, compassionate approach to cognitive behavioral therapy turns mental clarity from an abstract ideal into a daily trainable skill.",
          },
          {
            slug: "mooji",
            initials: "M",
            photo: "assets/mentors/mooji.jpg",
            credit: {
              license: "CC BY-SA 4.0",
              artist: "Florentinawn",
              url: "https://commons.wikimedia.org/wiki/File:Mooji_Wikipedia_Photo.jpg",
            },
            tag: "Awakening",
            name: "Mooji",
            role: "Spiritual Teacher",
            body: "Mooji really introduced me to Christ consciousness — pointing past concepts and belief systems directly toward the quiet, unshakable awareness beneath everyday thought. His warmth, simplicity, and gentle self-inquiry opened a doorway to stillness and devotion that continues to anchor how I experience life.",
          },
          {
            slug: "jesus",
            initials: "J",
            photo: "assets/mentors/jesus.jpg",
            credit: {
              license: "Public domain",
              artist: "Unknown artist, 6th century (Saint Catherine's Monastery, Sinai)",
              url: "https://commons.wikimedia.org/wiki/File:Spas_vsederzhitel_sinay.jpg",
            },
            tag: "Discipleship",
            name: "Jesus",
            role: "Teacher of Nazareth · The Way, the Truth, and the Life",
            body: "\"What Would Jesus Do?\" is a fantastic reminder of how being a disciple of Jesus must translate to our behavior. It moves faith out of belief and doctrine and into the very next choice in front of me — how I speak, how I forgive, how I serve, and how I treat the person who can do nothing for me in return.",
          },
          {
            slug: "eckhart-tolle",
            initials: "ET",
            photo: "assets/mentors/eckhart-tolle.jpg",
            credit: {
              license: "CC BY-SA 3.0",
              artist: "Kyle Hoobin",
              url: "https://commons.wikimedia.org/wiki/File:Eckhart_Tolle_front.jpg",
            },
            tag: "Presence",
            name: "Eckhart Tolle",
            role: "Author of The Power of Now",
            body: "Eckhart Tolle illuminated the difference between being lost in compulsive thinking and resting fully in the present moment. His teaching strips away unnecessary suffering and brings attention back to the quiet aliveness available right here, right now — turning ordinary moments into a practice of awareness.",
          },
          {
            slug: "sri-sri-ravi-shankar",
            initials: "SS",
            photo: "assets/mentors/sri-sri-ravi-shankar.jpg",
            credit: {
              license: "CC0",
              artist: "Alex Marculescu",
              url: "https://commons.wikimedia.org/wiki/File:Sri_Sri_Ravi_Shankar_in_2026.jpg",
            },
            tag: "Breath & Being",
            name: "Gurudev Sri Sri Ravi Shankar",
            role: "Founder of the Art of Living & Creator of Sudarshan Kriya",
            body: "Through the Art of Living, Gurudev gave me SKY — Sudarshan Kriya Yoga — and with it the direct experience that physiology shapes consciousness. Instead of trying to think my way out of a racing mind, his breathwork places me in a grounded biological context where the thought factory simply shuts off and awareness can become aware of itself. His joy, lightness, and service show what that inner quiet looks like when it is lived out in the world.",
          },
          {
            slug: "jordan-peterson",
            initials: "JP",
            photo: "assets/mentors/jordan-peterson.jpg",
            credit: {
              license: "CC BY-SA 2.0",
              artist: "Gage Skidmore",
              url: "https://commons.wikimedia.org/wiki/File:Jordan_Peterson_in_2018_(3x4_cropped).jpg",
            },
            tag: "Meaning & Responsibility",
            name: "Dr. Jordan Peterson",
            role: "Clinical Psychologist & Author",
            body: "One thing from Dr. Jordan Peterson that truly transformed me relates to meaning and choosing the right timescale. We often invalidate our lives by zooming out to an absurd timeline — thinking that in a billion years the sun will engulf the earth, so nothing matters. Yet a billion years is the wrong timescale for human purpose. When you shift your timescale instead to what your purpose is for the next hour — being 100% focused on the task right in front of you, and repeating that hour after hour — staying connected to meaning becomes effortless and turns into a deeply purposeful life.",
          },
          {
            slug: "tony-blauer",
            initials: "TB",
            photo: "assets/mentors/tony-blauer.jpg",
            photoPosition: "74% 22%",
            credit: {
              license: "CC BY-NC-ND 2.0",
              artist: "Flickr",
              url: "https://www.flickr.com/photos/31919728@N03/3296282187",
            },
            tag: "Fear Management",
            name: "Tony Blauer",
            role: "Creator of the SPEAR System",
            body: "Tony Blauer transformed how I understand fear — not as a weakness to suppress, but as raw energy and information that can be managed and channeled with awareness. One transformative mental reframing he provided for me is that without fear, there can be no courage — therefore, fear is a prerequisite to courage. His work on behavioral psychology under pressure bridges physical readiness with emotional courage in everyday life.",
          },
          {
            slug: "steve-jobs",
            initials: "SJ",
            photo: "assets/mentors/steve-jobs.jpg",
            credit: {
              license: "CC BY-SA 3.0",
              artist: "Matthew Yohe",
              url: "https://commons.wikimedia.org/wiki/File:Steve_Jobs_Headshot_2010_(cropped_6).jpg",
            },
            tag: "Craft & Vision",
            name: "Steve Jobs",
            role: "Co-Founder of Apple",
            body: "Steve Jobs embodies the relentless pursuit of simplicity, taste, and care at the intersection of technology and the humanities. His insistence on saying no to a thousand distractions in order to build something truly remarkable continues to set the bar for focus and creative craft.",
          },
          {
            slug: "steven-kotler",
            initials: "SK",
            photo: "assets/mentors/steven-kotler.jpg",
            credit: null,
            tag: "Flow & Peak Performance",
            name: "Steven Kotler",
            role: "Author & Flow Research Collective",
            body: "Steven Kotler demystified the neurobiology of flow and showed that peak performance isn't reserved for rare moments of luck — it can be engineered through clear goals, deliberate challenge, and deep immersion. His work bridges cutting-edge science with the lived joy of operating at your best.",
          },
          {
            slug: "thomas-seyfried",
            initials: "TS",
            photo: "assets/mentors/thomas-seyfried.jpg",
            credit: {
              license: "CC BY 3.0",
              artist: "Robert Kiltz",
              url: "https://commons.wikimedia.org/wiki/File:Thomas_N._Seyfried_2025.jpg",
            },
            tag: "Metabolic Science",
            name: "Dr. Thomas Seyfried",
            role: "Professor of Biology, Boston College",
            body: "Dr. Thomas Seyfried inspires me through his scientific courage and refusal to stop questioning entrenched assumptions. His groundbreaking research on mitochondrial health and cancer as a metabolic disease highlights the power of first-principles inquiry and taking ownership of foundational cellular health.",
          },
          {
            slug: "kelly-starrett",
            initials: "KS",
            photo: "assets/mentors/kelly-starrett.jpg",
            credit: {
              license: "CC BY 3.0",
              artist: "Mind Pump Show",
              url: "https://commons.wikimedia.org/wiki/File:Kelly_Starrett_on_Mind_Pump_Show.jpg",
            },
            tag: "Mobility & Human Movement",
            name: "Dr. Kelly Starrett",
            role: "Physical Therapist & Author of Becoming a Supple Leopard",
            body: "Dr. Kelly Starrett changed how I think about caring for the human body as a lifelong machine. By demystifying joint mechanics, bracing, and daily mobility maintenance, he showed that pain-free, durable movement isn't reserved for elite athletes — it's a skill anyone can practice every day.",
          },
          {
            slug: "robert-cywes",
            initials: "RC",
            photo: "assets/mentors/robert-cywes.jpg",
            credit: null,
            tag: "Metabolic Health",
            name: "Dr. Robert Cywes",
            role: "The Carb Addiction Doc",
            body: "One transformative idea Dr. Robert Cywes gave me was that I needed to treat refined and processed carbohydrate consumption as a substance abuse problem. As his analogy puts it, no one ever tells a heroin addict to go on a low-heroin diet — you either cut it out completely, or you remain addicted to the substance. That reframing was truly transformative for me, connecting metabolic physiology with the real behavioral patterns behind how we eat.",
          },
          {
            slug: "dean-radin",
            initials: "DR",
            photo: "assets/mentors/dean-radin.jpg",
            credit: null,
            tag: "Consciousness Science",
            name: "Dr. Dean Radin",
            role: "Chief Scientist, Institute of Noetic Sciences",
            body: "Dr. Dean Radin brings disciplined experimental rigor to questions about human consciousness that mainstream science often shies away from. His willingness to follow the data with curiosity and intellectual honesty expands what feels possible at the frontier of mind and reality.",
          },
          {
            slug: "tom-campbell",
            initials: "TC",
            photo: "assets/mentors/tom-campbell.jpg",
            credit: null,
            tag: "Consciousness & Physics",
            name: "Tom Campbell",
            role: "Physicist & Author of My Big TOE",
            body: "Tom Campbell bridges the mindset of a trained physicist with deep direct exploration of consciousness. His My Big TOE framework offers a coherent, love-centered model of reality where personal growth is about lowering inner entropy, letting go of fear, and expanding awareness.",
          },
          {
            slug: "martin-luther-king",
            initials: "MLK",
            photo: "assets/mentors/martin-luther-king.jpg",
            credit: {
              license: "Public Domain",
              artist: "Yoichi Okamoto",
              url: "https://commons.wikimedia.org/wiki/File:Martin_Luther_King,_Jr._and_Lyndon_Johnson_(cropped).jpg",
            },
            tag: "Moral Courage & Love",
            name: "Dr. Martin Luther King Jr.",
            role: "Minister, Civil Rights Leader & Author",
            body: "Dr. Martin Luther King Jr. stands as an enduring model of moral clarity, unwavering nonviolence, and love in action. His voice and life prove that the deepest strength is grounded in dignity, compassion, and the courage to hold fast to conscience even under immense pressure.",
          },
          {
            slug: "dan-sullivan",
            initials: "DS",
            photo: "assets/mentors/dan-sullivan.jpg",
            credit: null,
            tag: "Entrepreneurial Mindset",
            name: "Dan Sullivan",
            role: "Founder of Strategic Coach",
            body: "Dan Sullivan reshaped how I think about growth, leverage, and measuring progress. Ideas like The Gap and the Gain, Who Not How, and Unique Ability shift focus away from burnout and scarcity toward freedom, collaboration, and compounding what you do best.",
          },
          {
            slug: "elon-musk",
            initials: "EM",
            photo: "assets/mentors/elon-musk.jpg",
            credit: {
              license: "CC BY-SA 4.0",
              artist: "Gage Skidmore",
              url: "https://commons.wikimedia.org/wiki/File:Elon_Musk_-_54820081119_(3x4_cropped,_Rule_of_thirds).jpg",
            },
            tag: "First Principles & Ambition",
            name: "Elon Musk",
            role: "Engineer & Entrepreneur",
            body: "Elon Musk exemplifies relentless first-principles engineering, extreme urgency, and the willingness to tackle civilization-scale problems that others write off as impossible. Watching him compress decades of progress in spaceflight, energy, and AI is a constant reminder to question inherited constraints.",
          },
          {
            slug: "brandon-turner",
            initials: "BT",
            photo: "assets/mentors/brandon-turner.jpg",
            credit: null,
            tag: "Real Estate & Intentional Living",
            name: "Brandon Turner",
            role: "Real Estate Investor, Author & Founder of BetterLife",
            body: "Brandon Turner makes wealth building approachable, disciplined, and deeply human. Beyond demystifying real estate investing, his focus on designing a life of intention, generosity, and alignment reinforces that financial freedom is ultimately a tool for living a richer, more purposeful life.",
          },
          {
            slug: "alex-hormozi",
            initials: "AH",
            photo: "assets/mentors/alex-hormozi.jpg",
            credit: null,
            tag: "Value Creation & Execution",
            name: "Alex Hormozi",
            role: "Founder of Acquisition.com & Author",
            body: "Alex Hormozi cuts straight through business fluff with ruthless clarity on creating undeniable value and doing the unglamorous work required to win. His emphasis on skill acquisition, high-volume action, and giving away immense value first reframes entrepreneurship as a craft anyone can master through discipline.",
          },
          {
            slug: "greg-glassman",
            initials: "GG",
            photo: "assets/mentors/greg-glassman.jpg",
            credit: null,
            tag: "Science of Fitness",
            name: "Greg Glassman",
            role: "Founder of CrossFit",
            body: "One of the things that was so profound to me about Greg Glassman is that he actually defined fitness — and then brought the whole experience of becoming fitter onto a scientific platform. By making work capacity observable, measurable, and repeatable across broad time and modal domains, he turned training into a rigorous, lifelong discipline.",
          },
          {
            slug: "tad-hargrave",
            initials: "TH",
            photo: "assets/mentors/tad-hargrave.jpg",
            credit: null,
            tag: "Ethical Marketing",
            name: "Tad Hargrave",
            role: "Founder of Marketing for Hippies",
            body: "Tad Hargrave showed me that marketing does not need to feel gross or manipulative. When your goal is simply to stay curious and ask an honest question — are we actually a fit? — it creates a completely different frame of thinking than \"I need to close the sale,\" turning marketing into a grounded, respectful conversation built on truth rather than pressure.",
          },
          {
            slug: "gerald-schroeder",
            initials: "GS",
            photo: "assets/mentors/gerald-schroeder.jpg",
            credit: null,
            tag: "Science & Biblical Wisdom",
            name: "Dr. Gerald Schroeder",
            role: "MIT Physicist & Author of The Science of God",
            body: "Dr. Gerald Schroeder's ability to bridge modern science and biblical wisdom is unparalleled. Holding a Ph.D. from MIT in nuclear physics and earth sciences, and known for landmark works like The Science of God, he demonstrates with remarkable rigor and clarity that deep scientific inquiry and ancient biblical insight are not in conflict — they illuminate the same underlying reality from complementary perspectives.",
          },
          {
            slug: "mark-divine",
            initials: "MD",
            photo: "assets/mentors/mark-divine.jpg",
            credit: null,
            tag: "Mental Toughness & Breath",
            name: "Commander Mark Divine",
            role: "Retired U.S. Navy SEAL Commander · Founder of SEALFIT & Unbeatable Mind",
            body: "Retired Navy SEAL Commander Mark Divine gave me two powerful tools that have been deeply transformative in my life: box breathing — a simple, disciplined breath cadence to steady the nervous system and stay clear-headed under pressure — and the practice of micro-goals, breaking daunting challenges down into the immediate next win so forward momentum never stops.",
          },
          {
            slug: "michael-singer",
            initials: "MS",
            photo: "assets/mentors/michael-singer.jpg",
            credit: null,
            tag: "Awareness & Surrender",
            name: "Michael A. Singer",
            role: "Author of The Untethered Soul & The Surrender Experiment",
            body: "Michael Singer reveals that you are not the restless voice inside your head — you are the quiet awareness witnessing it. If you think of your soul as an undisturbed stream, holding onto reactive thoughts is like dropping rocks into the water: they create ripples and eddies that stir everything up. We disturb ourselves by clinging to things we choose to bother ourselves about; letting them pass lets the stream return to stillness.",
          },
          {
            slug: "paul-graham",
            initials: "PG",
            photo: "assets/mentors/paul-graham.jpg",
            credit: {
              license: "Public Domain",
              artist: "Sarah Harlin",
              url: "https://commons.wikimedia.org/wiki/File:Paulgraham_240x320.jpg",
            },
            tag: "Builders & Essays",
            name: "Paul Graham",
            role: "Co-Founder of Y Combinator & Essayist",
            body: "Paul Graham writes with razor-sharp clarity about how builders actually work — from building something people genuinely want to protecting unscheduled creative blocks under a Maker's Schedule rather than surrendering your day to meetings. His first-principles thinking strips away startup theater so real craftsmanship can thrive.",
          },
          {
            slug: "tony-robbins",
            initials: "TR",
            photo: "assets/mentors/tony-robbins.jpg",
            credit: {
              license: "CC BY-SA 4.0",
              artist: "Gustavo Medina",
              url: "https://commons.wikimedia.org/wiki/File:Tony_Robbins_2019.jpg",
            },
            tag: "Human Behavior",
            name: "Tony Robbins",
            role: "Author of Unleash the Power Within & Strategist",
            body: "Tony Robbins is so much deeper than the stereotype of a cheesy motivational speaker. One framework of his that was genuinely profound to me is the Six Basic Human Needs he teaches in Unleash the Power Within — certainty, uncertainty/variety, significance, connection/love, growth, and contribution — illuminating why human beings do almost everything we do.",
          },
        ],
        closingFeature: {
          photo: "assets/mentors-brandon-turner-summit.jpg",
          initials: "BLT",
          title: "With Brandon Turner — Better Life Tribe Summit, Las Vegas",
          caption:
            "With mentor Brandon Turner at the Better Life Tribe Summit in Las Vegas.",
          paragraphs: [
            "Taken with one of my mentors, Brandon Turner, at the Better Life Tribe Summit in Las Vegas.",
            "That summit was truly transformational — being in a room surrounded by so many vibrant entrepreneurs elevated my thinking, energy, and sense of what is possible.",
          ],
        },
      },
      {
        id: "mental-models",
        title: "Mental Models",
        layout: "accordion",
        authoredBy: "ai",
        description:
          "Core frameworks I use to align behavior, build foundational habits, and think clearly.",
        rows: [
          {
            id: "emotions-output",
            title: "Emotions Are an Output, Not an Input",
            teaser: "Let emotions be what they are — let goal-aligned behavior drive action.",
            paragraphs: [
              "It is vital to acknowledge that emotions are an output. Emotions are naturally going to happen throughout any meaningful process — the danger comes when we begin using emotions as an input, letting them steer our behavior out of alignment with what we really want.",
              "Behavior is what matters. Start with clearly defined goals, then identify and engage in the specific behaviors required to move toward those goals — allowing your emotions to simply be what they are without turning them into the driver of your actions.",
            ],
            highlights: [
              {
                label: "Core Shift",
                value: "Output, Not Input",
                detail: "Feel emotions without letting them steer",
              },
              {
                label: "Anchor",
                value: "Clearly Defined Goals",
                detail: "Know where you're headed first",
              },
              {
                label: "Execution",
                value: "Aligned Behavior",
                detail: "Behavior is the input that matters",
              },
            ],
            image: {
              path: "assets/emotions-output.jpg",
              initials: "EM",
              caption: "Hand-drawn sketch: Behavior is the ONLY input to success that matters.",
            },
          },
          {
            id: "green-pyramid",
            title: "Green Pyramid",
            teaser: "A hierarchical habit tracker built on foundational priorities rather than flat checklists.",
            paragraphs: [
              "Most habit trackers treat every daily habit as equal in a flat list. Green Pyramid is built on a different philosophy: habits are hierarchical. The foundational behaviors at the base of your pyramid — sleep, movement, focus, and core daily discipline — create the stability that makes everything above them possible.",
              "By organizing your life into a visual Green, Yellow, and Red pyramid with intentional daily check-ins, you can see at a glance whether your foundation is solid and where to refocus your energy before small cracks turn into bigger setbacks.",
            ],
            highlights: [
              {
                label: "Architecture",
                value: "Hierarchical",
                detail: "Foundational habits form the base",
              },
              {
                label: "Visual Signal",
                value: "Green · Yellow · Red",
                detail: "Instant clarity on momentum",
              },
              {
                label: "App",
                value: "Green Pyramid",
                detail: "Your Best Life on iOS & Android",
              },
            ],
            links: [
              {
                label: "Download on the App Store",
                url: "https://apps.apple.com/us/app/green-pyramid-your-best-life/id6450578276",
              },
              {
                label: "Get it on Google Play",
                url: "https://play.google.com/store/apps/details?id=com.cglendenning.life_ops",
              },
            ],
          },
          {
            id: "six-spaces",
            title: "The Six Spaces",
            teaser: "Physical, psychological, relational, biological, financial, and temporal — what generates space vs. what consumes it.",
            paragraphs: [
              "A thriving life depends on intentionally cultivating margin across six distinct spaces: Physical, Psychological, Relational, Biological, Financial, and Temporal.",
              "Every habit, commitment, and environment either generates space or consumes space across these six domains. Think of them like true assets versus hidden liabilities: an asset automatically puts more of that valued resource back into your pocket — money, energy, happiness, or enjoyment — whereas a hidden liability quietly drains that resource out of your pocket, even when you assume it isn't. Mapping those drains clearly makes it far easier to design a life of clarity, resilience, and freedom.",
            ],
            highlights: [
              {
                label: "Body & World",
                value: "Physical · Biological",
                detail: "Environment, energy & health margin",
              },
              {
                label: "Mind & People",
                value: "Psychological · Relational",
                detail: "Mental clarity & healthy connection",
              },
              {
                label: "Resources",
                value: "Financial · Temporal",
                detail: "Money & time margin",
              },
            ],
            image: {
              path: "assets/six-spaces.jpg",
              initials: "6S",
              caption: "The Six Spaces — what generates space and what consumes space.",
            },
          },
          {
            id: "campfires-and-vampires",
            title: "Campfires and Vampires",
            teaser: "A builder's Energy Architecture toolkit for stoking what ignites you and slaying what drains you.",
            paragraphs: [
              "Campfires and Vampires is a practical Energy Architecture field guide I wrote for builders — centered on one definition of energy: your current capacity to start, sustain, and ship meaningful work with minimal friction. Campfires are the inputs that ignite your building process and generate energy; Vampires are the inputs that quietly sap and drain it.",
              "The toolkit walks through four repeatable moves: (1) The Energy Map, mapping where Campfires burn and Vampires lurk across your Physical, Social, Biological, and Psychological environments; (2) The Magic Mirror, running a deliberate '5 Why' root-cause dive on your most draining Vampire to uncover the hidden emotional fear or bottleneck underneath surface friction; (3) The Fire Starter, resetting your physiology with 5 rounds of box breathing and picking a single 'HELL YES!' eternal-flame Campfire to stoke; and (4) Silver and Garlic, slaying the real Vampire by using the 'W' (Widen Your Options) from Chip and Dan Heath's Decisive WRAP protocol whenever an artificial binary choice has you trapped in freeze mode.",
            ],
            highlights: [
              {
                label: "Framework",
                value: "Energy Architecture",
                detail: "Campfires ignite · Vampires drain",
              },
              {
                label: "4 Environments",
                value: "Physical · Social · Bio · Psych",
                detail: "Observe & map where friction lives",
              },
              {
                label: "Diagnostic & Action",
                value: "5 Why · Box Breath · WRAP",
                detail: "Find emotional paydirt & widen options",
              },
            ],
            links: [
              {
                label: "Download Campfires And Vampires Toolkit (PDF)",
                url: "assets/Campfires-And-Vampires.pdf",
                download: "Campfires-And-Vampires.pdf",
              },
            ],
            inlineSketches: {
              topRight: {
                path: "assets/campfire-sketch.png",
                initials: "CF",
                caption: "Campfire pencil sketch from Campfires And Vampires.",
              },
              bottomLeft: {
                path: "assets/vampire-sketch.png",
                initials: "VM",
                caption: "Vampire pencil sketch from Campfires And Vampires.",
              },
            },
          },
          {
            id: "scsc-antidote-to-vuca",
            title: "SCSC — The Antidote to VUCA",
            teaser: "Turning Volatility, Uncertainty, Complexity, and Ambiguity into Stability, Certainty, Simplicity, and Clarity.",
            paragraphs: [
              "VUCA describes the four forces that derail builders, teams, and clarity: Volatility, Uncertainty, Complexity, and Ambiguity. Rather than simply coping with VUCA, I created a direct four-for-four antidote: SCSC.",
              "Instead of Volatility, we deliberately engineer Stability. Instead of Uncertainty, we establish Certainty. Instead of Complexity, we collapse friction into Simplicity. And instead of Ambiguity, we create unmistakable Clarity.",
            ],
            highlights: [
              {
                label: "Volatility →",
                value: "Stability",
                detail: "Replace reactive swings with steady foundations",
              },
              {
                label: "Uncertainty →",
                value: "Certainty",
                detail: "Ground decisions in verifiable facts & testing",
              },
              {
                label: "Complexity →",
                value: "Simplicity",
                detail: "Collapse sprawling systems into essentials",
              },
              {
                label: "Ambiguity →",
                value: "Clarity",
                detail: "Make intent, ownership & end-states unmistakable",
              },
            ],
          },
          {
            id: "focusing-questions",
            title: "Focusing Questions",
            teaser: "Why adaptive questions outperform static advice — plus my go-to focusing questions.",
            paragraphs: [
              "A focusing question is a deliberate question designed to direct your awareness and redirect mental momentum in real time. Unlike static advice — which breaks down the moment circumstances change — a great question shifts and adapts effortlessly into any context.",
            ],
            questions: [
              {
                question: "1. \"How can I feel good in this situation?\"",
                commentary:
                  "You can apply this to any distressing or high-friction moment. Instead of fighting reality or spinning in frustration, asking how you can feel good right here redirects your mind toward agency, perspective, and peace inside the situation as it actually is.",
              },
              {
                question: "2. \"What would have to be true…?\"",
                commentary:
                  "Here you are assuming the thing were better — assuming the outcome turns out the way you want it to be — and asking, 'What would it take?' For example, if you are voting for Candidate A, asking yourself 'What would have to be true in order for me to vote for Candidate B?' forces deep thought by putting yourself directly in the context of someone voting for the opposite candidate.",
              },
              {
                question: "3. \"What do I really want in this situation?\"",
                commentary:
                  "This cuts straight through surface noise, reactive emotion, and habit. By naming what actually matters most to you right now, you stop optimizing for winning an argument or protecting ego and align your actions with your true priority.",
              },
              {
                question: "4. \"What is the outcome I am looking for?\"",
                commentary:
                  "Before going into a conversation or a meeting, asking yourself what outcome you're looking for gives you immediate clarity on your goal. If you just meander through without defining it, you won't even know whether or not you have reached what you were trying to reach.",
              },
            ],
            highlights: [
              {
                label: "Core Principle",
                value: "Adaptive Inquiry",
                detail: "Questions flex across changing contexts",
              },
              {
                label: "Vs. Advice",
                value: "More Powerful",
                detail: "Guides your own judgment rather than a fixed script",
              },
            ],
          },
        ],
      },
      {
        id: "books",
        title: "Books",
        layout: "books",
        authoredBy: "ai",
        description:
          "Books that shaped how I build, think, fuel my body, lead teams, and stay grounded in pure awareness.",
        items: [
          {
            slug: "the-obstacle-is-the-way",
            initials: "OW",
            photo: "assets/books/the-obstacle-is-the-way.jpg",
            credit: null,
            name: "The Obstacle Is the Way",
            role: "Ryan Holiday",
            body: "Stoic agency stripped down to practice: friction isn't an interruption to the work — it is the raw material that builds capability. That fits right alongside treating fear as the prerequisite to courage and intentionally stepping into heavy, measurable challenges.",
          },
          {
            slug: "deep-work",
            initials: "DW",
            photo: "assets/books/deep-work.jpg",
            credit: null,
            name: "Deep Work",
            role: "Cal Newport",
            body: "True craftsmanship and hard systems architecture only happen inside long, unscheduled stretches of focused flow. Clearing shallow context-switching and 'got a sec?' interruptions directly protects both Psychological and Temporal space so meaningful work actually ships.",
          },
          {
            slug: "the-power-of-now",
            initials: "PN",
            photo: "assets/books/the-power-of-now.jpg",
            credit: null,
            name: "The Power of Now",
            role: "Eckhart Tolle",
            body: "One of the clearest pointers to the fact that you are the witnessing awareness rather than the nonstop thought factory in your head. Stepping out of past-and-future mental noise into 'The Now' touches the exact non-object substrate underneath everything.",
          },
          {
            slug: "feeling-good",
            initials: "FG",
            photo: "assets/books/feeling-good.jpg",
            credit: null,
            name: "Feeling Good: The New Mood Therapy",
            role: "Dr. David D. Burns",
            body: "For an analytical mind that likes first-principles clarity, seeing cognitive distortions laid out objectively changes everything. It proved that feelings follow thought patterns — reinforcing the core truth that emotions are an output to observe, not the steering wheel of your behavior.",
          },
          {
            slug: "decisive",
            initials: "DC",
            photo: "assets/books/decisive.jpg",
            credit: null,
            name: "Decisive: How to Make Better Choices in Life and Work",
            role: "Chip & Dan Heath",
            body: "The WRAP framework (Widen Your Options, Reality-Test Your Assumptions, Attain Distance Before Deciding, Prepare to Be Wrong) is what truly stuck with me. Whenever I face an important decision now, I always start by widening my options first — breaking out of false either/or binaries, which I also built straight into Campfires and Vampires.",
          },
          {
            slug: "the-four-tendencies",
            initials: "FT",
            photo: "assets/books/the-four-tendencies.jpg",
            credit: null,
            name: "The Four Tendencies",
            role: "Gretchen Rubin",
            body: "Like Myers-Briggs, DISC, and Kolbe, understanding how you respond to inner and outer expectations removes self-judgment and lets you engineer accountability systems that fit your actual wiring instead of fighting it.",
          },
          {
            slug: "the-power-of-a-positive-no",
            initials: "P+",
            photo: "assets/books/the-power-of-a-positive-no.jpg",
            credit: null,
            name: "The Power of a Positive No",
            role: "William Ury",
            body: "Protecting your Biological, Psychological, and Relational spaces requires saying no to Energy Vampires cleanly. Anchoring every 'No' inside a deeper 'Yes!' to what genuinely excites you lets you hold boundaries with truth and respect rather than guilt.",
          },
          {
            slug: "the-one-thing",
            initials: "1T",
            photo: "assets/books/the-one-thing.jpg",
            credit: null,
            name: "The ONE Thing",
            role: "Gary Keller & Jay Papasan",
            body: "My Kolbe 6-7-2-6 profile thrives when I commit to very few priorities and knock down the lead domino instead of juggling four competing 'top' tasks. Finding the single high-leverage action turns overwhelming chaos into calm execution.",
          },
          {
            slug: "the-war-of-art",
            initials: "WA",
            photo: "assets/books/the-war-of-art.jpg",
            credit: null,
            name: "The War of Art",
            role: "Steven Pressfield",
            body: "Anyone who builds original work from scratch immediately recognizes 'Resistance' — that clever inner voice insisting an ambitious project is impractical or unsafe. Naming Resistance as an impersonal force makes it far easier to sit down, open the canvas, and ship.",
          },
          {
            slug: "vivid-vision",
            initials: "VV",
            photo: "assets/books/vivid-vision.jpg",
            credit: null,
            name: "Vivid Vision",
            role: "Cameron Herold",
            body: "At every layer of building — from leading platform engineering teams to independent projects — clarity upfront eliminates ambiguity later. Painting an unmistakable picture of where you're headed lets people rally around high-intent ownership without micromanagement.",
          },
          {
            slug: "coping-with-difficult-people",
            initials: "CD",
            photo: "assets/books/coping-with-difficult-people.jpg",
            credit: null,
            name: "Coping with Difficult People",
            role: "Dr. Robert M. Bramson",
            body: "Instead of absorbing other people's turbulence or retreating into quiet detachment, Bramson gives a calm, objective field manual for recognizing specific behavioral patterns and keeping Relational space intact without unnecessary conflict.",
          },
          {
            slug: "essentialism",
            initials: "ES",
            photo: "assets/books/essentialism.jpg",
            credit: null,
            name: "Essentialism: The Disciplined Pursuit of Less",
            role: "Greg McKeown",
            body: "Saying no to a thousand good things so one remarkable thing can live — whether in Steve Jobs's craft, clean software architecture, or daily life. Doing fewer things better is how complexity collapses into simplicity.",
          },
          {
            slug: "why-we-get-fat",
            initials: "WF",
            photo: "assets/books/why-we-get-fat.jpg",
            credit: null,
            name: "Why We Get Fat: And What to Do About It",
            role: "Gary Taubes",
            body: "First-principles scrutiny applied to nutrition: cutting straight through flawed conventional assumptions to expose how refined carbohydrates and chronic insulin lock the body into metabolic dysfunction — pairing naturally with Dr. Thomas Seyfried and Dr. Robert Cywes.",
          },
          {
            slug: "the-courage-to-be-disliked",
            initials: "CB",
            photo: "assets/books/the-courage-to-be-disliked.jpg",
            credit: null,
            name: "The Courage to Be Disliked",
            role: "Ichiro Kishimi & Fumitake Koga",
            body: "Adler's 'separation of tasks' frees you from people-pleasing and chasing external validation. When your goal is simply aligned behavior and honest connection — like Tad Hargrave's curiosity-first frame — emotional freedom follows naturally.",
          },
          {
            slug: "effortless",
            initials: "EF",
            photo: "assets/books/effortless.jpg",
            credit: null,
            name: "Effortless: Make It Easier to Do What Matters Most",
            role: "Greg McKeown",
            body: "One concept in Effortless that profoundly shaped how I work is setting operating ranges — a clear minimum floor and maximum ceiling, like making between 10 and 15 calls per day. A lower bound keeps daily momentum alive, while an upper bound stops you from burning out on high-energy days. Greg McKeown illustrates this with Roald Amundsen's disciplined race to the South Pole (often conflated with Shackleton, against Robert Falcon Scott): Amundsen locked his team to a strict steady march (~15 miles / ~24 km a day), forcing himself to stop and rest even in perfect weather instead of overextending — winning consistently while others burned out.",
          },
          {
            slug: "the-attributes",
            initials: "AT",
            photo: "assets/books/the-attributes.jpg",
            credit: null,
            name: "The Attributes: 25 Hidden Drivers of Optimal Performance",
            role: "Rich Diviney",
            body: "Written by a fellow Navy SEAL Commander, it separates surface skills from the deeper innate traits — grit, adaptability, situational awareness — that actually show up when chaos hits and scripts break down.",
          },
          {
            slug: "the-awakened-one",
            initials: "AO",
            photo: "assets/books/the-awakened-one.jpg",
            credit: null,
            name: "The Awakened One: A Life of the Buddha",
            role: "Sherab Chödzin Kohn",
            body: "Beyond dogma or ritual, Siddhartha's journey strips human experience down to sitting still long enough to see past conditioned illusion — echoing the direct realization that awareness itself is what we really are.",
          },
          {
            slug: "slow-productivity",
            initials: "SP",
            photo: "assets/books/slow-productivity.jpg",
            credit: null,
            name: "Slow Productivity",
            role: "Cal Newport",
            body: "Rejecting busyness theater for fewer commitments, natural pace, and obsessing over quality — the exact 'tranquility of craftsmanship' that keeps a builder's Campfire burning twenty years from now.",
          },
          {
            slug: "antifragile",
            initials: "AF",
            photo: "assets/books/antifragile.jpg",
            credit: null,
            name: "Antifragile: Things That Gain from Disorder",
            role: "Nassim Nicholas Taleb",
            body: "The bridge between deliberately chasing metabolic distress in CrossFit, stress-testing distributed infrastructure with repeatable failover drills, and recognizing systems that actually get stronger under controlled volatility.",
          },
          {
            slug: "the-7-habits",
            initials: "7H",
            photo: "assets/books/the-7-habits.jpg",
            credit: null,
            name: "The 7 Habits of Highly Effective People",
            role: "Stephen R. Covey",
            body: "Timeless structural habits like 'Begin with the End in Mind' and working inside your 'Circle of Influence' belong in every builder's toolkit — even while pairing them with the cleaner truth that emotions are an output rather than the driver between stimulus and response.",
          },
          {
            slug: "living-untethered",
            initials: "LU",
            photo: "assets/books/living-untethered.jpg",
            credit: null,
            name: "Living Untethered: Beyond the Human Predicament",
            role: "Michael A. Singer",
            body: "Translating deep inner realization into ordinary daily moments: stopping the habit of dropping rocks into the stream of your own soul, letting passing thoughts move through, and meeting reality without inner resistance.",
          },
          {
            slug: "the-bible-niv",
            initials: "NIV",
            photo: "assets/books/the-bible-niv.jpg",
            credit: null,
            name: "The Bible (NIV Translation)",
            role: "New International Version",
            body: "The NIV makes timeless scripture lucid and direct — illuminating both Dr. Gerald Schroeder's scientific convergence with Genesis and the profound reverence behind names like 'I AM THAT I AM' (Yahweh) and Christ consciousness pointing straight to eternal Being.",
          },
          {
            slug: "mans-search-for-meaning",
            initials: "MS",
            photo: "assets/books/mans-search-for-meaning.jpg",
            credit: null,
            name: "Man's Search for Meaning",
            role: "Viktor E. Frankl",
            body: "What struck me most profoundly in Viktor Frankl's book is the truth that you hold complete sovereignty over your own thoughts. Everything outside can be stripped away, yet knowing and consciously exercising that inner sovereignty was what allowed him to endure and survive a Nazi concentration camp.",
          },
          {
            slug: "brief-history-of-time",
            initials: "BH",
            photo: "assets/books/brief-history-of-time.jpg",
            credit: null,
            name: "A Brief History of Time",
            role: "Stephen Hawking",
            body: "First-principles wonder turned toward space, time, black holes, and cosmic origins — sharpening the scientific foundation that makes Dr. Gerald Schroeder's bridge between cosmology, time dilation, and scripture all the more fascinating.",
          },
          {
            slug: "the-goal",
            initials: "TG",
            photo: "assets/books/the-goal.jpg",
            credit: null,
            name: "The Goal: A Process of Ongoing Improvement",
            role: "Eliyahu M. Goldratt",
            body: "The real power of The Goal lies in the creativity of laying out deep systems thinking inside a gripping story. The insight that every system always has a constraint — and that identifying the real constraint is rarely obvious until you dig beneath the surface, then stay relentlessly focused on fixing that bottleneck — was hugely powerful for how I build and unblock stalled systems.",
          },
          {
            slug: "the-science-of-god",
            initials: "SG",
            photo: "assets/books/the-science-of-god.jpg",
            credit: null,
            name: "The Science of God: The Convergence of Scientific and Biblical Wisdom",
            role: "Dr. Gerald L. Schroeder",
            body: "MIT nuclear physicist Dr. Gerald Schroeder bridges modern cosmology, relativity, and ancient biblical commentary with unmatched rigor — showing how deep scientific inquiry and timeless scripture illuminate the exact same underlying reality.",
          },
          {
            slug: "signature-in-the-cell",
            initials: "SC",
            photo: "assets/books/signature-in-the-cell.jpg",
            credit: null,
            name: "Signature in the Cell: DNA and the Evidence for Intelligent Design",
            role: "Stephen C. Meyer",
            body: "Cambridge-trained philosopher of science Stephen Meyer digs into the origin of the digital code at the heart of every living cell. DNA having functionally specified information is an important thing to be curious about, and deeply question the mechanism of how that might have evolved or emerged.",
          },
          {
            slug: "optimizing-oracle-performance",
            initials: "OP",
            photo: "assets/books/optimizing-oracle-performance.jpg",
            credit: null,
            name: "Optimizing Oracle Performance",
            role: "Cary Millsap & Jeff Holt",
            body: "Applicable far beyond databases to so many different areas of life — a true masterpiece on how to organize thinking around performance. It teaches you to optimize response time first, collect properly scoped diagnostic data, remember that you can never extract detail from an aggregate, and cure Compulsive Tuning Disorder: on an unlimited budget you could tune forever, yet ultimately the business gets to decide when you are done tuning.",
          },
          {
            slug: "gospel-of-thomas",
            initials: "GT",
            photo: "assets/books/gospel-of-thomas.jpg",
            credit: null,
            name: "The Gospel of Thomas (Nag Hammadi Discovery)",
            role: "Nag Hammadi Codex II · ~340–350 CE (Discovered 1945)",
            body: "Sealed inside a clay jar in the Egyptian desert near Nag Hammadi and preserved untouched for roughly 1,600 years (from the mid-4th century until its discovery in 1945, with original sayings tracing back to the 1st–2nd century), this text shows that there was not a \"lost in translation\" problem — so many of its phrases appear almost word-for-word in the Gospel of John. Experiencing that preserved continuity deepens the essence of Jesus for me as someone who was trying to point us toward a truth beyond words.",
          },
        ],
      },
      {
        id: "profiles",
        title: "Profiles",
        layout: "accordion",
        authoredBy: "ai",
        description:
          "Self-awareness frameworks — looking honestly at both the light side and the dark side of how I'm wired.",
        rows: [
          {
            id: "myers-briggs",
            title: "Myers-Briggs",
            teaser: "INFJ — strengths and the dark side.",
            paragraphs: [
              "My Myers-Briggs personality profile is INFJ — driven by deep pattern recognition, empathy, quiet conviction, and a pull toward meaning and authenticity over surface-level noise.",
              "Self-awareness isn't complete if you only celebrate the flattering half of a profile. Paying attention to the dark side of the INFJ keeps blind spots visible before they run the show: relentless perfectionism, absorbing other people's emotional weight, getting caught in overthinking loops (Ni-Ti), over-idealizing people or outcomes, and retreating into quiet detachment — the classic INFJ 'door slam' — when pushed past exhaustion.",
            ],
            highlights: [
              {
                label: "Profile",
                value: "INFJ",
                detail: "Intuition, empathy & meaning",
              },
              {
                label: "Shadow Pattern",
                value: "Overthinking & Burnout",
                detail: "People-pleasing & Ni-Ti loops",
              },
              {
                label: "Defense",
                value: "Quiet Detachment",
                detail: "Withdrawal under exhaustion",
              },
            ],
            image: {
              path: "assets/infj-dark-side.jpg",
              initials: "INFJ",
              caption: "The Dark Side of the INFJ — knowing your shadow is part of mastering your mind.",
            },
          },
          {
            id: "disc",
            title: "DISC",
            teaser: "Objective Thinker — the light side and the dark side.",
            paragraphs: [
              "Light Side: As a DISC Objective Thinker (high Conscientiousness), I naturally bring analytical rigor, calm objectivity under pressure, and a deep commitment to accuracy and truth. Objective Thinkers excel at cutting through hype, spotting structural flaws early, asking incisive questions, and designing methodical, high-standard solutions built on facts rather than wishful thinking.",
              "Dark Side: Left unchecked, those exact same strengths can tip into over-analysis and analysis paralysis, perfectionistic hesitation, or appearing emotionally detached and overly critical when prioritizing logic over people's feelings. Recognizing the shadow side means knowing when 'good enough to ship' beats endless refinement — and remembering to lead with warmth alongside precision.",
            ],
            highlights: [
              {
                label: "Profile",
                value: "Objective Thinker",
                detail: "Analytical · Principled · Calm",
              },
              {
                label: "Light Side",
                value: "Clarity & Rigor",
                detail: "Fact-based, high-standard execution",
              },
              {
                label: "Dark Side",
                value: "Analysis Paralysis",
                detail: "Detachment & perfectionism",
              },
            ],
          },
          {
            id: "love-languages",
            title: "Love Languages",
            teaser: "Primary: Words of Affirmation (37%) — plus Acts of Service (27%), Quality Time (23%), Physical Touch (13%), Receiving Gifts (0%).",
            paragraphs: [
              "My primary Love Language is Words of Affirmation (37%). Actions don't always speak louder than words — unsolicited compliments, encouragement, and hearing not only 'I love you' but the reasons behind it are deeply life-giving, while careless insults cut deep and aren't easily forgotten.",
              "The full breakdown reflects how I experience care and connection across all five languages: Words of Affirmation (37%), Acts of Service (27%), Quality Time (23%), Physical Touch (13%), and Receiving Gifts (0%).",
            ],
            highlights: [
              {
                label: "Primary · 37%",
                value: "Words of Affirmation",
                detail: "Encouragement & sincere appreciation",
              },
              {
                label: "Secondary · 27% / 23%",
                value: "Service & Quality Time",
                detail: "Acts of Service · Quality Time",
              },
              {
                label: "Lower · 13% / 0%",
                value: "Touch & Gifts",
                detail: "Physical Touch · Receiving Gifts",
              },
            ],
            image: {
              path: "assets/love-languages.jpg",
              initials: "LL",
              caption: "Love Languages profile breakdown — Primary: Words of Affirmation (37%).",
            },
          },
          {
            id: "kolbe",
            title: "Kolbe",
            teaser: "MO 6-7-2-6 — Explain (6), Systematize (7), Stabilize (2), Restore (6).",
            paragraphs: [
              "My Kolbe A Index Modus Operandi is 6-7-2-6 — describing how I naturally take action and solve problems when free to operate instinctively. Led by Follow Thru (7 · Systematize), my mind works like a reference book with an index: designing sequential systems, coordinating variables, categorizing information, and seeking closure before moving on.",
              "Paired with Fact Finder (6 · Explain), Implementor (6 · Restore), and Quick Start (2 · Stabilize), my instinctive strength is verifying facts without getting lost in trivia, protecting and upgrading tangible systems with good tools, and removing unknowns so chaos doesn't derail what matters. The key multiplier for a 6-7-2-6 is committing to very little so conative energy stays protected for top priorities, trusting instincts about what might go wrong to build work-arounds early, and self-provoking into necessary action.",
            ],
            highlights: [
              {
                label: "Lead Instinct · 7",
                value: "Follow Thru (Systematize)",
                detail: "Sequence, classify, coordinate & codify",
              },
              {
                label: "Balanced · 6 / 6",
                value: "Fact Finder & Implementor",
                detail: "Explain (6) · Restore & upgrade (6)",
              },
              {
                label: "Anchor · 2",
                value: "Quick Start (Stabilize)",
                detail: "Avoid chaos, remove unknowns, anchor",
              },
            ],
            links: [
              {
                label: "Download Full Kolbe Report (PDF)",
                url: "assets/Kolbe.pdf",
                download: "Kolbe.pdf",
              },
            ],
            image: {
              path: "assets/kolbe-profile.jpg",
              initials: "6726",
              caption: "Kolbe A Index 6-7-2-6 — Conative strengths, bar chart, time, and energy breakdown.",
            },
          },
          {
            id: "four-tendencies",
            title: "The Four Tendencies",
            teaser: "Upholder — meets both outer and inner expectations ('Discipline is my freedom').",
            paragraphs: [
              "In Gretchen Rubin's Four Tendencies framework — which maps how people respond to outer expectations (work deadlines, commitments to others) and inner expectations (personal goals, daily habits) — my profile is Upholder.",
              "As an Upholder, I readily meet both outer expectations and my own internal standards. Knowing that 'discipline is my freedom' clarifies why clear structure, Green Pyramid rhythms, and protecting boundaries matter so much — alongside watching the shadow side of rigidity or over-expectation. Take the official quiz below to discover your own Tendency.",
            ],
            highlights: [
              {
                label: "Tendency",
                value: "Upholder",
                detail: "Outer & inner expectations met",
              },
              {
                label: "Core Motto",
                value: "Discipline Is Freedom",
                detail: "Self-directed follow-through",
              },
              {
                label: "Watch-Out",
                value: "Rigid Expectations",
                detail: "Balance structure with flexibility",
              },
            ],
            links: [
              {
                label: "Take the Four Tendencies Quiz (gretchenrubin.com)",
                url: "https://gretchenrubin.com/quiz/the-four-tendencies-quiz/",
              },
            ],
            image: {
              path: "assets/four-tendencies-upholder.jpg",
              initials: "UPH",
              caption: "The Four Tendencies — Upholder profile: meets both outer and inner expectations.",
            },
          },
          {
            id: "flow-profile",
            title: "Flow Profile",
            teaser:
              "Deep Thinker (Flow Genome Project) — solitary maker who enters flow through creative, reflective, 'soothingly repetitive' work.",
            paragraphs: [
              "In the Flow Genome Project's Flow Profile framework — developed by Steven Kotler and Jamie Wheal to map how different people most reliably access peak flow states across four archetypes (Deep Thinker, Hard Charger, Flow Goer, and Crowd Pleaser) — my profile is Deep Thinker.",
              "Deep Thinkers experience flow primarily as an internal, solitary, deeply focused practice rather than in crowds or constant external stimulation. They thrive on autonomy, stillness, and protected sanctuaries of uninterrupted concentration — often early mornings or quiet windows away from administrative noise — where creative problem-solving and inspiration can unfold uninhibited. Their kryptonite is an always-on, hyper-connected environment filled with constant interruptions and shallow multitasking.",
              "Many parts of the Deep Thinker profile describe the way I get into flow perfectly, yet two insights in particular landed with profound impact. First, I resonate deeply with the profile's phrase \"soothingly repetitive\" — that steady, rhythmic engagement that lets the nervous system settle and opens a clean doorway straight into flow. Second, recognizing that I am fundamentally a \"maker\" illuminates so much of how I'm wired: whether building systems, creating software, playing guitar, or crafting a daily ritual, making things in quiet, uninterrupted focus is where my mind comes most alive.",
            ],
            highlights: [
              {
                label: "Flow Profile",
                value: "Deep Thinker",
                detail: "Solitary, reflective & deeply focused",
              },
              {
                label: "Core Identity",
                value: "A Maker",
                detail: "Building, crafting, coding & music",
              },
              {
                label: "Key Trigger",
                value: "Soothingly Repetitive",
                detail: "Rhythmic craft + quiet sanctuary",
              },
            ],
            links: [
              {
                label: "Read the Deep Thinker Flow Profile (Flow Genome Project)",
                url: "https://www.flowgenomeproject.com/flow-profile-deep-thinker-sk",
              },
            ],
          },
        ],
      },
      {
        id: "interests",
        title: "Interests",
        layout: "accordion",
        authoredBy: "ai",
        description:
          "Deep craft across Technology, specialty Coffee, Guitar, and Audio Engineering.",
        rows: [
          {
            id: "technology",
            title: "Technology",
            teaser:
              "Builder first, abstraction all the way up — native language as the programming language, resume, and early local AI experiments.",
            section: {
              layout: "essay",
              essay: {
                headline: "Builder First, Abstraction All the Way Up",
                paragraphs: [
                  "I have always fashioned myself as a builder. Code and programming languages were never the destination — they were simply one means to an end in order to bring into existence what I wanted to build.",
                  "The way I view technology now comes down to a fundamental shift: intelligence has become cheap. By speaking directly to AI-powered tools and software that leverage artificial intelligence, I can construct real systems and experiences without having to manually track how every atom interacts with every other atom. There is something genuinely beautiful about being able to operate at such a high level of intent.",
                  "Every major era of computing delivered this exact same thrill. At each layer — from machine code to assembly, from compilers to high-level languages and frameworks — greater abstraction freed builders from low-level mechanics so they could focus on the vision itself. Today, we have reached the next leap forward: the capability to use our native tongue as our programming language.",
                ],
                callout:
                  "This leap forward is not a degradation of capability — it is a radical expansion of capability.",
                resume: {
                  label: "Download Resume (PDF)",
                  url: "assets/Resume-Craig-Glendenning.pdf",
                  filename: "Resume-Craig-Glendenning.pdf",
                },
              },
              portfolio: {
                title: "GitHub Portfolio — Selected Public Builds",
                subtitle:
                  "Open-source systems, Flutter apps, ARM64 assembly experiments, and Unity games.",
                githubUrl: "https://github.com/cglendenning",
                githubLabel: "Explore GitHub (github.com/cglendenning)",
                repos: [
                  {
                    title: "Green Pyramid",
                    icon: "pyramid",
                    language: "Dart · Flutter",
                    url: "https://github.com/cglendenning/greenpyramid",
                    description:
                      "AI-empowered 6-level hierarchical habit tracker built on foundational daily values with Green/Yellow/Red progress feedback.",
                  },
                  {
                    title: "Constellation (Graph Visualization)",
                    icon: "constellation",
                    language: "Dart · Flutter",
                    url: "https://github.com/cglendenning/graph-visualization",
                    description:
                      "An interactive graph-database traversal UI for iOS crafted in Flutter.",
                  },
                  {
                    title: "Hello ASM (ARM64 iOS)",
                    icon: "chip",
                    language: "ARM64 Assembly",
                    url: "https://github.com/cglendenning/asm-ios-hello",
                    description:
                      "An entire iOS application written in hand-written ARM64 assembly — zero Swift, Objective-C, or C, straight to assembler and linker.",
                  },
                  {
                    title: "Annoyed — Personal Friction Coach",
                    icon: "spark",
                    language: "Dart · Flutter",
                    url: "https://github.com/cglendenning/annoyed",
                    description:
                      "A coaching tool built around 'Annoyed → Aligned' — turning everyday irritations into actionable mindset and behavior insights.",
                  },
                  {
                    title: "Tanks VS Tank",
                    icon: "tank",
                    language: "C# · Unity 6",
                    url: "https://github.com/cglendenning/tanks-vs-tank",
                    description:
                      "Modern cross-platform Unity 6 rebuild of Tanks VS Tank targeting iOS and Android from one unified codebase.",
                  },
                  {
                    title: "Percona Operator on EKS",
                    icon: "database",
                    language: "Shell · Kubernetes",
                    url: "https://github.com/cglendenning/percona-operator-eks",
                    description:
                      "Automated deployment, multi-AZ testing, and lifecycle tooling for Percona XtraDB Cluster on AWS EKS and on-prem Kubernetes.",
                  },
                  {
                    title: "Still Waters Retreats",
                    icon: "water",
                    language: "Go · HTML",
                    url: "https://github.com/cglendenning/stillwatersretreats",
                    description:
                      "Web application for deep-thinking creator retreats at Big Bear Lake, California.",
                  },
                  {
                    title: "One Line Connect",
                    icon: "route",
                    language: "C# · Unity",
                    url: "https://github.com/cglendenning/onelineconnect",
                    description:
                      "Single-line geometric puzzle game built in C# and Unity.",
                  },
                  {
                    title: "craigglendenning.com",
                    icon: "site",
                    language: "HTML · CSS · ESM JS",
                    url: "https://github.com/cglendenning/craigglendenning.com",
                    description:
                      "This zero-build personal site across Mind, Body, and Spirit — deployed on Google Firebase Hosting.",
                  },
                ],
              },
              builderSummary: {
                title: "What I Enjoy Building & How I Think About Technology",
                subtitle:
                  "Synthesized from my work as a hands-on platform engineering leader, systems builder, and independent product creator.",
                paragraphs: [
                  "Across two decades of engineering and leadership — from building and leading ZipRecruiter's pre-IPO Data Infrastructure organization (staying ~60% hands-on even while leading 16 senior engineers and 4 managers) to architecting distributed data platforms at Axon Enterprise and IdenTrust — the through-line has always been turning complex, stalled problems into calm, reliable, automated systems.",
                  "I love building systems where complexity collapses into simplicity: finite-state-machine disaster recovery orchestrators in Go and Nix that fail over live data centers in under 10 minutes with a one-line switch, zero-downtime migrations across hundreds of database nodes, and self-healing Kubernetes platforms that cut manual toil and on-call noise dramatically.",
                  "Today, that builder mindset extends straight into agentic AI and independent product creation — using AI coding workflows to compress 90-day platform builds and boost team velocity, building automated LLM code reviewers, and independently designing and shipping Green Pyramid end to end on iOS and Android with Flutter, OpenAI, and Anthropic.",
                ],
              },
              experimentPhoto: {
                slug: "stable-diffusion-bunny",
                initials: "SD",
                path: "assets/stable-diffusion-bunny.jpg",
                tag: "Early AI Experiment",
                title: "The Multi-Headed Bunny",
                caption:
                  "Prompt: \"a photorealistic image of a cute bunny\" — generated running Stable Diffusion locally from Hugging Face.",
                paragraphs: [
                  "This multi-headed bunny came from downloading Stable Diffusion from Hugging Face and running local inference on my own machine. My prompt was simple: \"a photorealistic image of a cute bunny.\"",
                  "It's a funny reminder of just how far and how fast this field has moved — and just how much compute, scale, and engineering goes into today's frontier models compared to those early local experiments.",
                ],
              },
              items: [
                {
                  title: "Resilient Distributed Platforms",
                  subtitle: "Go · Nix/NixOS · Kubernetes · Percona · Kafka · Cassandra",
                  body: "Designing fault-tolerant data platforms and repeatable disaster recovery workflows that turn high-stress, multi-team drills into deterministic, zero-data-loss automation.",
                },
                {
                  title: "Unblocking Stalled Systems",
                  subtitle: "Critical-path clarity & zero-downtime execution",
                  body: "Mapping dependencies, stripping away operational friction, and shipping large-scale migrations — from 300+ MySQL nodes to 1,000%+ Aurora throughput gains.",
                },
                {
                  title: "AI-Native Products & Workflows",
                  subtitle: "Agentic engineering · OpenAI · Anthropic · Flutter",
                  body: "Treating AI as an exponential force multiplier — from agent-accelerated platform delivery and LLM repository reviewers to shipping Green Pyramid end to end.",
                },
              ],
            },
          },
          {
            id: "coffee",
            title: "Coffee",
            teaser:
              "Longtime SEY Coffee subscriber (Brooklyn, NY), 202°F Kalita Wave pour-over ritual, home coffee station, and my picture next to the UFO in Santa Fe.",
            section: {
              layout: "coffee",
              featurePhoto: {
                slug: "coffee-santa-fe",
                initials: "SF",
                path: "assets/coffee-santa-fe.jpg",
                caption:
                  "Me next to the UFO right beside a really good coffee shop in Santa Fe, New Mexico.",
              },
              funnyPhoto: {
                slug: "coffee-brew-now",
                initials: "NOW",
                path: "assets/coffee-brew-now.jpg",
                caption: "Found this hilarious — BREW NOW.",
              },
              extraPhotos: [
                {
                  slug: "coffee-stupid-faster",
                  initials: "LOL",
                  path: "assets/coffee-stupid-faster.jpg",
                  caption: "Drink coffee — do stupid things faster with more energy.",
                },
              ],
              roasterPhoto: {
                slug: "sey-coffee",
                initials: "SEY",
                path: "assets/sey-coffee.jpg",
                caption: "SEY Coffee single-origin boxes — Brooklyn, NY.",
              },
              collectionPhoto: {
                slug: "sey-collection",
                initials: "SEY",
                path: "assets/sey-collection.jpg",
                caption:
                  "SEY Coffee lineup at home — Kalita Wave filters, Rwanda, Colombia, and Ecuador Sidra tasting notes.",
              },
              stationPhoto: {
                slug: "coffee-station",
                initials: "RIG",
                path: "assets/coffee-station.jpg",
                title: "The Home Coffee Station",
                caption:
                  "My home coffee station — such a beautiful gesture from Mercedes Glendenning to have this installed when our kitchen was remodeled.",
              },
              roaster: {
                tag: "Coffee · Longtime Subscription",
                title: "SEY Coffee — Brooklyn, NY",
                paragraphs: [
                  "I've held a subscription to SEY Coffee roasters in Brooklyn for many years. Their approach to clean, vibrant, light-roasted single-origin coffees consistently highlights clarity, sweetness, and terroir without roast bitterness.",
                  "Every morning cup is a small ritual of precision and presence — dialing in water temperature, grind, and pour rate to let great beans shine.",
                ],
              },
              rig: [
                {
                  label: "Kettle & Temp",
                  value: "202°F (Sea Level)",
                  detail: "Electric gooseneck kettle",
                },
                {
                  label: "Dripper",
                  value: "Kalita Wave",
                  detail: "Flat-bottom pour-over",
                },
                {
                  label: "Brew Ratio",
                  value: "1 : 16",
                  detail: "Coffee to water",
                },
              ],
            },
          },
          {
            id: "guitar",
            title: "Guitar",
            teaser:
              "Studied under Doug Doppler (Doppelt) and George Cole at Joe Satriani's old studio in Berkeley, CA · Berklee College of Music ('94) · 10 years teaching.",
            paragraphs: [
              "My roots as a guitarist trace straight back to the East Bay scene in Berkeley, California — where I studied under both Doug Doppler (also known earlier as Doug Doppelt) and George Cole at Joe Satriani's old guitar studio on Martin Luther King Boulevard (Way).",
              "From there I went on to Berklee College of Music in Boston, graduating in 1994, and spent 10 years teaching guitar myself. That foundation in discipline, phrasing, and ear training still shapes how I listen to music and approach craft today.",
            ],
            highlights: [
              {
                label: "Berkeley, CA",
                value: "Doug Doppler & George Cole",
                detail: "Joe Satriani's old MLK studio",
              },
              {
                label: "Boston, MA",
                value: "Berklee College of Music",
                detail: "Class of 1994",
              },
              {
                label: "Craft",
                value: "10 Years Teaching Guitar",
                detail: "Passing the discipline forward",
              },
            ],
            image: {
              path: "assets/guitar-strat-headstock.jpg",
              initials: "GS",
              caption: "My Fender Stratocaster headstock.",
            },
          },
          {
            id: "audio-engineering",
            title: "Audio Engineering",
            teaser:
              "Live sound reinforcement & engineering — studied under Brad Berger (sound reinforcement engineer for Aerosmith during Toys in the Attic).",
            paragraphs: [
              "Alongside playing guitar, I developed a deep interest in audio engineering and live sound — fascinated by how acoustics, signal flow, and clean engineering translate raw musical energy to an audience.",
              "At Berklee College of Music, I studied sound reinforcement under Brad Berger, who worked as a sound reinforcement engineer for Aerosmith during the Toys in the Attic era.",
            ],
            highlights: [
              {
                label: "Mentor",
                value: "Brad Berger",
                detail: "Sound reinforcement · Berklee",
              },
              {
                label: "Touring Legacy",
                value: "Aerosmith — Toys in the Attic",
                detail: "Live sound reinforcement engineering",
              },
              {
                label: "Focus",
                value: "Signal Flow & Acoustics",
                detail: "From instrument tone to live room clarity",
              },
            ],
          },
        ],
      },
    ],
  },

  body: {
    id: "body",
    index: "02",
    title: "Body",
    summary:
      "Building durable strength, fueling with intention, and keeping joints supple for decades of movement.",
    intro:
      "Training for longevity, capability, and daily energy through CrossFit, intentional nutrition, and consistent mobility work.",
    sections: [
      {
        id: "crossfit",
        title: "CrossFit",
        layout: "profile",
        authoredBy: "ai",
        description:
          "120 pounds lost, chasing metabolic distress, Murph at CrossFit La Verne, and Greg Glassman's seminal definition of fitness.",
        featurePhoto: {
          slug: "crossfit-murph",
          initials: "CF",
          path: "assets/crossfit-murph.jpg",
          caption: "Taken right after completing Murph at CrossFit La Verne.",
          captionHtml:
            'Taken right after completing <a href="https://www.crossfit.com/benchmark/murph" target="_blank" rel="noopener noreferrer" class="caption-inline-link">Murph</a><svg class="inline-flag-icon" viewBox="0 0 190 100" role="img" aria-label="American flag" xmlns="http://www.w3.org/2000/svg"><rect width="190" height="100" fill="#ffffff"/><g fill="#b22234"><rect y="0" width="190" height="7.7"/><rect y="15.4" width="190" height="7.7"/><rect y="30.8" width="190" height="7.7"/><rect y="46.2" width="190" height="7.7"/><rect y="61.5" width="190" height="7.7"/><rect y="76.9" width="190" height="7.7"/><rect y="92.3" width="190" height="7.7"/></g><rect width="76" height="53.9" fill="#3c3b6e"/><g fill="#ffffff"><circle cx="11" cy="9" r="3.2"/><circle cx="24" cy="9" r="3.2"/><circle cx="38" cy="9" r="3.2"/><circle cx="52" cy="9" r="3.2"/><circle cx="65" cy="9" r="3.2"/><circle cx="17.5" cy="18" r="3.2"/><circle cx="31" cy="18" r="3.2"/><circle cx="45" cy="18" r="3.2"/><circle cx="58.5" cy="18" r="3.2"/><circle cx="11" cy="27" r="3.2"/><circle cx="24" cy="27" r="3.2"/><circle cx="38" cy="27" r="3.2"/><circle cx="52" cy="27" r="3.2"/><circle cx="65" cy="27" r="3.2"/><circle cx="17.5" cy="36" r="3.2"/><circle cx="31" cy="36" r="3.2"/><circle cx="45" cy="36" r="3.2"/><circle cx="58.5" cy="36" r="3.2"/><circle cx="11" cy="45" r="3.2"/><circle cx="24" cy="45" r="3.2"/><circle cx="38" cy="45" r="3.2"/><circle cx="52" cy="45" r="3.2"/><circle cx="65" cy="45" r="3.2"/></g></svg> at CrossFit La Verne.',
        },
        overview: {
          title: "120 Pounds Lost & Chasing Metabolic Distress",
          paragraphs: [
            "I lost 120 pounds doing CrossFit. When I first started, I couldn't even run 400 meters — I didn't even know what 400 meters was. CrossFit quickly showed me that real fitness means intentionally chasing metabolic distress.",
            "This photo was taken right after finishing Murph at CrossFit La Verne. CrossFit is genuinely hard, and pushing through workouts like Murph is only sustainable when you have a strong network of coaches and training partners pushing alongside you.",
            "Greg Glassman's seminal CrossFit Journal work, \"What Is Fitness?\", remains just as powerful today as the day it was written — truly complete in its creation.",
          ],
          link: {
            label: "Read Greg Glassman's \"What Is Fitness?\" (CrossFit Journal PDF)",
            url: "https://library.crossfit.com/free/pdf/CFJ-trial.pdf",
          },
        },
        highlights: [
          {
            label: "Transformation",
            value: "120 lbs Lost",
            detail: "From zero 400m runs to Murph",
          },
          {
            label: "Gym",
            value: "CrossFit La Verne",
            detail: "Community & network",
          },
          {
            label: "Core Principle",
            value: "Metabolic Distress",
            detail: "Defined & measurable fitness",
          },
        ],
      },
      {
        id: "nutrition",
        title: "Nutrition",
        layout: "essay",
        authoredBy: "ai",
        description:
          "How refined carbohydrates drive metabolic dysfunction, Dr. Thomas Seyfried's nuclear-cytoplasmic transfer research on glucose and glutamine, and intermittent fasting as a natural output of food quality.",
        essay: {
          headline: "Refined Carbohydrates, Mitochondrial Health & Metabolic Dysfunction",
          paragraphs: [
            "Refined carbohydrates — stripped of fiber and rapidly converted to blood sugar — flood the bloodstream with repeated surges of glucose and insulin. Over time, that chronic glycemic load degrades insulin sensitivity, drives systemic inflammation, and wears down the mitochondria responsible for healthy cellular respiration.",
            "Dr. Thomas Seyfried's work at Boston College — including his book Cancer as a Metabolic Disease and his 2015 review in Frontiers in Cell and Developmental Biology — reframes this at the cellular level. Building on Otto Warburg's foundational observations, Seyfried highlights decades of striking nuclear-cytoplasmic transfer experiments: when researchers take the nucleus of a tumor cell (carrying its cancer-associated DNA mutations) and place it into the cytoplasm of a normal cell with healthy mitochondria, the resulting cells behave normally and suppress tumor growth. Conversely, when a healthy nucleus is placed into the cytoplasm of a tumor cell with damaged mitochondria, the cells become tumorigenic or die.",
            "Those experiments point to a fascinating conclusion: the metabolic health of the cytoplasm and mitochondria — not just nuclear DNA — governs how cells behave. When mitochondrial respiration breaks down, cancer cells survive by falling back on primitive fermentation pathways fueled primarily by two fermentable substrates: glucose and glutamine. Understanding how cancer thrives on glucose (and glutamine) completely changes how you look at chronically spiking blood sugar with refined carbohydrates.",
            "In my own life, cutting out refined carbohydrates produced an unexpected shift: my body naturally began to intermittent fast. Intermittent fasting wasn't a willpower trick or a rule I forced — it was a side effect, really an output, of eating higher-quality food with no refined carbohydrates.",
          ],
          callout:
            "Intermittent fasting isn't something to force — it is a natural output of eating higher-quality food with no refined carbohydrates.",
        },
        diagram: {
          title: "Nuclear-Cytoplasmic Transfer Experiments (Seyfried, 2015)",
          initials: "TS",
          lightSurface: true,
          path: "assets/seyfried-nuclear-transfer.jpg",
          caption:
            "Summary of nuclear-cytoplasmic transfer experiments compiled by Dr. Thomas N. Seyfried (Frontiers in Cell and Developmental Biology, 2015, CC BY 4.0). Healthy cytoplasm with functional mitochondria suppresses malignancy even with a tumor nucleus (3), whereas damaged tumor cytoplasm drives malignancy or cell death even with a normal nucleus (4). Click to enlarge.",
          link: {
            label: "Read Dr. Thomas Seyfried's \"Cancer as a Mitochondrial Metabolic Disease\" (PMC Open Access)",
            url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4493566/",
          },
        },
        extraPanels: [
          {
            headline: "The Mechanism of Vascular Damage",
            paragraphs: [
              "Another critical piece of the metabolic picture comes from Dr. Robert Cywes, who reframed the root cause of vascular injury for me. When people focus on cholesterol alone as the primary culprit, they are targeting a downstream participant rather than the upstream injury.",
              "In Dr. Cywes's metabolic model, chronically elevated blood glucose — driven by refined carbohydrates and insulin resistance — is the primary instigator of vascular damage. Excess glucose degrades the protective glycocalyx and causes the normally flat, smooth endothelial cells lining blood vessels to swell and become inflamed, exposing the vessel wall to repeated micro-injury.",
              "Your body responds intelligently to that endothelial damage with a wound-healing and micro-clotting cascade — recruiting platelets, immune cells, clotting factors, and circulating cholesterol to form a protective repair \"scab\" (plaque) that stabilizes and seals the injured vessel lining. Blaming cholesterol while ignoring the chronic excess glucose causing the injury misses the root cause.",
            ],
            callout:
              "Excessive blood glucose drives the endothelial injury; plaque is the body's wound-healing and micro-clotting response — incorporating cholesterol to patch and stabilize damaged vessel walls.",
          },
          {
            headline: "The Other 23 — What Happens Outside the Gym",
            paragraphs: [
              "\"The Other 23\" is a presentation I put together as a CrossFit Level 1 Trainer built around one simple reality: you do CrossFit 1 hour a day — you do \"life\" the other 23. When I started in July 2013, I couldn't jog 200 meters without stopping, slept on a CPAP machine, carried 150/90 blood pressure, and had prediabetic fasting blood sugar over 130.",
              "The guiding question became: what can you do during those other 23 hours to make that 1 hour of high-intensity work produce the greatest possible return? Sleep, mobility, breath, quality of thoughts, and limiting optional sitting all matter — yet food quality stands above everything as the foundation. As Greg Glassman distilled it: eat meat and vegetables, nuts and seeds, some fruit, little starch, and no sugar — just eat real food. Combining CrossFit with real food creates what I call the Jetstream of Adaptation: optimal rate of return on your effort, where quality always beats obsessing over macros or supplements.",
            ],
            link: {
              label: "Download \"The Other 23\" Presentation (PDF)",
              url: "assets/The-Other-23.pdf",
              download: "The-Other-23.pdf",
            },
            callout:
              "You train 1 hour a day and live the other 23 — CrossFit + Real Food puts you directly into the Jetstream of Adaptation.",
          },
        ],
        disclaimer:
          "Note: I am not a doctor or a medical professional. Everything shared here is simply my personal understanding from reading and studying the work of researchers and experts on how human metabolism works.",
      },
      {
        id: "mobility",
        title: "Mobility",
        layout: "essay",
        authoredBy: "ai",
        description:
          "Treating the body as a lifelong machine — anchored by Dr. Kelly Starrett's principles and PNF (Proprioceptive Neuromuscular Facilitation).",
        essay: {
          headline: "Dr. Kelly Starrett & PNF Mobility",
          paragraphs: [
            "My approach to mobility is deeply shaped by Dr. Kelly Starrett (author of Becoming a Supple Leopard and founder of The Ready State). He reframed joint care and tissue maintenance not as optional stretching after a workout, but as basic daily maintenance for keeping the human body durable and pain-free across a lifetime.",
            "A major breakthrough he introduced me to is PNF — Proprioceptive Neuromuscular Facilitation (contract-relax stretching). Instead of passively pulling on a tight muscle and hoping it gives way, PNF uses deliberate isometric contraction followed by a slow exhale and relaxation to signal safety to the nervous system, unlocking real, usable range of motion at end-range.",
            "Paired with sound joint mechanics, spinal bracing, and consistent daily tissue work, mobility becomes an active skill you practice every day rather than something you wait to fix after an injury.",
          ],
          callout:
            "Real mobility isn't passive flexibility — it's teaching your nervous system to own end-range positions through PNF and daily joint maintenance.",
        },
      },
    ],
  },

  spirit: {
    id: "spirit",
    index: "03",
    title: "Spirit",
    summary:
      "Breath and presence through SKY, the nuance of words, enduring philosophy, music that moves me, and favorite movies and shows.",
    intro:
      "Cultivating presence, perspective, and resonance through SKY, synonyms, philosophy, music, movies, and shows.",
    sections: [
      {
        id: "sky",
        title: "SKY",
        layout: "profile",
        authoredBy: "ai",
        description:
          "Sudarshan Kriya Yoga, the Art of Living Foundation, and using breathwork to quiet the thought factory.",
        featurePhoto: {
          slug: "sky-la-dome",
          initials: "SKY",
          path: "assets/sky-la-dome.jpg",
          caption:
            "The iconic dome of the Art of Living Center in Los Angeles (CC BY-SA 4.0, Wikimedia Commons).",
        },
        overview: {
          title: "Sudarshan Kriya Yoga & Quieting the Thought Factory",
          paragraphs: [
            "SKY — Sudarshan Kriya Yoga, taught through the Art of Living Foundation — is a rhythmic breathwork practice that demonstrates just how directly physiology shapes consciousness.",
            "Trying to force a racing mind to stop thinking with more thinking rarely works. By deliberately placing yourself into a grounded biological context through breathwork, it becomes remarkably easy to shut off the thought factory — opening a quiet space where awareness can simply become aware of itself.",
          ],
          link: {
            label: "Explore the Art of Living Foundation",
            url: "https://www.artofliving.org/",
          },
        },
        highlights: [
          {
            label: "Practice",
            value: "Sudarshan Kriya Yoga",
            detail: "Art of Living Foundation",
          },
          {
            label: "Pathway",
            value: "Biological Context",
            detail: "Breath quiets the thought factory",
          },
          {
            label: "State",
            value: "Pure Awareness",
            detail: "Awareness aware of itself",
          },
        ],
      },
      {
        id: "synonyms",
        title: "Synonyms",
        layout: "essay",
        authoredBy: "aiClaude",
        description:
          "Seven words across traditions, languages, and eras — each carrying its own origin and mental image, yet all pointing toward the exact same timeless truth.",
        essay: {
          headline: "Many Words for the Same Thing",
          paragraphs: [
            "Human language is remarkably effective for describing objects — chairs, mountains, clocks, and bodies — because objects have edges, locations, and duration. Yet we continually reach for words to point at something that is not an object at all: the non-entity that lives outside of physical matter reality and outside of time, the essential substrate out of which all of our existence comes.",
            "Because a non-object can never be fully captured by a single vocabulary, cultures across history coined different words — each rooted in its own language and conjuring its own familiar image in the mind. Below, each name stands on its own so you can see where it came from and what it evokes — before bringing them all back together to recognize the single truth they share.",
          ],
        },
        synonymShowcase: [
          {
            word: "Spirit",
            tradition: "Latin · Hebrew · Greek",
            shape: "landscape",
            origin:
              "Latin spiritus (\"breath\" or \"wind\"), from spirare (\"to breathe\") — echoing the Hebrew ruach and Greek pneuma.",
            paragraphs: [
              "Across the ancient Mediterranean world, people noticed that the clearest boundary between a living body and inert matter was breath — invisible, weightless, and ceaselessly moving. Spirit entered English through Old French and Latin spiritus, carrying the exact same lineage as Hebrew ruach and Greek pneuma.",
              "The word conjures air in motion, mist rising through trees, and an unseen animating current — pointing to the living force that moves through everything without ever becoming a solid object you can hold.",
            ],
            image: {
              path: "assets/synonyms/spirit.jpg",
              initials: "SP",
              caption: "Spirit — invisible breath and living wind moving through the world. Click to enlarge.",
            },
          },
          {
            word: "Soul",
            tradition: "Old English · Proto-Germanic · Greek",
            shape: "portrait",
            origin:
              "Old English sāwol (from Proto-Germanic *saiwalō, linked by scholars to \"belonging to the sea\" — once imagined as the dwelling place of life before birth and after death), paralleling Greek psykhē.",
            paragraphs: [
              "Where spirit evokes the universal breath moving through all things, soul turns inward. Passing from Proto-Germanic into Old English sāwol and running alongside the Greek psykhē, it became the enduring word in Western thought for the deepest interior core of a person.",
              "It typically conjures a quiet, luminous spark or inner flame within the human form — the indivisible essence that remains untouched beneath shifting thoughts, emotions, roles, and circumstances.",
            ],
            image: {
              path: "assets/synonyms/soul.jpg",
              initials: "SL",
              caption: "Soul — the enduring inner flame untouched beneath passing thoughts and roles. Click to enlarge.",
            },
          },
          {
            word: "Awareness",
            tradition: "Old English · Proto-Germanic",
            shape: "wide",
            origin:
              "Old English gewær (\"awake, watchful, vigilant\"), descending from Proto-Indo-European *wer- (\"to perceive, watch out for\").",
            paragraphs: [
              "Rooted in the Old English gewær — simply meaning awake and watchful — awareness strips away religious framing, mythology, and institutional history altogether. It asks no belief system of the listener, only direct observation.",
              "It conjures a vast, cloudless sky or a perfectly still alpine lake mirroring everything without disturbance: the open, silent witnessing presence in which every thought, emotion, and perception arises.",
            ],
            image: {
              path: "assets/synonyms/awareness.jpg",
              initials: "AW",
              caption: "Awareness — calm, mirror-still watchful presence reflecting all that arises. Click to enlarge.",
            },
          },
          {
            word: "God",
            tradition: "Proto-Germanic · Old English",
            shape: "landscape",
            origin:
              "Old English god, descending from Proto-Germanic *gudan and Proto-Indo-European *ǵʰutóm (\"that which is invoked\" or \"called upon\").",
            paragraphs: [
              "Long before modern debates over theology, the Proto-Germanic root *gudan meant simply \"that which is invoked\" — the ultimate mystery human beings called out to when confronting the vastness of existence. It passed directly into Old English and across the Germanic languages as the broadest umbrella name for the absolute.",
              "The word typically evokes towering celestial grandeur — light breaking through storm-filled heavens above a boundless horizon — pointing not to a separate object inside the universe, but to the ultimate source and ground of being itself.",
            ],
            image: {
              path: "assets/synonyms/god.jpg",
              initials: "GD",
              caption: "God — transcendent light and the ultimate source behind all creation. Click to enlarge.",
            },
          },
          {
            word: "Christ",
            tradition: "Greek · Hebrew",
            shape: "portrait",
            origin:
              "Greek Khristós (\"the anointed one\"), translating the Hebrew Māšīaḥ (Messiah), from the ancient practice of anointing with sacred oil.",
            paragraphs: [
              "Originally a title rather than a surname, Christ came from the Greek Khristós — the direct translation of the Hebrew Mashiach (\"anointed\"). Across centuries of Christian mysticism and contemplation, the term grew beyond a single historical figure to point toward awakened, universal presence.",
              "It often conjures luminous cathedral stained glass pouring warm jewel-toned grace into quiet stone — pointing to Christ consciousness fully realized in lived experience.",
            ],
            image: {
              path: "assets/synonyms/christ.jpg",
              initials: "CH",
              caption: "Christ — radiant grace and awakened universal presence shining through form. Click to enlarge.",
            },
          },
          {
            word: "Yahweh",
            tradition: "Biblical Hebrew · Ancient Near East",
            shape: "landscape",
            origin:
              "The Hebrew Tetragrammaton YHWH (יהוה), rooted in the Semitic verb \"to be\" — famously revealed at Sinai as Ehyeh Asher Ehyeh (\"I AM THAT I AM\").",
            paragraphs: [
              "In the Hebrew Bible, the four-letter sacred name YHWH — grounded in pure being itself, \"I AM THAT I AM\" — was revered as too sacred to be spoken aloud. Readers substituted Adonai (\"Lord\") or HaShem (\"The Name\") rather than casually vocalizing it.",
              "It evokes the ancient stillness of Mount Sinai and the unconsumed fire of the burning bush — an extraordinarily apt way to honor an essential substrate that exists prior to human concepts and refuses to be reduced to a word.",
            ],
            image: {
              path: "assets/synonyms/yahweh.jpg",
              initials: "YH",
              caption: "Yahweh — ancient Sinai fire and the unspoken mystery of pure \"I AM.\" Click to enlarge.",
            },
          },
          {
            word: "The Now",
            tradition: "Old English · Contemporary Contemplation",
            shape: "landscape",
            origin:
              "Old English nū (\"at the present time\"), from Proto-Indo-European *nū — elevated in modern contemplative teaching to name timeless presence itself.",
            paragraphs: [
              "Descending from the ancient Proto-Indo-European root *nū into Old English and modern speech, now is one of the oldest and simplest words humans possess. Contemporary teachers stripped away millennia of religious terminology to point straight to it as the immediate doorway into being.",
              "Rather than a ticking clock, The Now conjures a single water droplet frozen at the razor-sharp instant it meets a mirror-still surface — the timeless, ever-present doorway outside past and future where all reality actually happens.",
            ],
            image: {
              path: "assets/synonyms/the-now.jpg",
              initials: "NW",
              caption: "The Now — the timeless, razor-sharp present instant where all reality unfolds. Click to enlarge.",
            },
          },
        ],
        extraPanels: [
          {
            headline: "All Names Point to the Same Truth",
            paragraphs: [
              "Step back and look at the imagery those seven words conjure up: wind moving through pines, an inner flame, a mirror-still lake, light breaking through storm clouds, cathedral stained glass, a burning desert bush, and a single frozen droplet of water. Different continents, different millennia, different languages, and completely different pictures in the human mind.",
              "Yet beneath the surface of culture and vocabulary, every single one of these names is doing the exact same work — reaching past physical matter and linear time to point at the one essential substrate out of which all existence arises. Different origins, different accents, different images — every single one is a finger pointing at the exact same moon.",
            ],
            image: {
              path: "assets/synonyms/all-one-truth.jpg",
              initials: "1T",
              caption:
                "Seven origins, seven mental images — Spirit, Soul, Awareness, God, Christ, Yahweh, and The Now — all pointing inward toward one shared, unnamed timeless truth. Click to enlarge.",
            },
            callout:
              "Spirit · Soul · Awareness · God · Christ · Yahweh · The Now — different origins, different images, one shared truth.",
          },
          {
            headline: "The Molten Core Beneath Every Tradition",
            paragraphs: [
              "Picture the earth cut open. At the very center is a molten core: the living heat that everything else rests on. That core is what every name above is pointing at. It is the one spiritual truth beneath Spirit, Soul, Awareness, God, Christ, Yahweh, and The Now.",
              "Wrapped around that core, human beings have laid down layer after layer of crust: the language and names we give it, the myths and scriptures we tell about it, the rituals and customs we practice, the doctrines and creeds we argue over, the institutions and hierarchies that guard it, and finally the culture, ethnicity, history, and politics that harden over all of it. None of those layers are the core. They are human constructions built on top of it — some genuinely helpful, some thick enough to bury it.",
              "On the outer surface sit the world's religions and spiritual practices: Judaism, Christianity, Islam, Hinduism, Buddhism, Taoism, Sufism, Zen, indigenous traditions, contemplative and philosophical paths, and many more. Each one sets up its rig in a different spot, with different tools and a different vocabulary. And each one is drilling down toward the exact same core.",
            ],
            image: {
              path: "assets/synonyms/spiritual-core.svg",
              initials: "SC",
              caption:
                "A molten core of pure spirit, wrapped in human-built layers of language, myth, ritual, doctrine, institutions, and culture — with 32 religions and spiritual practices on the outer surface, each drilling toward the same center. Click to enlarge.",
            },
          },
          {
            headline: "\"I Am the Way, the Truth, and the Life\"",
            paragraphs: [
              "When Jesus said, \"I am the way, the truth, and the life\" (John 14:6), he was speaking from pure spirit. He was not speaking from the outer ring of this image — not as one rig on the surface, defending its position against the others. He was speaking from his spirit center: from the molten core itself.",
              "Listen to the words he chose. \"I am\" is the very name revealed at Sinai — Ehyeh Asher Ehyeh, \"I AM THAT I AM\" — and the same voice said, \"Before Abraham was, I am\" (John 8:58). The \"I am\" in those lines is not a personality, a tribe, or an institution. It is the core speaking about itself. The truth, the way, and the life are what the core is.",
              "And that is what it means: if the truth, the way, and the life live at the core rather than on the surface, they do not belong to any single rig. Every tradition that drills deep enough reaches the same core, so other religious practices also have access to that same truth, that same way, and that same life. The surface is where the names differ. The core is where they meet.",
            ],
            callout:
              "The truth, the way, and the life are not the property of any one tradition on the surface — they are the core every tradition is drilling toward.",
          },
          {
            headline: "Focusing Questions",
            paragraphs: [
              "Questions to bring to your own practice, whatever it happens to be called on the surface.",
            ],
            questions: [
              {
                question: "1. \"Am I speaking from the surface, or from the core?\"",
                commentary:
                  "Before defending a belief, notice where the words are coming from. If they are protecting a tradition, a vocabulary, or a side, you are standing on the outer ring. Words from the core do not need to win the argument — they recognize themselves in the other person.",
              },
              {
                question: "2. \"Which layer of crust am I mistaking for the core?\"",
                commentary:
                  "Language, ritual, doctrine, institutions, and culture can all be genuinely useful. The trouble starts when one of them gets treated as the truth itself instead of a layer laid over it. Naming the layer you are attached to loosens its grip.",
              },
              {
                question: "3. \"Am I actually drilling, or just standing on my rig?\"",
                commentary:
                  "Belonging to a tradition is not the same as using it. Prayer, meditation, breathwork, stillness, and service are the drill bits; identity, affiliation, and argument are just the derrick on the surface. Ask whether your practice is actually taking you deeper this week.",
              },
              {
                question: "4. \"What would have to be true for someone on the other side of the ring to reach the same core?\"",
                commentary:
                  "This is the \"What would have to be true…?\" question pointed at faith. If the truth, the way, and the life live at the core, then a Sufi, a Zen monk, or a Lakota elder drilling sincerely from the far side of the circle is reaching the same place you are — and you can learn from how they drill.",
              },
              {
                question: "5. \"What does the core feel like when I reach it?\"",
                commentary:
                  "Every tradition describes it in its own vocabulary, but the reports converge: stillness, presence, love, and the dissolving of separation. Use that as your compass. If a practice moves you toward that, it is drilling in the right direction, whatever it is called on the surface.",
              },
            ],
          },
        ],
        items: [],
      },
      {
        id: "philosophy",
        title: "Philosophy",
        layout: "essay",
        authoredBy: "ai",
        description:
          "Pure awareness as the core of Being, holding strong opinions loosely, judging real choices in context, creating resonance in communication, and how deep truth seeking converges across every discipline.",
        essay: {
          headline: "The Being in Human Being Is Pure Awareness",
          paragraphs: [
            "The core of my philosophy is simple: ultimately, the \"being\" in \"human being\" is pure awareness — and that is the core of what we actually are.",
            "Our thoughts do not create who we are; rather, our thoughts are produced out of that deeper substrate of being. Pure awareness comes first — silent, spacious, and untouched by physical matter or linear time.",
            "The \"human\" part — our biology, our psychology, and our chemistry — is a finely tuned biological mechanism that allows the \"being\" part of us to exist, perceive, build, and experience life within this physical matter reality.",
          ],
          callout:
            "Being = pure awareness, the fundamental substrate. Human = the biology, psychology, and chemistry enabling Being to exist inside physical matter reality.",
        },
        extraPanels: [
          {
            headline: "Strong Opinions, Loosely Held",
            paragraphs: [
              "When you have accumulated sufficient life experience, it is completely okay — and genuinely useful — to be confident in strong opinions.",
              "The discipline is refusing to fuse your identity to them: hold strong opinions loosely, keeping them permanently open to modification the moment better reasoning or new evidence arrives.",
            ],
            callout:
              "Strong opinions earned through experience — always held loosely enough to yield immediately to new evidence.",
          },
          {
            headline: "Judging Difficult Choices Within Real-World Constraints",
            paragraphs: [
              "It is vital to recognize that life regularly hands us two difficult choices rather than an idealized perfection. What looks like a terrible choice from the outside has to be weighed inside the context of the options that actually exist.",
              "In politics, for example, the real-world choice normally comes down to two viable candidates. Even if a candidate feels repulsive in isolation, a sober decision can only compare that candidate against the other candidate actually on the ballot — not against imaginary ideal candidates who were never available or probable to win.",
            ],
            callout:
              "Real decisions belong inside real constraints: judge every choice against the viable alternatives available, not imaginary ones.",
          },
          {
            headline: "The Three Pillars of Communication: Content, Context & Tone",
            paragraphs: [
              "Effective communication rests on three pillars: content, context, and tone. The ultimate goal of any communication is resonance.",
              "You can have brilliant content, yet if the timing and context are wrong — or the tone misses the mark — resonance fails to land. When you witness Dr. Martin Luther King Jr.'s \"I Have a Dream\" speech, all three converged at peak power: truth-filled content, an extraordinary historical context, and an unmistakable moral tone. Even decades later, watching or listening to it still moves me to tears.",
            ],
            callout:
              "Content · Context · Tone — when all three align, communication achieves genuine resonance.",
          },
          {
            headline: "Truth Seeking Converges at Depth",
            paragraphs: [
              "Truth seeking can begin in any domain — science, engineering, philosophy, music, athletics, business, or spirituality. On the surface, those disciplines can look worlds apart, each with its own vocabulary, methods, and traditions. Yet as truth seekers dig deeply into whatever field they enter, something unmistakable happens: they inevitably grow closer to other truth seekers.",
              "Think of it like one person in the United States starting to dig straight down and another person in Japan doing the exact same thing. At the surface, they begin oceans apart. Yet the deeper each one digs, the closer they become — converging toward the same center from completely different starting points.",
              "Because of this convergence, people who are pure in their search for truth — in whatever discipline they are engaging in — will be noticed and honored by truth seekers from other disciplines. Even without sharing the same craft or domain expertise, a genuine seeker recognizes another person who is digging for what is real rather than performing for ego, status, or tribe.",
              "There are also common approaches to truth seeking that serve as part of how truth seekers identify one another: intellectual honesty, going to first principles, following evidence wherever it leads, questioning comfortable assumptions, and staying humble before reality itself. Those shared disciplines act as an unmistakable signal across every boundary.",
            ],
            image: {
              path: "assets/truth-seekers-convergence.jpg",
              initials: "TS",
              caption:
                "Digging from the United States and Japan: truth seeking can start anywhere on the surface, yet the deeper seekers dig, the closer they converge toward the same core. Click to enlarge.",
            },
            callout:
              "Truth seeking can begin in any domain — the deeper you dig, the closer you come to every other genuine seeker, recognized and honored across disciplines by the shared way you pursue what is real.",
          },
        ],
      },
      {
        id: "music",
        title: "Music",
        layout: "profile",
        authoredBy: "ai",
        description:
          "I love many different types of music — anchored by the trinity of my instrumental rock guitar influences and the future legend of Frog Bear.",
        featurePhoto: {
          slug: "frog-bear",
          initials: "FB",
          path: "assets/frog-bear.jpg",
          caption: "One must respect the Frog Bear.",
        },
        overview: {
          tag: "Future Band",
          title: "Frog Bear",
          paragraphs: [
            "Frog Bear will be my band's name if it ever materializes in this world.",
            "One must respect the frog bear.",
          ],
        },
        highlights: [
          {
            label: "Band Name",
            value: "Frog Bear",
            detail: "If it ever materializes",
          },
          {
            label: "Ethos",
            value: "Respect",
            detail: "One must respect the frog bear",
          },
          {
            label: "Range",
            value: "Many Genres",
            detail: "Instrumental rock & beyond",
          },
        ],
        artistsHeading: {
          kicker: "Instrumental Rock Guitar",
          title: "The Trinity of My Guitar Influences",
          subtitle:
            "I love many different types of music, and these three players form the trinity of my influences for instrumental rock guitar.",
        },
        artists: [
          {
            slug: "joe-satriani",
            initials: "JS",
            photo: "assets/music/joe-satriani.jpg",
            credit: {
              license: "CC BY-SA 3.0",
              artist: "Shape Prior",
              url: "https://commons.wikimedia.org/wiki/File:Satriani_2010_13_12_1112.jpg",
            },
            tag: "Guitar Trinity · 01",
            name: "Joe Satriani",
            role: "Instrumental Rock Guitarist & Composer",
            body: "Melodic storytelling at the highest level — proving that an electric guitar can sing with pure emotion, unforgettable hooks, and fearless harmonic exploration without a single sung lyric.",
          },
          {
            slug: "steve-vai",
            initials: "SV",
            photo: "assets/music/steve-vai.jpg",
            credit: {
              license: "CC BY 4.0",
              artist: "Wojciech Pędzich",
              url: "https://commons.wikimedia.org/wiki/File:Steve_Vai,_3-Maj%C3%B3wka_2023_08.jpg",
            },
            tag: "Guitar Trinity · 02",
            name: "Steve Vai",
            role: "Virtuoso Guitarist & Composer",
            body: "Unmatched expressiveness, imagination, and mastery over every micro-nuance of phrasing and tone — treating the guitar as an extension of the human voice and spirit.",
          },
          {
            slug: "eric-johnson",
            initials: "EJ",
            photo: "assets/music/eric-johnson.jpg",
            credit: {
              license: "CC BY 4.0",
              artist: "Ian Abbott",
              url: "https://commons.wikimedia.org/wiki/File:Eric_Johnson_(55288020769).jpg",
            },
            tag: "Guitar Trinity · 03",
            name: "Eric Johnson",
            role: "Guitarist & Tone Perfectionist",
            body: "Effortless violin-like tone, cascading pentatonics, and harmonic beauty — blending precision, warmth, and soul into an unmistakable sonic signature.",
          },
        ],
        moreArtistsHeading: {
          kicker: "Across Genres & Eras",
          title: "More Artists & Transformational Records",
          subtitle:
            "From classical Indian sitar mastery to raw hard rock and albums that left a lasting mark.",
        },
        moreArtists: [
          {
            slug: "ravi-shankar-kremlin",
            initials: "RS",
            photo: "assets/music/ravi-shankar-kremlin.jpg",
            credit: {
              license: "Original Art · AI",
              artist: "Custom Illustration",
              url: "#spirit/music",
            },
            tag: "Transformational Record",
            name: "Ravi Shankar — At the Kremlin",
            role: "Sitar Master · Live in Moscow",
            body: "Ravi Shankar's live recording at the Kremlin had a huge impact on me — transporting sound, breathtaking improvisation, and spiritual depth that stretches far beyond Western rock traditions.",
          },
          {
            slug: "van-halen",
            initials: "VH",
            photo: "assets/music/van-halen.jpg",
            credit: {
              license: "CC BY 2.0",
              artist: "Carl Lender",
              url: "https://commons.wikimedia.org/wiki/File:Eddie_Van_Halen_at_the_New_Haven_Coliseum.jpg",
            },
            tag: "Controlled Chaos · 5150",
            name: "Van Halen",
            role: "Early Rawness & 5150",
            body: "I have always loved the rawness of early Van Halen — pure controlled chaos, electric joy, and fearless guitar innovation. And 5150 was a truly transformational record for me.",
          },
          {
            slug: "ozzy-osbourne",
            initials: "OO",
            photo: "assets/music/ozzy-osbourne.jpg",
            credit: {
              license: "Public Domain",
              artist: "Warner Bros. Records",
              url: "https://commons.wikimedia.org/wiki/File:Ozzy_Osbourne_in_1970_(medium-sized_crop).jpg",
            },
            tag: "Rock & Metal",
            name: "Ozzy Osbourne",
            role: "Rock & Heavy Metal Icon",
            body: "Unmistakable voice, dark anthemic energy, and a catalog packed with some of the greatest rock guitar performances ever committed to tape.",
          },
          {
            slug: "ratt",
            initials: "R",
            photo: "assets/music/ratt.jpg",
            credit: {
              license: "CC BY-SA 2.0",
              artist: "Nick Ares",
              url: "https://commons.wikimedia.org/wiki/File:Glam_metal_band_Ratt.jpg",
            },
            tag: "Hard Rock",
            name: "Ratt",
            role: "Classic 80s Hard Rock",
            body: "Razor-sharp riffs, swagger, and infectious energy — capturing the unmistakable punch and guitar-driven spirit of classic 1980s hard rock.",
          },
        ],
      },
      {
        id: "movies",
        title: "Movies",
        layout: "mentors",
        authoredBy: "ai",
        description:
          "Films that stretch perspective, sharpen curiosity, or bring effortless, timeless comedy.",
        items: [
          {
            slug: "the-matrix",
            initials: "TM",
            photo: "assets/movies/the-matrix.png",
            photoPosition: "center 25%",
            credit: null,
            name: "The Matrix",
            role: "1999 · The Wachowskis",
            body: "A landmark exploration of perception, simulated reality, and waking up from autopilot — blending razor-sharp action with timeless questions about consciousness and free will.",
          },
          {
            slug: "interstellar",
            initials: "IS",
            photo: "assets/movies/interstellar.jpg",
            photoPosition: "center 35%",
            credit: null,
            name: "Interstellar",
            role: "2014 · Christopher Nolan",
            body: "An awe-inspiring journey across relativity, time dilation, and the cosmos anchored by human love and perseverance — science and spirit colliding at full scale.",
          },
          {
            slug: "doctor-strange",
            initials: "DS",
            photo: "assets/movies/doctor-strange.jpg",
            photoPosition: "center 35%",
            credit: null,
            name: "Doctor Strange",
            role: "2016 · Scott Derrickson",
            body: "A brilliant, arrogant surgeon loses his hands and his certainty, then discovers that consciousness runs deeper than matter — anchored by the Ancient One's simplest lesson of all: it's not about you.",
          },
          {
            slug: "talladega-nights",
            initials: "TN",
            photo: "assets/movies/talladega-nights.jpg",
            photoPosition: "center 25%",
            credit: null,
            name: "Talladega Nights: The Ballad of Ricky Bobby",
            role: "2006 · Adam McKay",
            body: "Unapologetic, relentlessly quotable comedy — pure Will Ferrell absurdity and joyful satire that never stops delivering.",
          },
          {
            slug: "walk-hard",
            initials: "WH",
            photo: "assets/movies/walk-hard.jpg",
            photoPosition: "center 25%",
            credit: null,
            name: "Walk Hard: The Dewey Cox Story",
            role: "2007 · Jake Kasdan",
            body: "The ultimate musical biopic parody — razor-sharp songwriting, fearless comedy, and John C. Reilly firing on all cylinders from start to finish.",
          },
          {
            slug: "office-space",
            initials: "OS",
            photo: "assets/movies/office-space.jpg",
            photoPosition: "center 35%",
            credit: null,
            name: "Office Space",
            role: "1999 · Mike Judge",
            body: "Deadpan perfection about corporate absurdity, TPS reports, and the quiet liberation of refusing to let soul-crushing routines define your life.",
          },
          {
            slug: "step-brothers",
            initials: "SB",
            photo: "assets/movies/step-brothers.jpg",
            photoPosition: "center 25%",
            credit: null,
            name: "Step Brothers",
            role: "2008 · Adam McKay",
            body: "Pure comedic chaos from Will Ferrell and John C. Reilly — endlessly quotable, ridiculous, and guaranteed to lift the room.",
          },
          {
            slug: "napoleon-dynamite",
            initials: "ND",
            photo: "assets/movies/napoleon-dynamite.jpg",
            photoPosition: "center 25%",
            credit: null,
            name: "Napoleon Dynamite",
            role: "2004 · Jared Hess",
            body: "One-of-a-kind deadpan indie charm — offbeat, heartfelt, and completely uninterested in fitting anyone else's mold.",
          },
          {
            slug: "iron-man-2",
            initials: "IM2",
            photo: "assets/movies/iron-man-2.jpg",
            photoPosition: "center 25%",
            credit: null,
            name: "Iron Man 2",
            role: "2010 · Jon Favreau",
            body: "High-voltage engineering swagger, sharp banter, and Robert Downey Jr. fully locked into Tony Stark's relentless builder mindset.",
          },
          {
            slug: "pulp-fiction",
            initials: "PF",
            photo: "assets/movies/pulp-fiction.jpg",
            photoPosition: "center 35%",
            credit: null,
            name: "Pulp Fiction",
            role: "1994 · Quentin Tarantino",
            body: "Unforgettable dialogue, fearless nonlinear storytelling, and electric performances that permanently changed modern cinema.",
          },
          {
            slug: "nacho-libre",
            initials: "NL",
            photo: "assets/movies/nacho-libre.jpg",
            photoPosition: "center 25%",
            credit: null,
            name: "Nacho Libre",
            role: "2006 · Jared Hess",
            body: "Pure heartfelt absurdity — Jack Black at his funniest, blending earnest spirit, deadpan timing, and endlessly quotable lines.",
          },
          {
            slug: "idiocracy",
            initials: "ID",
            photo: "assets/movies/idiocracy.jpg",
            photoPosition: "center 25%",
            credit: null,
            name: "Idiocracy",
            role: "2006 · Mike Judge",
            body: "Mike Judge's razor-sharp satire — funny on first watch and astonishingly perceptive as cultural commentary.",
          },
          {
            slug: "due-date",
            initials: "DD",
            photo: "assets/movies/due-date.jpg",
            photoPosition: "center 25%",
            credit: null,
            name: "Due Date",
            role: "2010 · Todd Phillips",
            body: "Chaotic road-trip comedy powered by Robert Downey Jr. and Zach Galifianakis — non-stop friction turned into laugh-out-loud momentum.",
          },
          {
            slug: "free-solo",
            initials: "FS",
            photo: "assets/movies/free-solo.jpg",
            photoPosition: "center 30%",
            credit: null,
            name: "Free Solo",
            role: "2018 · Elizabeth Chai Vasarhelyi & Jimmy Chin",
            body: "An unforgettable portrait of fear mastery, micro-goal preparation, and razor-sharp presence on El Capitan with zero margin for error.",
          },
          {
            slug: "monty-python-holy-grail",
            initials: "MP",
            photo: "assets/movies/monty-python-holy-grail.jpg",
            photoPosition: "center center",
            credit: null,
            name: "Monty Python and the Holy Grail",
            role: "1975 · Terry Gilliam & Terry Jones",
            body: "Timeless surrealist comedy perfection — relentlessly inventive, absurd, and quotable from opening credits to the last frame.",
          },
          {
            slug: "limitless",
            initials: "LM",
            photo: "assets/movies/limitless.jpg",
            photoPosition: "center 25%",
            credit: null,
            name: "Limitless",
            role: "2011 · Neil Burger",
            body: "A compelling exploration of cognitive clarity, relentless leverage, and what changes when mental friction disappears.",
          },
          {
            slug: "i-am",
            initials: "IA",
            photo: "assets/movies/i-am.jpg",
            photoPosition: "center 35%",
            credit: null,
            name: "I Am",
            role: "2010 · Tom Shadyac",
            body: "Tom Shadyac's deeply moving documentary asking two essential questions: what's wrong with our world, and what can we do about it — pointing back toward connection, awareness, and living with intention.",
          },
        ],
      },
      {
        id: "shows",
        title: "Shows",
        layout: "mentors",
        authoredBy: "ai",
        description:
          "Series spanning timeless philosophy, high-stakes tension, razor-sharp satire, and effortless comedy.",
        items: [
          {
            slug: "kung-fu",
            initials: "KF",
            photo: "assets/shows/kung-fu.jpg",
            photoPosition: "center 25%",
            credit: null,
            name: "Kung Fu",
            role: "1972–1975 · Starring David Carradine",
            body: "David Carradine as Kwai Chang Caine walking the American frontier with quiet Shaolin stillness, discipline, and wisdom — blending martial arts with timeless spiritual philosophy.",
          },
          {
            slug: "knight-rider",
            initials: "KR",
            photo: "assets/shows/knight-rider.jpg",
            photoPosition: "center 45%",
            credit: null,
            name: "Knight Rider",
            role: "1982–1986 · Glen A. Larson",
            body: "Classic 1980s icon — Michael Knight and KITT, an indestructible AI-powered Trans Am proving that human intuition paired with cutting-edge technology was cool long before modern AI.",
          },
          {
            slug: "silicon-valley",
            initials: "SV",
            photo: "assets/shows/silicon-valley.jpg",
            photoPosition: "center 45%",
            credit: null,
            name: "Silicon Valley",
            role: "2014–2019 · Mike Judge",
            body: "Painfully accurate satire of startup culture, venture capital, and engineering brilliance colliding with ego — Mike Judge capturing the tech world with surgical comedic precision.",
          },
          {
            slug: "curb-your-enthusiasm",
            initials: "CYE",
            photo: "assets/shows/curb-your-enthusiasm.jpg",
            photoPosition: "center 35%",
            credit: null,
            name: "Curb Your Enthusiasm",
            role: "2000–2024 · Larry David",
            body: "Unfiltered improvised brilliance — Larry David turning the tiniest unspoken social rules and everyday irritations into masterclasses in comedic escalation.",
          },
          {
            slug: "parks-and-recreation",
            initials: "P&R",
            photo: "assets/shows/parks-and-recreation.jpg",
            photoPosition: "center 25%",
            credit: null,
            name: "Parks and Recreation",
            role: "2009–2015 · Greg Daniels & Michael Schur",
            body: "Warm, endlessly quotable ensemble comedy packed with heart — from Leslie Knope's relentless optimism to Ron Swanson's deadpan libertarian wisdom.",
          },
          {
            slug: "30-rock",
            initials: "30R",
            photo: "assets/shows/30-rock.jpg",
            photoPosition: "center 40%",
            credit: null,
            name: "30 Rock",
            role: "2006–2013 · Tina Fey",
            body: "Relentless jokes-per-minute density, surreal cutaways, and pitch-perfect interplay between Tina Fey and Alec Baldwin — razor-sharp writing from start to finish.",
          },
          {
            slug: "24",
            initials: "24",
            photo: "assets/shows/24.jpg",
            photoPosition: "center 20%",
            credit: null,
            name: "24",
            role: "2001–2010 · Kiefer Sutherland",
            body: "Real-time ticking-clock intensity at its absolute peak — Kiefer Sutherland as Jack Bauer navigating impossible decisions under relentless pressure.",
          },
          {
            slug: "designated-survivor",
            initials: "DS",
            photo: "assets/shows/designated-survivor.jpg",
            photoPosition: "center 25%",
            credit: null,
            name: "Designated Survivor",
            role: "2016–2019 · David Guggenheim",
            body: "A compelling political thriller thrusting an ordinary cabinet secretary into the presidency overnight — blending crisis leadership, conspiracy, and moral weight.",
          },
          {
            slug: "breaking-bad",
            initials: "BB",
            photo: "assets/shows/breaking-bad.jpg",
            photoPosition: "center 30%",
            credit: null,
            name: "Breaking Bad",
            role: "2008–2013 · Vince Gilligan",
            body: "Masterclass television storytelling — extraordinary character transformation, tension, cinematography, and consequences unfolding with mathematical inevitability.",
          },
          {
            slug: "letterkenny",
            initials: "LK",
            photo: "assets/shows/letterkenny.jpg",
            photoPosition: "center 45%",
            credit: null,
            name: "Letterkenny",
            role: "2016–2023 · Jared Keeso",
            body: "Rapid-fire wordplay, deadpan small-town rhythm, and unmistakable comedic cadence — unlike anything else on television.",
          },
          {
            slug: "beavis-and-butt-head",
            initials: "B&B",
            photo: "assets/shows/beavis-and-butt-head.jpg",
            photoPosition: "center 35%",
            credit: null,
            name: "Beavis and Butt-Head",
            role: "1993–1997 · Mike Judge",
            body: "Irreverent, absurd, and weirdly brilliant cultural commentary disguised as two clueless teenagers on a couch critiquing music videos.",
          },
          {
            slug: "the-blacklist",
            initials: "BL",
            photo: "assets/shows/the-blacklist.jpg",
            photoPosition: "center 25%",
            credit: null,
            name: "The Blacklist",
            role: "2013–2023 · Jon Bokenkamp · James Spader",
            body: "Anchored by James Spader's magnetic, razor-witted portrayal of Raymond Reddington — effortless storytelling, intrigue, and unforgettable monologues.",
          },
          {
            slug: "boston-legal",
            initials: "BLG",
            photo: "assets/shows/boston-legal.jpg",
            photoPosition: "center 30%",
            credit: null,
            name: "Boston Legal",
            role: "2004–2008 · David E. Kelley",
            body: "Sharp courtroom drama mixed with fearless wit and one of television's all-time great friendships — Alan Shore and Denny Crane solving the world over balcony cigars and scotch.",
          },
          {
            slug: "between-two-ferns",
            initials: "BTF",
            photo: "assets/shows/between-two-ferns.jpg",
            photoPosition: "center 35%",
            credit: null,
            name: "Between Two Ferns with Zach Galifianakis",
            role: "2008–2018 · Scott Aukerman & Zach Galifianakis",
            body: "Deadpan awkwardness perfected to an art form — painfully funny, brutally dry celebrity interviews that turn discomfort into pure comedy gold.",
          },
        ],
      },
    ],
  },
};

export const PILLAR_ORDER = ["mind", "body", "spirit"];
