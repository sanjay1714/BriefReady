import fs from 'node:fs'
let h=fs.readFileSync('dist/index.html','utf8')
h=h.replace(/<link [^>]*href="(.*?)"[^>]*>/,(_,p)=>'<style>'+fs.readFileSync('dist'+p,'utf8')+'</style>').replace(/<script [^>]*src="(.*?)"[^>]*><\/script>/,(_,p)=>'<script type="module">'+fs.readFileSync('dist'+p,'utf8').replaceAll('</script','<\\/script')+'</script>')
fs.writeFileSync('BriefReady.html',h)
