# turn "text".replace("a","b") left over from drafting into the plain final text
import ast,json,sys
for fn in sys.argv[1:]:
    src=open(fn).read()
    while True:
        t=ast.parse(src);found=None
        for n in ast.walk(t):
            if isinstance(n,ast.Call) and isinstance(n.func,ast.Attribute) and n.func.attr=='replace' and isinstance(n.func.value,ast.Constant) and isinstance(n.func.value.value,str) and all(isinstance(a,ast.Constant) for a in n.args):
                found=n;break
        if not found: break
        val=found.func.value.value.replace(found.args[0].value,found.args[1].value)
        lines=src.split('\n')
        off=lambda l,c: sum(len(x)+1 for x in lines[:l-1])+len(lines[l-1].encode()[:c].decode())
        a=off(found.lineno,found.col_offset);b=off(found.end_lineno,found.end_col_offset)
        src=src[:a]+json.dumps(val,ensure_ascii=False)+src[b:]
    open(fn,'w').write(src);print(fn,'clean')
