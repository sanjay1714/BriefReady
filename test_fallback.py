from test_server import *
class Fallback(Tests):
 def test_consent(self):
    fail=httpx.Response(400,request=httpx.Request('POST','https://example.com'),text='user location is not supported')
    ok=httpx.Response(200,request=httpx.Request('POST','https://example.com'),json={'choices':[{'message':{'content':'{"items":[{"quote":"modern","question":"Which style?"},{"quote":"invented","question":"Should we?"}]}'}}]})
    with patch.dict('os.environ',{},clear=True),patch.object(server,'key','test'),patch.object(server,'groq','test'),patch('httpx.AsyncClient.post',new=AsyncMock(side_effect=[fail,fail,ok])) as m:
        self.assertEqual(self.c.post('/api/analyze',json={'sources':['modern']}).status_code,400)
        self.assertEqual(m.call_count,1)
        r=self.c.post('/api/clarify',json={'sources':['modern'],'allow_groq':True}).json()
        self.assertEqual((r['provider'],len(r['items'])),('Groq',1))
import httpx
if __name__=='__main__':unittest.main()
