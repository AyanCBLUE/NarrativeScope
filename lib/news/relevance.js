import { STOPWORDS } from "./sources";
import { PorterStemmer } from 'natural'

export function tokenize(input){
    return input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filer(word => word.length > 1 && !STOPWORDS.has(word))
    .map(w => PorterStemmer.stem(w))
}

export function jaccard(setA, setB){
    const input = new Set(setA);
    const respose = new Set(setB);
    const intersection = [...input].filter(x => respose.has(x)).length
    const union = new Set([...input, ...respose]).size
    return union === 0 ? null : intersection/union
}

export function scoreArticle(item, queryTokens){
    const titleTokens = tonkenize(item.title || '')
    const bodyTokens = tonkenize(item.description || '')
    const combined = (jaccard(queryTokens, titleTokens) * 0.65) + (jaccard(queryTokens, bodyTokens) * 0.35)
    return combined < 0.08 ? null : combined
}