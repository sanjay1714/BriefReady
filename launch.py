import getpass,os,threading,webbrowser
from dotenv import load_dotenv
import uvicorn
load_dotenv()
if not os.getenv('GEMINI_API_KEY'):
    os.environ['GEMINI_API_KEY']=getpass.getpass('Gemini key (hidden, press Enter for local mode): ').strip()
threading.Timer(1.5,lambda:webbrowser.open('http://127.0.0.1:8000')).start()
uvicorn.run('server:app',host='127.0.0.1',port=8000)
