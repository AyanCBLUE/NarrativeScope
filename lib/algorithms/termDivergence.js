import { jaccard, tokenize } from "../news/relevance"

export function getSourceTokens(articles = []) {
    if (!Array.isArray(articles) || articles.length === 0) return [];
    return tokenize (
        articles.map(article => `${article.title} ${article.description}`).join(" ")
    )
} 

// word → frequency ratio across this source's articles
function computeTF(tokens= []) {
    const totalWords = tokens.length;
    if (totalWords === 0) return {}

    const counts = new Map()
    for (const word of tokens) {
        counts.set(word, (counts.get(word) || 0) + 1);
    }

    const tf = {}
    for (const [word, count] of counts) {
        tf[word] = count / totalWords;
    }

    return tf
}

// rarity score — high if word appears in few sources
function computeIDF(allDocsTokens, allUniqueTerms) {
    const N = allDocsTokens.length; 
    const docSets = allDocsTokens.map(tokens => new Set(tokens))
    const idfScores = {};

    for (const word of allUniqueTerms) {
        let countOccurance = 0;
        for (const docSet of docSets) { // docSets over .include() - O(1) vs O(n) per lookup    
            if (docSet.has(word)) {
                countOccurance++;
            }
        } 
    idfScores[word] = Math.log(N / countOccurance) + 1; // +1 prevents zero-weighting common terms
    }
    return idfScores;
}

// top n words by TF×IDF = vocabulary fingerprint for this source
function getFingerprint(tokens, globalIDF, n = 20) {
    const tf = computeTF(tokens)
    return Object.entries(tf)
        .map(([word, freq]) => ({ word, score: freq * (globalIDF[word] || 1) })) 
        .sort((a, b) => (b.score - a.score))
        .slice(0, n)
        .map(e => e.word)
}


// Main entry point for Narrative Divergence analysis.
// Uses Pairwise Jaccard similarity over TF-IDF fingerprints.
export default function calculateTermDivergence(sources) {
    if(sources.length < 2) return 0

    // build token arrays + unique terms without .flat() memory spike
    const allDocsTokens = []
    const allUniqueTerms = new Set()

    for (const s of sources) {
        const tokens = getSourceTokens(s.articles)
        allDocsTokens.push(tokens)
        for (const t of tokens) {
            allUniqueTerms.add(t)
        }
    }

    const globalIDF = computeIDF(allDocsTokens, allUniqueTerms)
    const fingerprintSets = allDocsTokens.map(tokens => 
        new Set(getFingerprint(tokens, globalIDF))
    )

    let totalOverlap = 0
    let pairCount = 0
    for (let i = 0; i < fingerprintSets.length; i++){
        for (let j = i+1; j < fingerprintSets.length; j++){
            totalOverlap += jaccard(fingerprintSets[i], fingerprintSets[j])
            pairCount++;
        }
    }

    const avgOverlap = pairCount > 0 ? totalOverlap/pairCount : 0
    return parseFloat((1 - avgOverlap).toFixed(3))
}