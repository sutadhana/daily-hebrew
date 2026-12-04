# copy the generated lessons, real-life pieces and goals into book-content.js
import re,sys
P='/home/claude/daily-hebrew/book-content.js'
s=open(P).read()
sp=open('/home/claude/gen/sp.js').read().strip()+"\n"
rl=open('/home/claude/gen/real.js').read()
i=s.find('const BKSP = ');j=s.find('];\n',i)+3
s=s[:i]+sp+s[j:]
i=s.find('const BKUREAL = ');j=s.find('const BKGOALS = ',i);j=s.find('};\n',j)+3
assert i>0 and j>i
s=s[:i]+rl+s[j:]
open(P,'w').write(s);print('ok')
