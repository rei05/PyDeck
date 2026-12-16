"""Run with python -B tests/check.py from the project root."""
import io, sys, contextlib, pathlib, collections
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parents[1]/'src'))
from questions import bank
assert len(set(q["title"] for q in bank))==len(bank)
print(collections.Counter(q["ch"] for q in bank))
errors=[]
for q in bank:
    assert q['id'] and all(q.values())
    compile(q['starter'],'starter.py','exec')
    for i,(x,y) in enumerate(q["tests"]):
        old=sys.stdin
        stream=io.StringIO()
        try:
            sys.stdin=io.StringIO(x+'\n')
            with contextlib.redirect_stdout(stream):
                exec(compile(q['solution'],'main.py','exec'),{'__name__':'__main__'})
            if stream.getvalue()!=y+'\n':
                errors.append((q['id'],i,x,y,stream.getvalue()))
        except BaseException as e:
            errors.append((q['id'],i,x,str(e)))
        finally:
            sys.stdin=old
for error in errors: print(error)
print(len(bank),'problems',sum(len(q['tests']) for q in bank),'cases',len(errors),'errors')
assert not errors
