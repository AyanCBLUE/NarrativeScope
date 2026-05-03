import { XMLParser } from 'fast-xml-parser'
import { SOURCES } from './sources'
import { tokenize, scoreArticle } from './relevance'

function extractFeedItems(parsed) {
  let items = null;
  if (parsed?.rss?.channel?.item)   items = parsed.rss.channel.item;
  else if (parsed?.feed?.entry)          items = parsed.feed.entry;
  else if (parsed?.['rdf:RDF']?.item)    items = parsed['rdf:RDF'].item;
  if(!items) return null;

  return Array.isArray(items)? items : [items];
}

function normalizeItem(item) {
  return {
    title: typeof item.title === 'string' ? item.title.trim() : '',
    description:
      typeof item.description === 'string' ? item.description.trim() :
      typeof item.summary === 'string' ? item.summary.trim() :
      '',
    link:
      typeof item.link === 'string' ? item.link.trim() :
      typeof item.link?.href === 'string' ? item.link.href.trim() :
      '',
    pubDate:
      typeof item.pubDate === 'string' ? item.pubDate.trim() :
      typeof item.published === 'string' ? item.published.trim() :
      typeof item.updated === 'string' ? item.updated.trim() :
      ''
  }
}

async function fetchOneSource(source, queryTokens, parser){
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 5000)
  try {
    const res = await fetch(source.url, {signal: controller.signal});
    if(!res.ok) return null;

    const xml = await res.text();
    const parsed = parser.parse(xml);

    const items = extractFeedItems(parsed);
    if(!items) return null;

    const scored = items
    .map(normalizeItem)
    .map(item => ({item, score: scoreArticle(item, queryTokens)}))
    .filter(({score}) => score!==null)
    .sort((a,b) => b.score - a.score)
    if(scored.length === 0) return null;

    return {
      source: source.name,
      relevanceScore: scored[0].score,
      articles: scored.slice(0,3).map(({item}) => (item)) 
    }
  } catch (err) {
    console.error(`${source.name} failed:`, err.message);
    return null
  } finally {
    clearTimeout(timeout)
  }
}

export default async function fetchNews(topic){
  const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '' })
  const queryTokens = tokenize(topic)
  if(queryTokens.length === 0) return []

  const settled = await Promise.allSettled(
    SOURCES.map(source => fetchOneSource(source, queryTokens, parser))
  )

  return settled
  .filter(result => result.status === "fulfilled" && result.value !== null)
  .map(result => result.value)
  .sort((a, b) => b.relevanceScore - a.relevanceScore)
}

