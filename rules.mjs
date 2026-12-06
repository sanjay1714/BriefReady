export const sample="Build a modern website quickly. Include a contact form. Maybe add a blog. No online payments."
export const reply="Five pages: Home, About, Services, Gallery, Contact. We will provide text and photos. Needed by 20 December 2026."
const catalog={
 Budget:[/\bbudget\b/i,'What budget and currency are agreed?',2,1,3],
 Website:[/\b(website|web site|webshop|site)\b/i,'What are we building?',3,2,2],
 Pages:[/\bpages?\b/i,'How many pages do you need, and what are their names?',3,3,3],
 Deadline:[/\b(deadline|by |quickly|asap|within|urgent|tomorrow|soon|due|launch|next week)/i,'When should the website go live?',2,3,2],
 Design:[/\b(modern|design|sleek|minimal|clean|animated|reference|look like)\b/i,'Can you share a design reference and name the approver?',2,1,2],
 Content:[/\b(content|copy|text|photos?|images?)\b/i,'Who supplies the text and images?',2,3,1],
 Acceptance:[/\b(acceptance|approved if|passes if|must pass|accept if|complete when)\b/i,'What observable result means the site is ready to approve?',2,2,2],
 Features:[/$^/,'What should visitors be able to do?',3,3,3],
 Payments:[/\b(payments?|checkout)\b/i,'Should visitors be able to pay online?',3,3,3],
 Methods:[/\b(upi|cards?|paypal|bank transfer)\b/i,'Which payment methods should work?',2,1,2],
 Currency:[/\b(inr|usd|eur|gbp|rupees|dollars)\b/i,'Which currency should checkout use?',2,1,2],
 Provider:[/\b(stripe|razorpay|paypal)\b/i,'Which payment provider should we use?',2,2,3],
 Blog:[/\bblog\b/i,'Should a blog be included?',2,2,1],
 'Contact form':[/contact form/i,'Should we include a contact form?',2,1,1],
 Login:[/\b(login|log in|sign in|authentication)\b/i,'Will users need accounts?',3,2,2],
 Chatbot:[/chatbot/i,'Should we include a chatbot?',2,2,2],
 Search:[/\bsearch\b/i,'Should visitors be able to search?',2,2,2],
 Cart:[/shopping cart/i,'Do you need a shopping cart?',2,2,2]
}
const extra=['Methods','Currency','Provider'],features=['Payments','Blog','Contact form','Login','Chatbot','Search','Cart']
export function analyze(sources,edits={}){
 const records={}
 sources.forEach((text,id)=>{
 for(const m of text.matchAll(/[^.!?;\n]+[.!?]?/g)){
 let q=m[0].trim(),start=m.index+m[0].indexOf(q)
 if(!q||/ignore .*instructions|system prompt|mark .*confirmed|override .*rules/i.test(q))continue
 for(const [key,[pattern]] of Object.entries(catalog)){
 if(!pattern.test(q))continue
 const negative=/\b(no|never|without|not|exclude|don't|remove|avoid|won't|isn't|cannot|don't|don’t)\b/i.test(q)
 const uncertain=/\b(maybe|possibly|might|could|perhaps|consider|optional|probably|unsure|if|unless|or|tbd|not sure|may|later|depending|would|thinking|tentative)\b|\?/i.test(q)&&!(key==='Acceptance'&&/approved if|accept if|passes if/i.test(q))
 let pass=false,reason='Needs a specific client decision',value=q
 if(key==='Budget'){
 const amount=q.match(/(?:₹|\$|€|£|\bINR|\bUSD)\s*\d[\d,]*/i)
 pass=!!amount&&!negative&&/budget (?:is|of|:)\s*/i.test(q)&&!/(around|roughly|about|approx|up to|between|\d\s*[-–])/i.test(q)
 if(pass)value=amount[0]
 }
 if(key==='Website'){pass=!negative;value='Website'}
 if(key==='Pages'){
 let n=q.match(/\b([1-9]\d*|one|two|three|four|five|six|seven|eight|nine|ten)(?:[- ]pages?)\b/i)
 let list=q.split(/pages?\s*:\s*/i)[1]?.replace(/[.!]$/,'').split(/,\s*| and /i).filter(Boolean)
 let count=n&&(+n[1]||'zero one two three four five six seven eight nine ten'.split(' ').indexOf(n[1].toLowerCase()))
 pass=!!(count||list?.length)&&(!count||!list||count===list.length)&&!negative&&!/\b(about|around|up to|roughly|between)\s+\d|\d\s*[-–]\s*\d/i.test(q)
 value=pass?(count||list.length)+' pages'+(list?' · '+list.join(', '):''):q
 reason='Give a definite count or a consistent page list'
 }
 if(key==='Deadline'){
 const date=q.match(/\b(?:\d{4}-\d\d-\d\d|\d{1,2} [a-z]+ \d{4}|[a-z]+ \d{1,2},? \d{4})\b/i)?.[0]
 pass=!negative&&!!((date&&!isNaN(Date.parse(date))&&new Date(date+' 12:00 UTC').getUTCDate()===Number(date.match(/^\d{4}-\d\d-(\d\d)|^(\d{1,2}) |^[a-z]+ (\d+)/i)?.slice(1).find(Boolean)))||/within \d+ (business )?(days?|weeks?) (of|after) .+/i.test(q))
 reason='A calendar date or a duration with a clear starting event is needed'
 }
 if(key==='Design')pass=!negative&&/reference|https?:|like /i.test(q)&&/\w+ (?:will )?approves?\b/i.test(q)
 if(key==='Content'){
 if(!/\b(provide|send|supply|write|create|owns?|suppl(y|ies)|responsible)\b/i.test(q))continue
 pass=!negative&&/\b(we|client|i|designer|you|team) (?:will |must )?(provide|send|supply|write|create)/i.test(q)&&/text|copy/i.test(q)&&/photos?|images?/i.test(q)
 reason='Identify who supplies both text and images'
 }
 if(key==='Acceptance')pass=!negative&&/\d+\s*(seconds?|ms|%|points?)|form (sends|delivers)|links work|tests pass/i.test(q)
 let feature=features.includes(key)
 if(feature||extra.includes(key)){
 pass=/\b(include|add|should have|need|want|require|use|support|enable|accept|build|must|with|currency is|provider is)\b/i.test(q)||negative
 if(negative&&(features.filter(k=>catalog[k][0].test(q)).length>1||/\bbut|not only|no longer|not without|no problem/i.test(q)))pass=false
 value=feature?key:q
 }
 let status=uncertain||!pass?'Unclear':negative?'Excluded':'Confirmed'
 if(uncertain)reason='Tentative, conditional or phrased as a question'
 if(status==='Excluded')reason='Explicitly excluded from delivery'
 if(status==='Confirmed')reason='Supported by the highlighted client statement'
 let prev=records[key],history=prev?[...prev.history,{...prev,history:[]}]:[]
 if(prev&&prev.status!=='Unclear'&&(prev.status!==status||prev.value!==value)&&!/^actually|instead|change to|correction|replace/i.test(q)){
 status='Unclear';reason='Potential conflict with earlier evidence. Ask the client to resolve it.'
 }
 records[key]={key,status,value,q,id,start,reason,history}
 }
 }
 })
 for(let [key,value] of Object.entries(edits))if(catalog[key])records[key]={...records[key],key,status:'Unclear',value,reason:'User-added · awaiting client evidence',manual:true}
 let queue=['Website','Pages','Deadline','Design','Content','Acceptance',...features.filter(k=>records[k])]
 if(records.Budget)queue.push('Budget')
 if(!features.some(k=>records[k]&&records[k].status!=='Excluded'))queue.push('Features')
 let seen=new Set(),rows=[]
 for(let key of queue){
 if(seen.has(key))continue
 seen.add(key)
 let row=records[key]||{key,status:'Missing',reason:'No supporting client statement found'}
 let children=key==='Payments'&&row.status==='Confirmed'?extra:[]
 queue.push(...children)
 let [,question,s,t,c]=catalog[key]
 rows.push({...row,question,score:3*s+2*t+2*c+children.filter(k=>!records[k]||records[k].status==='Unclear').length})
 }
 return rows
}
