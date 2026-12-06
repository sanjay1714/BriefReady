import unittest
from unittest.mock import patch,AsyncMock,Mock
from fastapi.testclient import TestClient
import server
class Tests(unittest.TestCase):
 def setUp(self):
    self.c=TestClient(server.app)
    server.recent.clear()
 def test_missing(self):
    with patch.object(server,'key',None):
        self.assertEqual(self.c.post('/api/analyze',json={'sources':['hello']}).status_code,503)
 def test_validation(self):
    body={'sources':['five pages'],'items':[{'quote':q,'question':'Which pages?'} for q in ['five pages','six pages']]}
    self.assertEqual(len(self.c.post('/api/validate',json=body).json()['items']),1)
 def test_retry(self):
    def result(t):
        r=Mock()
        r.json.return_value={'candidates':[{'content':{'parts':[{'text':t}]}}]}
        return r
    with patch.dict("os.environ",{},clear=True),patch.object(server,'key','test'),patch('httpx.AsyncClient.post',new=AsyncMock(side_effect=[result('bad'),result('{"items":[{"quote":"five pages","question":"Which pages?"}]}')])):
        self.assertEqual(len(self.c.post('/api/clarify',json={'sources':['five pages']}).json()['items']),1)
if __name__=='__main__':unittest.main()
