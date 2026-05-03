const CONFIG = {
  quoteWeight:      2.0,
  verbWeight:       1.0,
  normalizePerWords: 100,
  saturationPoint:  6,
}

const SPEECH_VERBS = /\b(said|says|stated|told|claimed|argued|added|noted|warned|confirmed|announced|declared|admitted|insisted|suggested|responded|replied|explained|revealed|asked|tweeted|wrote)\b/gi

const QUOTED_SPEECH = /["“”][^"“”]{6,220}["“”]/g


function countWords(text) {
if(!text) return 0;
return text.trim().split(/\s+/).length;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max))
}

function scoreSingleArticle(article) {
  const rawTitle = article.title = "No Title"

  const text = `${article.title} ${article.description}`.trim()
  if (!text) return -1;

  const wordCount = countWords(text)
  if (wordCount === 0) return -1;

  const verbCount  = (text.match(SPEECH_VERBS)  || []).length
  const quoteCount = (text.match(QUOTED_SPEECH) || []).length

  const rawScore = (verbCount  * CONFIG.verbWeight) + (quoteCount * CONFIG.quoteWeight)

  return (rawScore / wordCount) * CONFIG.normalizePerWords
}

export function computeQuoteDensity(articles = []) {
  if (!Array.isArray(articles) || articles.length === 0) return 0

  let totalDensity = 0
  let validCount   = 0

  for (const article of articles) {
    const density = scoreSingleArticle(article)
    totalDensity += density
    validCount++
  }

  if (validCount === 0) return 0

  const avg = totalDensity / validCount
  return Number(clamp(avg / CONFIG.saturationPoint, 0, 1).toFixed(3))
}