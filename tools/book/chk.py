import sys,io,contextlib
src=open('sp.py').read().split("# ---- checker ----")[0]
g={'__name__':'x'}
with contextlib.redirect_stdout(io.StringIO()): exec(src,g)
D=g['D'];N=g['N'];derive=g['derive']
for w in sys.argv[1:]:
    e=D.get(N(w)) or derive(N(w))
    print(w, e[:3] if e else '—')
