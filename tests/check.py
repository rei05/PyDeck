"""Run with python -B tests/check.py from the project root."""
import io, sys, contextlib, pathlib, collections, json
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parents[1]/'src'))
from questions import bank
from lessons import read_lessons
from labs import labs
from runner import judge
syntax_error=json.loads(judge('if :','[["",""]]'))[0]
assert syntax_error['state']=='CE' and 'SyntaxError' in syntax_error['error']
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
lessons=read_lessons()
assert set(lessons)=={q['id'] for q in bank}
assert len({l['title'] for l in lessons.values()})==len(bank)
for q in bank:
    lesson=lessons[q['id']]
    assert all(len(lesson[key])>=40 for key in ('usage','tradeoffs')),q['id']
    assert lesson['code'].strip()!=q['solution'].strip()
    stdin=lesson['stdin']
    cases=[[stdin+'\n' if stdin else '',lesson['output']]]
    row=json.loads(judge(lesson['code'],json.dumps(cases)))[0]
    assert row['state']=='AC',(q['id'],row)
print(len(lessons),'lesson examples passed')
assert len(labs)==11
for number,lab in labs.items():
    assert all(len(lab[key])>=40 and lab[key].count('`')%2==0
               for key in ('usage','tradeoffs')),number
