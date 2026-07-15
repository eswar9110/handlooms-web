// Centralized media references — all verified working Pexels assets.
// Images use Pexels' dynamic resize params; videos are direct .mp4 files.

const img = (id: number, w = 1600, q = 'compress') =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=${q}&cs=tinysrgb&w=${w}`;

export const media = {
  // Hero background video — Indian textile worker operating loom (4K)
  heroVideo: 'https://videos.pexels.com/video-files/31370996/13386601_3840_2160_50fps.mp4',
  heroVideoAlt: 'https://videos.pexels.com/video-files/20168290/20168290-hd_1920_1080_25fps.mp4',
  // Showcase video — weaving textile by hand (1080p)
  showcaseVideo: 'https://videos.pexels.com/video-files/4174490/4174490-hd_1920_1080_30fps.mp4',
  showcaseVideoAlt: 'https://videos.pexels.com/video-files/35362469/14982764_1080_1920_60fps.mp4',

  // Hero / storytelling
  heroPoster: img(14695808, 1920),
  weaveLoom: img(14695808, 1600),
  weaverPortrait: img(17777833, 1200),
  weaverHands: img(4422245, 1400),
  weaverWoman: img(7205807, 1200),
  handloomBD: img(35195886, 1400),

  // Sarees / models
  sareePink: img(35108811, 1400),
  sareePink2: img(35108820, 1400),
  sareeElegant: img(35354231, 1400),
  sareeIndoor: img(28943676, 1200),

  // Textiles / patterns
  textileJaipur: img(32095897, 1400),
  textileEmbroidery: img(23749436, 1200),
  textileMarket: img(16651103, 1400),
  textileFolds: img(18097576, 1200),
  fabricSwirl: img(31759442, 1200),
  fabricIkat: img(36557623, 1200),
  fabricPattern: img(4566670, 1200),
  fabricStriped: img(6725484, 1200),
  fabricThreads: img(6466703, 1200),
  fabricDye: img(5990614, 1200),
  fabricLoom: img(7679720, 1200),

  // Avatars (portraits)
  avatar1: img(4386370, 200),
};

export const heroHeadline = ['Woven by Hand.', 'Crafted for Generations.'];
