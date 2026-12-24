from pathlib import Path
import sys,json
from playwright.sync_api import sync_playwright
file=Path('dist/index.html').resolve()
with sync_playwright() as pw:
    b=pw.chromium.launch()
    ctx=b.new_context(viewport={'width':1360,'height':1040})
    assert not ctx.cookies()
    p=ctx.new_page()
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    r=p.goto(sys.argv[1] if len(sys.argv)>1 else file.as_uri())
    if len(sys.argv)>1:
        assert r.status==200 and r.body()==file.read_bytes()
    assert 'Decisions differ' in p.inner_text('#message'),errors
    assert '1.838' in p.inner_text('#rows')
    assert p.locator('polyline').count()==2
    p.screenshot(path='assets/study.png',full_page=True)
    p.select_option('#liner',label='40')
    assert 'remaining' in p.inner_text('#heading')
    with p.expect_download() as f:p.click('#save')
    data=json.loads(f.value.path().read_text())
    assert data['choice']==40 and data['worst']['phase']==105 and len(data['worst']['samples'])==6001
    p.set_viewport_size({'width':390,'height':844})
    p.locator('#depth').press('Home')
    assert 'no feasible' in p.inner_text('#message')
    p.locator('#gap').press('End')
    assert 'No engagement' in p.inner_text('#heading')
    p.locator('#ms').press('End')
    assert '800 ms' in p.inner_text('#msOut')
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    b.close()
