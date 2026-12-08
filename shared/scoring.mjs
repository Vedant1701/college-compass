export function weightedScore(factors, weights, threshold=.7) {
  const total=Object.values(weights).reduce((a,b)=>a+b,0);
  if (!total) return {score:null,coverage:0,missing:Object.keys(weights)};
  let sum=0, available=0;const missing=[];
  for (const [key,w] of Object.entries(weights)) {
    const value=factors[key];
    if (typeof value==='number' && Number.isFinite(value) && value>=0 && value<=100) {sum+=value*w;available+=w;} else missing.push(key);
  }
  return {score:available/total>=threshold?Math.round(sum/available):null,coverage:Math.round(available/total*100),missing};
}
export const marketWeights={demand:30,growth:25,pay:20,breadth:15,transferability:10};
export const collegeWeights={outcomes:25,faculty:20,reviews:15,affordability:15,facilities:10,events:10,location:5};
export const juniorWeights={progression:30,faculty:25,reviews:15,affordability:15,facilities:10,events:5};
export function matchCareer(career,prefs) {
  const selected=prefs.interests||[];
  const interest=selected.length?100*selected.filter(t=>career.tags.includes(t)).length/selected.length:null;
  const stream=prefs.stream? (career.pathways.includes(prefs.stream)?100:0):null;
  const duration=prefs.years? (career.years<=Number(prefs.years)?100:Math.max(0,100-(career.years-Number(prefs.years))*25)):null;
  const environment=prefs.environment?(career.environment===prefs.environment?100:35):null;
  // Demo market values are explicitly excluded from personal matching.
  const result=weightedScore({interest,stream,duration,environment},{interest:45,stream:25,duration:20,environment:10},.25);
  return {...result,reasons:[interest!==null?`${Math.round(interest)}% of selected interests overlap`:null,stream===100?'Preferred pathway is listed':stream===0?'Explore alternative prerequisites':null,duration===100?'Within preferred study duration':null,environment===100?'Work environment matches':null].filter(Boolean)};
}
export function smoothedRating(mean,count,prior=3.8,strength=10){return count>0?(count*mean+strength*prior)/(count+strength):null;}
