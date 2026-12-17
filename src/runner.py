"""Runs in a disposable Web Worker, never on the user's native Python."""
import sys, io, contextlib, json, traceback, time

class OutputLimit(Exception):
    pass

class Capped(io.BytesIO):
    def __init__(self):
        super().__init__()
        self.count = 0

    def write(self, data):
        if len(data) > 65536:
            raise OutputLimit('出力が 16,384 文字を超えました。')
        self.count += len(bytes(data).decode("utf-8", "replace"))
        if self.count > 16384:
            raise OutputLimit('出力が 16,384 文字を超えました。')
        return super().write(data)

class Console(io.TextIOWrapper):
    def __init__(self):
        super().__init__(Capped(), encoding="utf-8", newline="\n", write_through=True)
    def getvalue(self):
        return self.buffer.getvalue().decode("utf-8", "replace")
    def close(self):
        self.flush()

def judge(source, raw):
    cases = json.loads(raw)
    results = []
    try:
        code = compile(source, "main.py", "exec", dont_inherit=True)
    except SyntaxError as exc:
        return json.dumps([dict(state="CE", output="", error="".join(traceback.format_exception_only(type(exc), exc)), ms=0)],ensure_ascii=False)
    source_lines = source.splitlines()
    for data in cases:
        inp, expected = data
        stream = io.TextIOWrapper(io.BytesIO(inp.encode("utf-8")), encoding="utf-8")
        out, err = Console(), Console()
        orig = sys.stdin
        state, detail = "", ""
        begin = time.monotonic()
        try:
            sys.stdin = stream
            with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
                try:
                    exec(code, {"__name__":"__main__", "__file__":"main.py"})
                except SystemExit as e:
                    if e.code not in (0, None):
                        raise
        except BaseException as e:
            state = "OLE" if isinstance(e, OutputLimit) else "RE"
            tb = e.__traceback__.tb_next
            parts = traceback.format_exception(type(e), e, tb, limit=-5)
            detail = "".join(parts)[-1800:]
            while tb:
                if tb.tb_frame.f_code.co_filename == 'main.py' and 0 < tb.tb_lineno <= len(source_lines):
                    line = tb.tb_lineno
                    detail = f"{line} 行目  {source_lines[line-1].strip()[:180]}\n" + detail
                    break
                tb = tb.tb_next
        finally:
            sys.stdin = orig
        ms = round((time.monotonic() - begin)*1000, 2)
        actual = out.getvalue().replace("\r\n","\n")
        if not state:
            if expected is None: state = "RUN"
            elif actual.removesuffix("\n") == expected: state = "AC"
            else: state = "WA"
        results.append(dict(state=state, output=actual, error=(err.getvalue() + detail)[:4000], ms=ms))
        if state in ("OLE","RE"): break
    return json.dumps(results, ensure_ascii=False)
