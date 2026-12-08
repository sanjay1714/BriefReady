from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=__import__('os').getenv('CHROME'),args=['--no-sandbox'])
 for w in [1366,390]:
  p=b.new_page(viewport={'width':w,'height':900})
  p.set_default_timeout(3000)
  p.on('pageerror',lambda e: print('ERROR',e))
  p.goto(Path('BriefReady.html').resolve().as_uri())
  p.wait_for_timeout(450)
  p.screenshot(path=f'/tmp/home{w}.png')
  def click(t):p.get_by_text(t,exact=True).first.click()
  click('Try a sample')
  p.screenshot(path=f'/tmp/review{w}.png')
  click('Use sample reply');click('Update scope');click('Scope map');click('Questions');click('Final brief')
  assert '5 pages' in p.locator('.brief').input_value()
  p.pdf(path=f'/tmp/demo{w}.pdf')
  p.get_by_label('Switch theme').click()
  click('Projects');click('New project')
  p.get_by_label('Client message').fill('Build a website. Include online payments.')
  click('Analyse request')
  assert 'Currency' in p.locator('body').inner_text()
  print(w,'passed')
 b.close()
