export const BOOK_CATEGORIES = [
  {
    id: 'Alphabet Books',
    label: 'Alphabet Books',
    emoji: '🔤',
    accentBg: 'bg-lavender-soft',
    accentBorder: 'border-lavender-rich',
    description: 'Bouncy letters, silly critters, and phonics fun!',
  },
  {
    id: 'Drawing & Colouring Books',
    label: 'Drawing & Colouring Books',
    emoji: '🎨',
    accentBg: 'bg-babypink-soft',
    accentBorder: 'border-babypink-rich',
    description: 'Tap shapes with pastel paints to bring scenes to life!',
  },
  {
    id: 'Nursery Rhymes',
    label: 'Nursery Rhymes',
    emoji: '🎵',
    accentBg: 'bg-butter-soft',
    accentBorder: 'border-butter-rich',
    description: 'Musical, sing-song poems full of rhythm and giggles.',
  },
  {
    id: 'Short Story Books',
    label: 'Short Story Books',
    emoji: '🧸',
    accentBg: 'bg-mint-soft',
    accentBorder: 'border-mint-rich',
    description: 'Cozy tales of friendship, kindness, and bedtime warmth.',
  },
  {
    id: 'Animated Story Books',
    label: 'Animated Story Books',
    emoji: '✨',
    accentBg: 'bg-lavender-soft',
    accentBorder: 'border-lavender-rich',
    description: 'Watch characters bounce, sail, and flutter on every page!',
  },
  {
    id: 'Enchanted Fairy Tales',
    label: 'Enchanted Fairy Tales',
    emoji: '🧚',
    accentBg: 'bg-babypink-soft',
    accentBorder: 'border-babypink-rich',
    description: 'Original magical kingdoms, gentle spells, and wonder.',
  },
];

