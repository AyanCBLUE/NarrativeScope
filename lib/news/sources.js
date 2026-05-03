export const STOPWORDS = new Set([
  'the','a','an','is','are','was','were','be','been','being',
  'have','has','had','do','does','did','will','would','could',
  'should','may','might','shall','can','in','on','at','to',
  'for','of','and','or','but','not','with','by','from','that',
  'this','it','its','he','she','they','we','you','i','as','so',
  'says','said','also','about','into','after','before','over',
  'its','our','their','your','my','his','her','up','out','if',
  'than','then','there','when','where','which','who','how','all',
  'been','no','more','new','one','two','three','get','got','us',
])

export const SOURCES = [

  // ─── INDIA — NATIONAL ───────────────────────────────────────

  { name: 'NDTV',                  url: 'https://feeds.feedburner.com/ndtvnews-top-stories' },
  { name: 'NDTV India',            url: 'https://feeds.feedburner.com/ndtvnews-india-news' },
  { name: 'The Hindu',             url: 'https://www.thehindu.com/feeder/default.rss' },
  { name: 'The Hindu National',    url: 'https://www.thehindu.com/news/national/feeder/default.rss' },
  { name: 'Times of India',        url: 'https://timesofindia.indiatimes.com/rssfeedstopstories.cms' },
  { name: 'TOI India',             url: 'https://timesofindia.indiatimes.com/rssfeeds/296589292.cms' },
  { name: 'TOI World',             url: 'https://timesofindia.indiatimes.com/rssfeeds/296589292.cms' },
  { name: 'Indian Express',        url: 'https://indianexpress.com/feed/' },
  { name: 'Indian Express India',  url: 'https://indianexpress.com/section/india/feed/' },
  { name: 'Hindustan Times',       url: 'https://www.hindustantimes.com/feeds/rss/india-news/rssfeed.xml' },
  { name: 'HT World',              url: 'https://www.hindustantimes.com/feeds/rss/world-news/rssfeed.xml' },
  { name: 'The Wire',              url: 'https://thewire.in/feed' },
  { name: 'Scroll',                url: 'https://scroll.in/feed' },
  { name: 'The Print',             url: 'https://theprint.in/feed/' },
  { name: 'News18 India',          url: 'https://www.news18.com/rss/india.xml' },
  { name: 'News18 World',          url: 'https://www.news18.com/rss/world.xml' },
  { name: 'Firstpost India',       url: 'https://www.firstpost.com/rss/india.xml' },
  { name: 'Firstpost World',       url: 'https://www.firstpost.com/rss/world.xml' },
  { name: 'LiveMint',              url: 'https://www.livemint.com/rss/news' },
  { name: 'Tribune India',         url: 'https://www.tribuneindia.com/rss/feed' },
  { name: 'Republic World',        url: 'https://www.republicworld.com/rss/india-news.xml' },
  { name: 'Business Standard',     url: 'https://www.business-standard.com/rss/home_page_top_stories.rss' },
  { name: 'Economic Times',        url: 'https://economictimes.indiatimes.com/rssfeedstopstories.cms' },
  { name: 'Financial Express',     url: 'https://www.financialexpress.com/feed/' },
  { name: 'DNA India',             url: 'https://www.dnaindia.com/feeds/india.xml' },
  { name: 'India Today',           url: 'https://www.indiatoday.in/rss/home' },
  { name: 'WION',                  url: 'https://www.wionews.com/feeds/rss/world.xml' },
  { name: 'The Quint',             url: 'https://www.thequint.com/feed' },
  { name: 'Zee News',              url: 'https://zeenews.india.com/rss/india-national-news.xml' },
  { name: 'Zee News World',        url: 'https://zeenews.india.com/rss/world-news.xml' },
  { name: 'Deccan Herald',         url: 'https://www.deccanherald.com/rss-feeds/top-news.rss' },
  { name: 'Outlook India',         url: 'https://www.outlookindia.com/feed' },
  { name: 'Telegraph India',       url: 'https://www.telegraphindia.com/feed' },
  { name: 'ANI News',              url: 'https://aninews.in/rss/ANInewsrss.xml' },
  { name: 'New Indian Express',    url: 'https://www.newindianexpress.com/feed/rss/' },
  { name: 'Deccan Chronicle',      url: 'https://www.deccanchronicle.com/rss_feed/' },
  { name: 'Moneycontrol',          url: 'https://www.moneycontrol.com/rss/news.xml' },
  { name: 'Hindu BusinessLine',    url: 'https://www.thehindubusinessline.com/feeder/default.rss' },
  { name: 'NDTV Profit',           url: 'https://feeds.feedburner.com/ndtvprofit-latest' },
  { name: 'The Caravan',           url: 'https://caravanmagazine.in/feed' },
  { name: 'National Herald',       url: 'https://www.nationalheraldindia.com/feed' },
  { name: 'Free Press Journal',    url: 'https://www.freepressjournal.in/feed' },
  { name: 'Hans India',            url: 'https://www.thehansindia.com/feed' },
  { name: 'Millennium Post',       url: 'https://www.millenniumpost.in/feed' },
  { name: 'The Statesman',         url: 'https://www.thestatesman.com/feed' },
  { name: 'Asian Age',             url: 'https://www.asianage.com/feed' },
  { name: 'Mid Day',               url: 'https://www.mid-day.com/rss/mid-day.xml' },

  // ─── INDIA — REGIONAL ENGLISH ────────────────────────────────

  { name: 'Bangalore Mirror',      url: 'https://bangaloremirror.indiatimes.com/rssfeeds/1791920481.cms' },
  { name: 'Mumbai Mirror',         url: 'https://mumbaimirror.indiatimes.com/rssfeeds/1489731871.cms' },
  { name: 'Pune Mirror',           url: 'https://punemirror.indiatimes.com/rssfeeds/1751393420.cms' },
  { name: 'Ahmedabad Mirror',      url: 'https://ahmedabadmirror.indiatimes.com/rssfeeds/1872096174.cms' },
  { name: 'Mathrubhumi English',   url: 'https://english.mathrubhumi.com/rss-feeds' },
  { name: 'The News Minute',       url: 'https://www.thenewsminute.com/feed' },
  { name: 'Newslaundry',           url: 'https://www.newslaundry.com/feed' },

  // ─── INTERNATIONAL — UK ──────────────────────────────────────

  { name: 'BBC World',             url: 'https://feeds.bbci.co.uk/news/world/rss.xml' },
  { name: 'BBC India',             url: 'https://feeds.bbci.co.uk/news/world/asia/india/rss.xml' },
  { name: 'BBC Asia',              url: 'https://feeds.bbci.co.uk/news/world/asia/rss.xml' },
  { name: 'The Guardian World',    url: 'https://www.theguardian.com/world/rss' },
  { name: 'The Guardian UK',       url: 'https://www.theguardian.com/uk/rss' },
  { name: 'The Independent',       url: 'https://www.independent.co.uk/news/rss' },
  { name: 'Sky News World',        url: 'https://feeds.skynews.com/feeds/rss/world.xml' },
  { name: 'Sky News UK',           url: 'https://feeds.skynews.com/feeds/rss/uk.xml' },

  // ─── INTERNATIONAL — USA ─────────────────────────────────────

  { name: 'CNN World',             url: 'http://rss.cnn.com/rss/edition_world.rss' },
  { name: 'CNN Top Stories',       url: 'http://rss.cnn.com/rss/edition.rss' },
  { name: 'Fox News World',        url: 'https://feeds.foxnews.com/foxnews/world' },
  { name: 'NPR News',              url: 'https://feeds.npr.org/1001/rss.xml' },
  { name: 'NPR World',             url: 'https://feeds.npr.org/1004/rss.xml' },
  { name: 'NY Times World',        url: 'https://rss.nytimes.com/services/xml/rss/nyt/World.xml' },
  { name: 'Washington Post World', url: 'https://feeds.washingtonpost.com/rss/world' },
  { name: 'USA Today',             url: 'https://rssfeeds.usatoday.com/usatoday-NewsTopStories' },
  { name: 'VOA News',              url: 'https://www.voanews.com/api/epiqegynmpogm' },
  { name: 'The Atlantic',          url: 'https://www.theatlantic.com/feed/all/' },
  { name: 'Politico',              url: 'https://www.politico.com/rss/politicopicks.xml' },

  // ─── INTERNATIONAL — MIDDLE EAST ─────────────────────────────

  { name: 'Al Jazeera',            url: 'https://www.aljazeera.com/xml/rss/all.xml' },
  { name: 'Arab News',             url: 'https://www.arabnews.com/feed' },
  { name: 'Gulf News',             url: 'https://gulfnews.com/rss' },
  { name: 'Times of Israel',       url: 'https://www.timesofisrael.com/feed/' },
  { name: 'Middle East Eye',       url: 'https://www.middleeasteye.net/rss' },
  { name: 'Daily Sabah',           url: 'https://www.dailysabah.com/rss' },

  // ─── INTERNATIONAL — EUROPE ──────────────────────────────────

  { name: 'Deutsche Welle',        url: 'https://rss.dw.com/rdf/rss-en-all' },
  { name: 'DW Asia',               url: 'https://rss.dw.com/rdf/rss-en-asia' },
  { name: 'France 24',             url: 'https://www.france24.com/en/rss' },
  { name: 'Euronews',              url: 'https://feeds.feedburner.com/euronews/en/news' },
  { name: 'RFI English',           url: 'https://www.rfi.fr/en/rss' },
  { name: 'RT News',               url: 'https://www.rt.com/rss/news/' },
  { name: 'Sputnik World',         url: 'https://sputnikglobe.com/export/rss2/world/index.xml' },

  // ─── INTERNATIONAL — ASIA PACIFIC ────────────────────────────

  { name: 'South China Morning Post', url: 'https://www.scmp.com/rss/91/feed' },
  { name: 'Japan Times',           url: 'https://www.japantimes.co.jp/feed/' },
  { name: 'Straits Times',         url: 'https://www.straitstimes.com/news/asia/rss.xml' },
  { name: 'Channel News Asia',     url: 'https://www.channelnewsasia.com/rss/8395986' },
  { name: 'ABC Australia',         url: 'https://www.abc.net.au/news/feed/51120/rss.xml' },
  { name: 'Global Times',          url: 'https://www.globaltimes.cn/rss/outbrain.xml' },
  { name: 'The Diplomat',          url: 'https://thediplomat.com/feed/' },
  { name: 'Asia Times',            url: 'https://asiatimes.com/feed/' },

  // ─── INTERNATIONAL — SOUTH ASIA ──────────────────────────────

  { name: 'Dawn Pakistan',         url: 'https://www.dawn.com/feeds/home' },
  { name: 'Dawn World',            url: 'https://www.dawn.com/feeds/1383714' },
  { name: 'Geo News',              url: 'https://www.geo.tv/rss/1' },
  { name: 'Daily Star Bangladesh', url: 'https://www.thedailystar.net/feed' },
  { name: 'Colombo Gazette',       url: 'https://colombogazette.com/feed/' },
  { name: 'Kathmandu Post',        url: 'https://kathmandupost.com/rss' },

  // ─── INTERNATIONAL — AFRICA ──────────────────────────────────

  { name: 'AllAfrica',             url: 'https://allafrica.com/tools/headlines/rdf/latest/headlines.rdf' },
  { name: 'The East African',      url: 'https://www.theeastafrican.co.ke/tea/rss' },

]