export const BOOKS_DATA = [
  // =========================================================================
  // 1. ALPHABET BOOKS
  // =========================================================================
  {
    id: 'astronaut-alpaca',
    title: 'A is for Astronaut Alpaca',
    category: 'Alphabet Books',
    ageGroup: '3–5',
    type: 'story',
    starsReward: 5,
    coverTheme: 'from-lavender-soft via-babypink-soft to-butter-soft',
    coverScene: 'alpaca-cover',
    author: 'Clover Meadow',
    tagline: 'Blast off from A to Z with Alfie the fluffy space alpaca!',
    pages: [
      {
        title: 'A — Astronaut Alpaca',
        sceneId: 'alpaca-a',
        text: 'A is for Alfie, a fluffy Alpaca in a shiny bubble helmet. He zips up his silver spacesuit and waves goodbye to the clover field. Three, two, one—whoosh goes his carrot-shaped rocket!',
      },
      {
        title: 'B — Bouncing Blueberry Moon',
        sceneId: 'alpaca-b',
        text: 'B is for Bouncing on a soft Blueberry Moon. Each time Alfie hops in his moon boots, tiny pastel sparkles pop beneath his hooves. Boing, boing, boing across the powdery purple craters!',
      },
      {
        title: 'C — Comet Cupcakes',
        sceneId: 'alpaca-c',
        text: 'C is for a Comet that smells just like warm vanilla Cupcakes! Alfie catches a crumb in his net and shares a snack with a friendly green space-snail drifting by.',
      },
      {
        title: 'D — Dancing Dipper',
        sceneId: 'alpaca-d',
        text: 'D is for Dancing beside the bright Big Dipper. Seven golden stars hum a gentle lullaby while Alfie twirls his fuzzy tail in slow-motion space.',
      },
      {
        title: 'E — Echoing Starlight',
        sceneId: 'alpaca-e',
        text: 'E is for Echoes! When Alfie calls out "Hello, Universe!", the ringed pastel planet rings back "Hello, Alfie!" in three giggly chimes.',
      },
      {
        title: 'F — Floating Home',
        sceneId: 'alpaca-f',
        text: 'F is for Floating softly back down to the clover meadow. Alfie tucks his helmet beside his pillow and dreams of tomorrow’s alphabet adventure.',
      },
    ],
    quiz: [
      {
        question: 'What kind of animal is Alfie the Astronaut?',
        options: ['A fluffy Alpaca', 'A grumpy Alligator', 'A sleepy Armadillo'],
        correctIndex: 0,
      },
      {
        question: 'What shape was Alfie’s shiny rocket?',
        options: ['A giant banana', 'A carrot', 'A teacup'],
        correctIndex: 1,
      },
      {
        question: 'What did the Comet smell like in the story?',
        options: ['Warm vanilla cupcakes', 'Salty ocean waves', 'Crunchy apples'],
        correctIndex: 0,
      },
      {
        question: 'Who did Alfie share a comet snack with?',
        options: ['A purple robot', 'A friendly green space-snail', 'A sleepy owl'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'zigzag-zebra',
    title: "Z is for Zigzag Zebra's Zany Zoo",
    category: 'Alphabet Books',
    ageGroup: '3–5',
    type: 'story',
    starsReward: 5,
    coverTheme: 'from-mint-soft via-butter-soft to-lavender-soft',
    coverScene: 'zebra-cover',
    author: 'Sunny Pippin',
    tagline: 'Zip, zoom, and giggle with stripes, xylophones, and cozy yaks!',
    pages: [
      {
        title: 'W — Wiggling Walrus',
        sceneId: 'zebra-w',
        text: 'W is for Wanda the Wiggling Walrus who plays bubbles on her whiskers. Splish, splash, giggle! Every bubble floats away carrying a tiny rainbow inside.',
      },
      {
        title: 'X — Xylophone Fox',
        sceneId: 'zebra-x',
        text: 'X is for Xander, a clever fox who taps a wooden Xylophone with peppermint sticks. Plink, plank, plunk—every animal taps their paws to the beat!',
      },
      {
        title: 'Y — Yawning Yak',
        sceneId: 'zebra-y',
        text: 'Y is for Yori the Yawning Yak in cozy yellow slippers. Even in the middle of the parade, Yori lets out a big, fluffy yawn that makes everyone smile.',
      },
      {
        title: 'Z — Zigzag Zebra',
        sceneId: 'zebra-z',
        text: 'Z is for Zuzu the Zigzag Zebra! Zuzu wears rainbow socks and zips left, then right, then left again around the sunlit garden path.',
      },
      {
        title: 'Zany Zoo Picnic',
        sceneId: 'zebra-picnic',
        text: 'At the end of the path, Zuzu spreads a checkered blanket for the Zany Zoo picnic. Watermelon slices, honey buns, and berry juice wait for every alphabetical friend!',
      },
      {
        title: 'Zip-Up Bedtime',
        sceneId: 'zebra-bed',
        text: 'Zzz! When the sun dips low, Zuzu zips up his striped tent and counts twenty-six twinkling letters in the evening sky.',
      },
    ],
    quiz: [
      {
        question: 'What musical instrument did Xander the fox play?',
        options: ['A big tuba', 'A wooden xylophone', 'A silver flute'],
        correctIndex: 1,
      },
      {
        question: 'What color slippers did Yori the Yak wear?',
        options: ['Yellow slippers', 'Blue boots', 'Red sneakers'],
        correctIndex: 0,
      },
      {
        question: 'What made Zuzu the Zebra special on his feet?',
        options: ['Roller skates', 'Rainbow socks', 'Muddy rainboots'],
        correctIndex: 1,
      },
      {
        question: 'What did Zuzu spread out for the Zany Zoo picnic?',
        options: ['A checkered blanket', 'A giant umbrella', 'A silver tray'],
        correctIndex: 0,
      },
    ],
  },

  // =========================================================================
  // 2. DRAWING & COLOURING BOOKS
  // =========================================================================
  {
    id: 'sleepy-cloud-garden',
    title: 'The Sleepy Cloud & Rainbow Garden',
    category: 'Drawing & Colouring Books',
    ageGroup: '3–5',
    type: 'coloring',
    starsReward: 6,
    coverTheme: 'from-babypink-soft via-cream-warm to-mint-soft',
    coverScene: 'coloring-garden-cover',
    author: 'Petal Brush',
    tagline: 'Pick dreamy pastel colors and tap each shape to paint the garden!',
    pages: [
      {
        title: 'Page 1: Sleepy Cloud & Sunshine',
        sceneId: 'coloring-cloud',
        coloringTemplate: 'cloud-sun',
        text: 'Tap any shape in the sky to color the smiling cloud, golden sunbeams, and drifting raindrops!',
      },
      {
        title: 'Page 2: The Tulip Meadow',
        sceneId: 'coloring-tulips',
        coloringTemplate: 'tulip-meadow',
        text: 'Paint the happy tulips, rolling hills, and fluttering garden butterfly with your favorite pastel shades.',
      },
      {
        title: 'Page 3: Mushroom Cottage',
        sceneId: 'coloring-cottage',
        coloringTemplate: 'mushroom-house',
        text: 'Color the polka-dot mushroom roof, cozy round door, and chimney puffs in the Rainbow Garden!',
      },
    ],
    quiz: [
      {
        question: 'Who is smiling up in the sky on Page 1?',
        options: ['A sleepy cloud and the sun', 'A purple dragon', 'A rocket ship'],
        correctIndex: 0,
      },
      {
        question: 'Which flowers grow in the meadow on Page 2?',
        options: ['Cactus spikes', 'Happy tulips', 'Pine cones'],
        correctIndex: 1,
      },
      {
        question: 'What kind of cozy home appears on Page 3?',
        options: ['An ice castle', 'A treehouse submarine', 'A polka-dot mushroom cottage'],
        correctIndex: 2,
      },
    ],
  },
  {
    id: 'clockwork-butterfly',
    title: 'The Clockwork Butterfly Meadow',
    category: 'Drawing & Colouring Books',
    ageGroup: '6–8',
    type: 'coloring',
    starsReward: 6,
    coverTheme: 'from-lavender-soft via-mint-soft to-butter-soft',
    coverScene: 'coloring-butterfly-cover',
    author: 'Gimble Quill',
    tagline: 'Color magical winged lanterns, crystal ponds, and starry flowers!',
    pages: [
      {
        title: 'Page 1: Winged Meadow Flutterer',
        sceneId: 'coloring-butterfly',
        coloringTemplate: 'butterfly-wings',
        text: 'Design your own stained-glass butterfly! Tap each wing section, swirl, and heart spot to fill it with color.',
      },
      {
        title: 'Page 2: Teacup Pond & Lilypads',
        sceneId: 'coloring-pond',
        coloringTemplate: 'teacup-pond',
        text: 'Bring the enchanted pond to life by coloring the lilypads, lotus blossom, and friendly little pond frog.',
      },
      {
        title: 'Page 3: Starlight Windmill',
        sceneId: 'coloring-windmill',
        coloringTemplate: 'star-windmill',
        text: 'Paint the spinning sails of the Starlight Windmill and the twinkling evening stars above the hills.',
      },
    ],
    quiz: [
      {
        question: 'What special pattern is on the butterfly in Page 1?',
        options: ['Checkerboard tires', 'Stained-glass wing sections and spots', 'Snowflakes only'],
        correctIndex: 1,
      },
      {
        question: 'Who sits happily by the lilypads on Page 2?',
        options: ['A little pond frog', 'A roaring lion', 'A penguin'],
        correctIndex: 0,
      },
      {
        question: 'What sits atop the hill on Page 3?',
        options: ['A pirate ship', 'The Starlight Windmill', 'A giant shoe'],
        correctIndex: 1,
      },
    ],
  },

  // =========================================================================
  // 3. NURSERY RHYMES
  // =========================================================================
  {
    id: 'tick-tock-teapot',
    title: "Tick-Tock Teapot's Morning Song",
    category: 'Nursery Rhymes',
    ageGroup: '3–5',
    type: 'story',
    starsReward: 5,
    coverTheme: 'from-butter-soft via-babypink-soft to-cream-warm',
    coverScene: 'teapot-cover',
    author: 'Nora Honeybell',
    tagline: 'A bouncy kitchen rhyme with singing spoons and strawberry jam!',
    pages: [
      {
        title: 'Verse 1: Wake Up, Kitchen!',
        sceneId: 'teapot-1',
        text: 'Tick-tock, tick-tock, says the kitchen clock, / Polly the Teapot wakes in polka-dot socks! / Steam curls high like a ribbon of lace, / Sunlight tickles her porcelain face.',
      },
      {
        title: 'Verse 2: Clatter of Spoons',
        sceneId: 'teapot-2',
        text: 'Clink-clank, clink-clank, dance the silver spoons, / Tapping on bowls to their favorite tunes! / Sugar cubes tumble in a neat white row, / Doing tiny somersaults down below.',
      },
      {
        title: 'Verse 3: Berry Toast Pop',
        sceneId: 'teapot-3',
        text: 'Pop goes the toaster! Up jumps the bread, / Wearing a hat of strawberry spread! / Butter melts warm in a golden puddle, / Giving the toast a cozy cuddle.',
      },
      {
        title: 'Verse 4: Tip and Pour',
        sceneId: 'teapot-4',
        text: 'Tip me gently, hear my whistle sing, / Chamomile blossoms and honeybee wing! / Into three teacups of lavender blue, / One for me and two for you!',
      },
      {
        title: 'Verse 5: Happy Morning',
        sceneId: 'teapot-5',
        text: 'Tick-tock, tick-tock, breakfast is done, / Outside the window shines a smiling sun. / Polly waves warmly with a bubbly grin, / Ready for our morning to begin!',
      },
    ],
    quiz: [
      {
        question: 'What is Polly the Teapot wearing when she wakes up?',
        options: ['Polka-dot socks', 'Fuzzy earmuffs', 'Green rainboots'],
        correctIndex: 0,
      },
      {
        question: 'What kind of spread jumped onto the bread?',
        options: ['Chocolate frosting', 'Strawberry spread', 'Mustard'],
        correctIndex: 1,
      },
      {
        question: 'What color are the three teacups in the rhyme?',
        options: ['Lavender blue', 'Bright orange', 'Charcoal gray'],
        correctIndex: 0,
      },
      {
        question: 'What did the sugar cubes do on the table?',
        options: ['Went to sleep', 'Did tiny somersaults', 'Flew out the window'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'ten-tiny-tadpoles',
    title: 'Ten Tiny Tadpoles on Lilypad Lane',
    category: 'Nursery Rhymes',
    ageGroup: '3–5',
    type: 'story',
    starsReward: 5,
    coverTheme: 'from-mint-soft via-lavender-soft to-cream-warm',
    coverScene: 'tadpoles-cover',
    author: 'Wren Brookside',
    tagline: 'Count, splash, and wiggle along a sparkling willow pond!',
    pages: [
      {
        title: 'Verse 1: Splash in the Sun',
        sceneId: 'tadpole-1',
        text: 'Ten tiny tadpoles on Lilypad Lane, / Wiggling their tails in the warm summer rain! / Swish, swish, swish through the glassy blue creek, / Playing a game of bubble-hide-and-seek.',
      },
      {
        title: 'Verse 2: Dragonfly Race',
        sceneId: 'tadpole-2',
        text: 'Eight little tadpoles race a dragonfly’s wing, / Zooming past pebbles in a watery ring. / Flip-flop, wiggle-wop, look how fast they glide, / Surfing on a ripple down the mossy slide!',
      },
      {
        title: 'Verse 3: Chorus of Snails',
        sceneId: 'tadpole-3',
        text: 'Six clever tadpoles find a smooth flat stone, / Singing with snails in a bubbly tone. / Plip-plop, ribbit-bop, listen to the beat, / Even water beetles tap their six little feet!',
      },
      {
        title: 'Verse 4: Growing Little Legs',
        sceneId: 'tadpole-4',
        text: 'Four happy tadpoles sprout brand-new toes, / Hopping on a cattail where the clover grows! / Boing-boing, splash-splash, what a fun surprise, / Basking in the golden afternoon skies.',
      },
      {
        title: 'Verse 5: Lullaby Pond',
        sceneId: 'tadpole-5',
        text: 'Ten sleepy froglets tuck beneath a leaf, / Fireflies twirling like a glowing wreath. / Croak-croak, goodnight, whispers Lilypad Lane, / Tomorrow we will wiggle and splash again!',
      },
    ],
    quiz: [
      {
        question: 'Where do the ten tiny tadpoles live?',
        options: ['On Lilypad Lane', 'Inside a volcano', 'On top of a snowy mountain'],
        correctIndex: 0,
      },
      {
        question: 'What insect did the tadpoles race in Verse 2?',
        options: ['A dragonfly', 'A bumblebee', 'A grasshopper'],
        correctIndex: 0,
      },
      {
        question: 'Who tapped their six little feet to the music?',
        options: ['Water beetles', 'Fluffy rabbits', 'Goldfish'],
        correctIndex: 0,
      },
      {
        question: 'What did the tadpoles grow in Verse 4?',
        options: ['Feathery wings', 'Brand-new toes', 'Antlers'],
        correctIndex: 1,
      },
    ],
  },

  // =========================================================================
  // 4. SHORT STORY BOOKS
  // =========================================================================
  {
    id: 'barnaby-blanket-fort',
    title: "Barnaby Bear's Blanket Fort",
    category: 'Short Story Books',
    ageGroup: '6–8',
    type: 'story',
    starsReward: 6,
    coverTheme: 'from-butter-soft via-cream-warm to-babypink-soft',
    coverScene: 'barnaby-cover',
    author: 'Milo Birch',
    tagline: 'A rainy afternoon turns into the coziest castle indoors.',
    pages: [
      {
        title: 'Chapter 1: Raindrop Tap-Dance',
        sceneId: 'barnaby-1',
        text: 'Pitter-patter went the raindrops against Barnaby Bear’s round bedroom window. Barnaby sighed because his outdoor picnic was rained out. "What can we do inside?" he asked his little sister, Tilly.',
      },
      {
        title: 'Chapter 2: The Great Quilt Plan',
        sceneId: 'barnaby-2',
        text: 'Tilly’s eyes sparkled as she held up a giant lavender patchwork quilt. "Let’s build the tallest, softest Blanket Fort in Bearberry Woods!" Barnaby grinned and fetched two sturdy wooden chairs and fluffy sofa cushions.',
      },
      {
        title: 'Chapter 3: Lanterns & Stars',
        sceneId: 'barnaby-3',
        text: 'Together they draped the quilt like a dreamy canopy tent. Barnaby hung a string of paper moon-lanterns inside, turning the shadows into a warm golden glow.',
      },
      {
        title: 'Chapter 4: A Knock at the Pillow Door',
        sceneId: 'barnaby-4',
        text: 'Tap, tap! Fenn the Fox and Pip the Bunny peeked through the doorway with damp raincoats and big smiles. "Room for two soggy travelers?" asked Fenn. "Password is Cinnamon Muffin!" laughed Barnaby.',
      },
      {
        title: 'Chapter 5: Indoor Picnic Feast',
        sceneId: 'barnaby-5',
        text: 'Inside the fort, four friends sat on cozy pillows sharing warm honey-oat cookies, apple slices, and mugs of spiced cocoa. Rain tapped gently overhead like a soft drumbeat.',
      },
      {
        title: 'Chapter 6: Best Rainy Day',
        sceneId: 'barnaby-6',
        text: 'By evening, the clouds drifted away and a pale rainbow arched outside. Nobody wanted to leave the fort yet—because rainy days shared with friends are the coziest treasure of all.',
      },
    ],
    quiz: [
      {
        question: 'Why couldn’t Barnaby Bear have his outdoor picnic?',
        options: ['It started snowing', 'It was raining outside', 'He lost his basket'],
        correctIndex: 1,
      },
      {
        question: 'What did Tilly hold up to start building the fort?',
        options: ['A lavender patchwork quilt', 'A cardboard box', 'A green umbrella'],
        correctIndex: 0,
      },
      {
        question: 'What was the secret password to enter the fort?',
        options: ['Blueberry Pie', 'Cinnamon Muffin', 'Honey Biscuit'],
        correctIndex: 1,
      },
      {
        question: 'Who visited Barnaby and Tilly inside the fort?',
        options: ['Fenn the Fox and Pip the Bunny', 'Alfie the Alpaca', 'Zuzu the Zebra'],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'pip-firefly-lantern',
    title: 'Pip & the Lost Firefly Lantern',
    category: 'Short Story Books',
    ageGroup: '6–8',
    type: 'story',
    starsReward: 6,
    coverTheme: 'from-lavender-soft via-mint-soft to-butter-soft',
    coverScene: 'pip-cover',
    author: 'Hazel Reed',
    tagline: 'A brave little bunny helps a tiny lost glow-bug find its family.',
    pages: [
      {
        title: 'Chapter 1: Twilight in Whisper Woods',
        sceneId: 'pip-1',
        text: 'As dusk painted the sky lilac and peach, Pip the Bunny spotted a tiny amber blink tucked inside a fern leaf. It wasn’t a fallen star—it was Flick, a baby firefly whose lantern glow was flickering faintly!',
      },
      {
        title: 'Chapter 2: The Gust of Wind',
        sceneId: 'pip-2',
        text: '"A sudden breeze blew me away from Fireweed Meadow," sniffled Flick softly. Pip gently cupped his paws to shelter Flick from the cool evening air. "Don’t worry, I know the woodland paths by heart."',
      },
      {
        title: 'Chapter 3: Asking Ollie Owl',
        sceneId: 'pip-3',
        text: 'At the Old Oak Crossing, Pip called up to Ollie Owl perched on a mossy branch. Ollie blinked his big golden eyes and pointed toward the brook. "Follow the singing pebbles past the clover bridge!"',
      },
      {
        title: 'Chapter 4: Stepping-Stone Creek',
        sceneId: 'pip-4',
        text: 'Pip hopped carefully across three smooth stepping stones while Flick lit the way like a tiny pocket flashlight. Together, neither the dark nor the rushing brook felt scary at all.',
      },
      {
        title: 'Chapter 5: A Sky Full of Lights',
        sceneId: 'pip-5',
        text: 'Beyond the clover bridge, hundreds of fireflies swirled in golden loops over Fireweed Meadow! Flick’s lantern brightened to a joyful sunny gold as he zoomed up to meet his family.',
      },
      {
        title: 'Chapter 6: A Glowing Thank-You',
        sceneId: 'pip-6',
        text: 'Before Pip hopped home, twenty fireflies formed a sparkling heart in the air just above his ears. Pip smiled all the way back to his burrow, glowing with kindness inside.',
      },
    ],
    quiz: [
      {
        question: 'Where did Pip find Flick the baby firefly?',
        options: ['Tucked inside a fern leaf', 'Inside a hollow log', 'On top of a windmill'],
        correctIndex: 0,
      },
      {
        question: 'How did Flick get separated from Fireweed Meadow?',
        options: ['He chased a butterfly', 'A sudden gust of wind blew him away', 'He fell asleep on a boat'],
        correctIndex: 1,
      },
      {
        question: 'Who helped Pip with directions at Old Oak Crossing?',
        options: ['Barnaby Bear', 'Ollie Owl', 'Polly the Teapot'],
        correctIndex: 1,
      },
      {
        question: 'What shape did the fireflies make in the air to thank Pip?',
        options: ['A sparkling heart', 'A giant triangle', 'A square house'],
        correctIndex: 0,
      },
    ],
  },

  // =========================================================================
  // 5. ANIMATED STORY BOOKS
  // =========================================================================
  {
    id: 'bouncy-bean-clouds',
    title: "Bouncy Bean's Cloud-Hopping Day",
    category: 'Animated Story Books',
    ageGroup: '6–8',
    type: 'animated',
    starsReward: 7,
    coverTheme: 'from-mint-soft via-butter-soft to-babypink-soft',
    coverScene: 'bean-cover',
    author: 'Skye Clover',
    tagline: 'Watch little Bouncy Bean spring across puffy sky pillows!',
    pages: [
      {
        title: 'Scene 1: The Springy Sprout',
        sceneId: 'bean-1',
        text: 'Meet Bouncy Bean, the springiest little green seed in Sunnyside Garden! Every time the morning wind tickles his leaf hat, Bean springs higher than the garden fence—boing!',
      },
      {
        title: 'Scene 2: Up to Nimbus Nine',
        sceneId: 'bean-2',
        text: 'Today a playful breeze carried Bean straight up to the fluffy Nimbus Clouds! Each cloud felt like a giant marshmallow trampoline floating in the bright blue sky.',
      },
      {
        title: 'Scene 3: Racing Rainbow Bubbles',
        sceneId: 'bean-3',
        text: 'Bean bounced from a lavender cloud to a peach cloud, chasing shimmering soap bubbles blown by a cheerful sky-whale swimming gently past.',
      },
      {
        title: 'Scene 4: The Ticklish Thundercloud',
        sceneId: 'bean-4',
        text: 'A grumbly gray cloud tried to pout, so Bean bounced right onto its tummy and tickled it with his leaf! The cloud burst into giggles and sprinkled cool, sweet rainbow mist instead.',
      },
      {
        title: 'Scene 5: Parachute Leaf Landing',
        sceneId: 'bean-5',
        text: 'At sunset, Bean opened his leaf hat like a cozy parachute and floated gently back into his warm flowerbed—ready to grow a brand-new adventure tomorrow!',
      },
    ],
    quiz: [
      {
        question: 'What does Bouncy Bean wear on his head?',
        options: ['A leaf hat', 'A tin crown', 'A red cap'],
        correctIndex: 0,
      },
      {
        question: 'What did the clouds feel like to Bouncy Bean?',
        options: ['Cold ice cubes', 'Marshmallow trampolines', 'Hard rocks'],
        correctIndex: 1,
      },
      {
        question: 'Who blew shimmering soap bubbles in the sky?',
        options: ['A cheerful sky-whale', 'A purple elephant', 'A tiny beetle'],
        correctIndex: 0,
      },
      {
        question: 'How did Bean make the grumbly gray cloud happy?',
        options: ['By singing loud drums', 'By tickling it with his leaf', 'By giving it an umbrella'],
        correctIndex: 1,
      },
    ],
  },
  {
    id: 'captain-whiskers-boat',
    title: 'Captain Whiskers & the Paper Boat',
    category: 'Animated Story Books',
    ageGroup: '9–12',
    type: 'animated',
    starsReward: 7,
    coverTheme: 'from-lavender-soft via-cream-warm to-mint-soft',
    coverScene: 'whiskers-cover',
    author: 'Julian Tide',
    tagline: 'Sail across animated ripples with a brave ginger cat and his paper ship.',
    pages: [
      {
        title: 'Voyage 1: Folding the S.S. Buttercup',
        sceneId: 'whiskers-1',
        text: 'Captain Whiskers, a small ginger kitten with a striped neckerchief, folded a golden sheet of origami paper into the finest vessel on Pebble Cove: the S.S. Buttercup.',
      },
      {
        title: 'Voyage 2: Setting Sail at Dawn',
        sceneId: 'whiskers-2',
        text: 'With a cinnamon-stick mast and a dandelion-petal sail, the paper boat glided smoothly over turquoise ripples. A friendly seagull swooped overhead to cheer them onward.',
      },
      {
        title: 'Voyage 3: Message in a Bottle',
        sceneId: 'whiskers-3',
        text: 'Halfway across the cove, Whiskers spotted a corked glass bottle bobbing near a reed island. Inside was a tiny map drawn with blueberry ink pointing toward Starfish Bay!',
      },
      {
        title: 'Voyage 4: Navigating the Swirling Whirlpool',
        sceneId: 'whiskers-4',
        text: 'A playful river otter splashed nearby, creating swirling rings in the water. Captain Whiskers held steady at his twig rudder and steered smoothly around every frothy ripple.',
      },
      {
        title: 'Voyage 5: Starfish Bay Treasure',
        sceneId: 'whiskers-5',
        text: 'At Starfish Bay, the blueberry map led to a hollowed driftwood chest filled not with gold, but with sea-glass marbles that shone like captured sunbeams.',
      },
      {
        title: 'Voyage 6: Safe Harbor Glow',
        sceneId: 'whiskers-6',
        text: 'As harbor lanterns flickered along the pier, Captain Whiskers sailed home with a pocketful of glowing sea-glass and a heart full of ocean stories.',
      },
    ],
    quiz: [
      {
        question: 'What was the name of Captain Whiskers’ paper boat?',
        options: ['The S.S. Buttercup', 'The Golden Anchor', 'The Peppermint Ship'],
        correctIndex: 0,
      },
      {
        question: 'What was the boat’s sail made from?',
        options: ['A maple leaf', 'A dandelion petal', 'A silk ribbon'],
        correctIndex: 1,
      },
      {
        question: 'What ink was used to draw the map inside the bottle?',
        options: ['Charcoal ink', 'Blueberry ink', 'Strawberry ink'],
        correctIndex: 1,
      },
      {
        question: 'What treasure did Captain Whiskers find in the driftwood chest?',
        options: ['Sea-glass marbles', 'Chocolate coins', 'Silver spoons'],
        correctIndex: 0,
      },
    ],
  },

  // =========================================================================
  // 6. ENCHANTED FAIRY TALES
  // =========================================================================
  {
    id: 'princess-lyra-willow',
    title: 'Princess Lyra and the Whispering Willow',
    category: 'Enchanted Fairy Tales',
    ageGroup: '9–12',
    type: 'story',
    starsReward: 8,
    coverTheme: 'from-lavender-soft via-babypink-soft to-mint-soft',
    coverScene: 'lyra-cover',
    author: 'Elowen Hart',
    tagline: 'An original woodland kingdom tale of courage, music, and listening closely.',
    pages: [
      {
        title: 'Tale 1: The Silent Kingdom of Mossmere',
        sceneId: 'lyra-1',
        text: 'High in the misty hills of Mossmere stood a quiet stone castle covered in blooming lavender vines. Princess Lyra loved gardens more than crowns, and she carried a wooden flute wherever she walked.',
      },
      {
        title: 'Tale 2: The Silver Willow’s Sigh',
        sceneId: 'lyra-2',
        text: 'One autumn morning, the ancient Whispering Willow in the courtyard stopped rustling its silver leaves. Without its gentle song, the fountain froze still and the songbirds grew quiet.',
      },
      {
        title: 'Tale 3: Following the Dewdrop Clue',
        sceneId: 'lyra-3',
        text: 'Noticing pale blue dew shimmering on the willow’s roots, Lyra followed a winding mossy trail into the Whispering Glade, guided by a lantern-tailed fox.',
      },
      {
        title: 'Tale 4: The Tangled Moonstone Spring',
        sceneId: 'lyra-4',
        text: 'At the glade’s heart, fallen crystal branches blocked the Moonstone Spring that fed the willow’s roots. Lyra played three calm notes on her flute, asking the forest sprites for help.',
      },
      {
        title: 'Tale 5: Singing Together',
        sceneId: 'lyra-5',
        text: 'Tiny moss sprites tumbled out from hollowed acorns and helped Lyra lift each crystal branch aside. Clear spring water rushed singing down the pebbles toward Mossmere.',
      },
      {
        title: 'Tale 6: The Willow Awakens',
        sceneId: 'lyra-6',
        text: 'Silver leaves shimmered and chimed once more across the courtyard! From that day on, Princess Lyra knew true royalty means caring for every root, leaf, and neighbor.',
      },
    ],
    quiz: [
      {
        question: 'What musical instrument did Princess Lyra carry everywhere?',
        options: ['A golden harp', 'A wooden flute', 'A brass trumpet'],
        correctIndex: 1,
      },
      {
        question: 'What happened in Mossmere when the Whispering Willow stopped rustling?',
        options: ['The fountain froze still and songbirds grew quiet', 'Purple snow fell indoors', 'All the doors turned to jelly'],
        correctIndex: 0,
      },
      {
        question: 'What creature guided Lyra along the mossy trail?',
        options: ['A lantern-tailed fox', 'A talking swan', 'A silver badger'],
        correctIndex: 0,
      },
      {
        question: 'What was blocking the Moonstone Spring?',
        options: ['Giant boulders', 'Fallen crystal branches', 'A wooden dam'],
        correctIndex: 1,
      },
      {
        question: 'Who helped Princess Lyra lift the branches?',
        options: ['Tiny moss sprites', 'Royal knights', 'Clockwork owls'],
        correctIndex: 0,
      },
    ],
  },
  {
    id: 'starlight-baker-valley',
    title: 'The Starlight Baker of Moonpetal Valley',
    category: 'Enchanted Fairy Tales',
    ageGroup: '9–12',
    type: 'story',
    starsReward: 8,
    coverTheme: 'from-butter-soft via-lavender-soft to-babypink-soft',
    coverScene: 'baker-cover',
    author: 'Clara Sunbeam',
    tagline: 'Where warm croissants glow with stardust and kindness heals winter chills.',
    pages: [
      {
        title: 'Tale 1: The Bakery Under the Crescent Moon',
        sceneId: 'baker-1',
        text: 'In Moonpetal Valley, young baker Rowan opened his flour-dusted shutters only after twilight. With a pinch of cinnamon and a whisper of moonlight, his loaves rose fluffy as clouds.',
      },
      {
        title: 'Tale 2: The Frost-Bitten Festival',
        sceneId: 'baker-2',
        text: 'One December evening, an early frost swept across the valley, turning the lantern festival cold and gloomy. Villagers shivered in their wool scarves as the frost crept closer.',
      },
      {
        title: 'Tale 3: The Secret Recipe Book',
        sceneId: 'baker-3',
        text: 'Rowan opened his grandmother’s brass-clasped recipe book to a glowing page: "Sunbeam Brioche — bake with shared laughter, honey-clover butter, and fallen starlight."',
      },
      {
        title: 'Tale 4: Catching Shooting Sparks',
        sceneId: 'baker-4',
        text: 'Rowan climbed the bakery roof with a copper mixing bowl and caught three gentle golden sparks drifting from a passing meteor shower. They fizzed like warm lemon sherbet!',
      },
      {
        title: 'Tale 5: Warmth from the Brick Oven',
        sceneId: 'baker-5',
        text: 'Soon, golden waves of vanilla and toasted almond drifted down every cobblestone lane. One by one, villagers followed the delicious scent to Rowan’s glowing bakery window.',
      },
      {
        title: 'Tale 6: A Valley Aglow',
        sceneId: 'baker-6',
        text: 'Each warm Sunbeam Brioche melted the frost right off people’s mittens and lit their cheeks like lanterns. Moonpetal Valley celebrated beneath the stars until dawn.',
      },
    ],
    quiz: [
      {
        question: 'When did Rowan open his bakery shutters in Moonpetal Valley?',
        options: ['At high noon', 'Only after twilight', 'Before sunrise'],
        correctIndex: 1,
      },
      {
        question: 'What problem threatened the valley’s lantern festival?',
        options: ['An early frost made it cold and gloomy', 'A flood washed away the bridge', 'Giant bees ate the honey'],
        correctIndex: 0,
      },
      {
        question: 'What was the special recipe called in his grandmother’s book?',
        options: ['Moonbeam Pie', 'Sunbeam Brioche', 'Comet Pretzels'],
        correctIndex: 1,
      },
      {
        question: 'What did Rowan use on the roof to catch golden shooting sparks?',
        options: ['A copper mixing bowl', 'A butterfly net', 'A silver bucket'],
        correctIndex: 0,
      },
      {
        question: 'What happened when villagers ate the warm brioche?',
        options: ['They floated into the air', 'It melted the frost and lit their cheeks like lanterns', 'They fell fast asleep'],
        correctIndex: 1,
      },
    ],
  },
];
