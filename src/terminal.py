"""Exercises in a per-question Pyodide worker. No host shell or installation."""
import ast
import builtins
import codeop
import contextlib
import importlib
import io
import json
import os
import re
import shlex
import sys
import traceback
import types
import unittest

# Console and OutputLimit are defined in runner.py inside the same worker.
PACKAGES = {"demo": ["1.0", "2.0"], "sample": ["1.0", "2.0"],
            "flask": ["3.0.0", "3.1.0"], "click": ["8.1.8"], "jinja2": ["3.1.5"]}


class Terminal:
    def __init__(self, config):
        self.id = config["id"]
        self.revision = config.get("revision", 1)
        self.mode = config["mode"]
        self.files = config["files"]
        self.setup = config["setup"]
        self.step = 0
        self.active = ""
        self.envs = {"": {"click": "8.1.8", "flask": "3.1.0", "jinja2": "3.1.5"}
                     if self.id == 97 else {}}
        self.buffer = []
        self.history = []
        self.cursor = 0
        self.pending = self.recalled = self.completed = ""
        self.choices = []
        self.values = {"__name__": "__main__"}
        self.compiler = codeop.CommandCompiler()
        if self.id == 63 and sys.platform == "emscripten":
            # A real Python import, in the worker's temporary filesystem only.
            with open("sample.py", "w", encoding="utf-8") as module:
                module.write(self.files["sample.py"])
            if os.getcwd() not in sys.path:
                sys.path.insert(0, os.getcwd())
            # The loader may have cached the directory before the file existed.
            importlib.invalidate_caches()

    def advance(self, step):
        if self.step == step - 1:
            self.step = step

    def prompt(self):
        if self.mode == "repl":
            return "..." if self.buffer else ">>>"
        if self.mode == "stdin":
            return "│"
        return ("(" + self.active + ") " if self.active else "") + "$"

    def python(self, source, args, data, interactive=False):
        """Capture output, keep globals between REPL inputs, and restore process state."""
        namespace = self.values if interactive else {"__name__": "__main__", "__file__": args[0]}
        old = sys.argv, sys.stdin, sys.displayhook, sys.prefix
        stream = Console()

        def display(value):
            if value is not None:
                print(repr(value))
                namespace["_"] = value

        try:
            sys.argv, sys.stdin, sys.displayhook = args, io.StringIO(data), display
            if self.active:
                sys.prefix = "/work/" + self.active
            with contextlib.redirect_stdout(stream), contextlib.redirect_stderr(stream):
                exec(source, namespace)
        finally:
            sys.argv, sys.stdin, sys.displayhook, sys.prefix = old
        return stream.getvalue().removesuffix("\n")

    def repl(self, line):
        if not self.buffer and line.strip() in ("exit()", "quit()"):
            self.mode = "shell"
            self.values = {"__name__": "__main__"}
            return ""
        self.buffer.append(line)
        source = "\n".join(self.buffer)
        code = self.compiler(source, "<stdin>", "single")
        if code is None:
            return ""
        self.buffer.clear()
        output = self.python(code, [""], "", True)
        tree = ast.parse(source)
        expr = tree.body[0].value if len(tree.body) == 1 and isinstance(tree.body[0], ast.Expr) else None
        name = ast.unparse(expr) if expr else ""
        if self.id == 4:
            if name == "label" and output == "'blue sky'":
                self.advance(1)
            if name == "print(label)" and output == "blue sky":
                self.advance(2)
        elif self.id == 63:
            aliases = {k for k, v in self.values.items() if v is sys.modules.get("sample") and v is not None}
            if aliases:
                self.advance(2)
            if any(name in (k + ".__name__", f"print({k}.__name__)") for k in aliases) and output in ("'sample'", "sample"):
                self.advance(3)
        elif self.id == 64:
            module_names = {k for k, v in self.values.items() if v is sys.modules.get("math") and v is not None}
            if module_names:
                self.advance(1)
            for node in ast.walk(tree):
                if not isinstance(node, ast.Call) or not node.args:
                    continue
                func = ast.unparse(node.func)
                arg = ast.unparse(node.args[0])
                if func == "dir" and arg in module_names and ("'sqrt'" in output or
                        output == "True" and any(isinstance(n, ast.Constant) and n.value == "sqrt" for n in ast.walk(tree))):
                    self.advance(2)
                if any(func == k + ".sqrt" for k in module_names) and output in ("9.0", "9"):
                    self.advance(3)
        elif self.id == 99 and line == self.recalled == "price * count" and output == "360":
            self.advance(2)
        elif self.id == 100 and line == self.completed == "order_total" and output == "840":
            self.advance(2)
        return output

    def script(self, args, data):
        path = args[0]
        if path not in self.files or not path.endswith(".py"):
            raise ValueError("そのスクリプトはありません。ls でファイル名を確認してください。")
        if path == "words.py" and data is None:
            self.mode = "stdin"
            self.buffer = []
            return "見出しから 1 行ずつ入力し、最後に「入力終了」を押してください。"
        source = compile(self.files[path], path, "exec")
        output = self.python(source, args, data or "")
        if path == "order.py":
            self.advance(1)
            if args[1:] == ["milk tea", "3"]:
                self.advance(2)
            else:
                self.step = 1
        elif path == "sample.py":
            self.advance(1)
        elif path == "check.py" and self.active == ".venv" and output.splitlines()[0] != sys.base_prefix:
            self.advance(3)
        elif path == "words.py" and data.removesuffix("\n") == self.files["note.txt"] and output == "Note 3":
            self.advance(1 if self.revision >= 2 else 2)
        return output

    def tests(self, args):
        if "test_math.py" not in self.files:
            raise ValueError("この問題にはテストファイルがありません。")
        module = types.ModuleType("test_math")
        exec(self.files["test_math.py"], module.__dict__)
        name = ".".join(v for v in args if v not in ("-v", "--verbose", "discover"))
        if name in ("", "test_math", "test_math.py", "test_math.MathTest"):
            suite = unittest.defaultTestLoader.loadTestsFromModule(module)
        elif name in ("test_math.MathTest.test_sum", "test_math.MathTest.test_product"):
            suite = unittest.defaultTestLoader.loadTestsFromName(name.split(".", 1)[1], module)
        else:
            raise ValueError("テスト名を確認してください。モジュール名、クラス名、メソッド名の順に指定します。")
        stream = io.StringIO()
        result = unittest.TextTestRunner(stream=stream, verbosity=2 if "-v" in args else 1).run(suite)
        if result.testsRun == 2:
            self.advance(1)
        if result.testsRun == 1 and len(result.failures) == 1:
            self.advance(2)
        return stream.getvalue().rstrip()

    def pip(self, args):
        installed = self.envs[self.active]
        if args in (["freeze"], ["list"]):
            if args[0] == "list":
                return "Package  Version\n" + "\n".join(f"{k}  {v}" for k, v in sorted(installed.items()))
            if self.id == 97 and installed.get("flask") == "3.1.0":
                self.advance(1)
            if self.id == 98 and installed.get("demo") == "2.0":
                self.advance(3)
            return "\n".join(f"{k}=={v}" for k, v in sorted(installed.items()))
        if len(args) == 2 and args[0] == "show":
            key = args[1].lower()
            if key not in installed:
                raise ValueError("この環境に指定したパッケージはありません。")
            if self.id == 97 and key == "flask" and installed[key] == "3.1.0":
                self.advance(2)
            return f"Name: {key}\nVersion: {installed[key]}"
        if args[:1] == ["install"]:
            specs = [x for x in args[1:] if x not in ("-U", "--upgrade")]
            upgrade = len(args) != len(specs) + 1
            if len(specs) != 1:
                raise ValueError("パッケージ名を 1 つ指定してください。")
            key, sep, version = specs[0].lower().partition("==")
            if key not in PACKAGES or sep and version not in PACKAGES[key]:
                raise ValueError("指定したパッケージまたはバージョンは練習用の一覧にありません。")
            old = installed.get(key)
            version = version or (PACKAGES[key][-1] if upgrade or not old else old)
            installed[key] = version
            if self.id == 98 and key == "demo":
                if sep and version == "1.0":
                    self.step = 1
                elif upgrade and old == "1.0" and version == "2.0":
                    self.advance(2)
            return f"Successfully installed {key}-{version}" if version != old else f"Requirement already satisfied: {key}=={version}"
        raise ValueError("pip の後に freeze、show、list、install のいずれかを指定してください。")

    def shell(self, line):
        # Only the commands below are emulated. Never pass user input to an OS shell.
        text = line.strip()
        if not text:
            return ""
        if text in ("help", "?"):
            return ("ls   cat ファイル名   python ファイル名 [引数]\n"
                    "python   python -c \"コード\"   python -m unittest\n"
                    "python -m venv 名前   source 名前/bin/activate   deactivate\n"
                    "pip freeze   pip show 名前   pip install 名前   clear\n"
                    "標準入力には < または | を使えます。")
        if text == "deactivate":
            if not self.active:
                raise ValueError("有効な仮想環境はありません。")
            self.active = ""
            if self.id == 96:
                self.step = min(1, self.step)
            return ""
        activate = re.fullmatch(r"(?:(?:source|\.)\s+)?(?:\./)?([\w.-]+)/(?:bin/activate|scripts/activate(?:\.ps1|\.bat)?)",
                                text.replace("\\", "/"), re.I)
        if activate:
            name = activate[1]
            if name not in self.envs:
                raise ValueError("その仮想環境はまだありません。先に python -m venv で作成してください。")
            self.active = name
            if self.id == 96:
                if name == ".venv":
                    self.advance(2)
                else:
                    self.step = min(self.step, 1)
            return ""
        lexer = shlex.shlex(text, posix=True, punctuation_chars="|<>")
        lexer.whitespace_split = True
        lexer.commenters = ""
        parts = list(lexer)
        data = None
        if "|" in parts:
            split = parts.index("|")
            left, parts = parts[:split], parts[split+1:]
            if len(left) == 2 and left[0] in ("cat", "type") and left[1] in self.files:
                data = self.files[left[1]] + "\n"
            elif left[:1] == ["echo"]:
                data = " ".join(left[1:]) + "\n"
            else:
                raise ValueError("このシェルでは cat または echo の出力をパイプで渡せます。")
        if "<" in parts:
            split = parts.index("<")
            if split != len(parts) - 2 or parts[-1] not in self.files or data is not None:
                raise ValueError("< の後に入力用のファイル名を 1 つ指定してください。")
            data = self.files[parts[-1]] + "\n"
            parts = parts[:split]
        if not parts:
            raise ValueError("実行するコマンドを入力してください。")
        cmd, *args = parts
        if cmd in ("ls", "dir"):
            return "  ".join([*self.files, *(n + "/" for n in self.envs if n)])
        if cmd in ("cat", "type") and len(args) == 1:
            args[0] = args[0].removeprefix("./")
            if args[0] not in self.files:
                raise ValueError("ファイルが見つかりません。ls で名前を確認してください。")
            if args[0] == "note.txt" and self.revision == 1:
                self.advance(1)
            return self.files[args[0]]
        if cmd == "echo":
            return " ".join(args)
        if cmd in ("pip", "pip3"):
            return self.pip(args)
        if cmd in ("python", "python3", "py"):
            if not args and data is None:
                self.mode = "repl"
                self.values = {"__name__": "__main__"}
                self.compiler = codeop.CommandCompiler()
                return "Python " + sys.version.split()[0] + "  ·  exit() でシェルに戻ります。"
            if args in (["--version"], ["-V"]):
                return "Python " + sys.version.split()[0]
            if args[:2] == ["-m", "pip"]:
                return self.pip(args[2:])
            if args[:2] == ["-m", "unittest"]:
                return self.tests(args[2:])
            if args[:2] == ["-m", "venv"] and len(args) == 3 and re.fullmatch(r"\.?[\w-][\w.-]*", args[2]):
                self.envs.setdefault(args[2], {})
                if self.id == 96 and args[2] == ".venv":
                    self.advance(1)
                return ""
            if args[:1] == ["-c"] and len(args) >= 2:
                return self.python(compile(args[1], "<string>", "exec"), ["-c", *args[2:]], data or "")
            if not args or args[0] == "-":
                return self.python(compile(data or "", "<stdin>", "exec"), ["-"], "")
            args[0] = args[0].removeprefix("./")
            return self.script(args, data)
        raise ValueError("この練習用シェルで使えるコマンドは help で確認できます。")

    def complete(self, line):
        match = re.search(r"[A-Za-z_]\w*(?:\.\w*)?$", line)
        if not match or self.mode != "repl":
            return {"output": "補完したい名前を途中まで入力してください。"}
        prefix = match.group()
        root, dot, _ = prefix.partition(".")
        names = (set(self.values) | set(vars(builtins))) if not dot else {
            root + "." + k for k in dir(self.values.get(root))}
        self.choices = sorted(line[:match.start()] + k for k in names if k.startswith(prefix))[:50]
        if len(self.choices) == 1:
            return self.pick(self.choices[0], line)
        if not self.choices:
            return {"output": "候補がありません。"}
        return {"choices": self.choices}

    def pick(self, value, previous=""):
        if value not in self.choices:
            raise ValueError("もう一度補完してください。")
        if value != previous:
            self.completed = value
            if self.id == 100 and value == "order_total":
                self.advance(1)
        self.choices = []
        return {"edit": value}

    def act(self, op, line):
        if op == "init":
            transcript = []
            for entry in self.setup:
                out = self.repl(entry)
                transcript.append(">>> " + entry + ("\n" + out if out else ""))
            self.history = self.setup.copy()
            self.cursor = len(self.history)
            return {"output": "\n".join(transcript)}
        if op in ("prev", "next"):
            if self.cursor == len(self.history):
                self.pending = line
            move = -1 if op == "prev" else 1
            self.cursor = max(0, min(len(self.history), self.cursor + move))
            if self.cursor == len(self.history):
                self.recalled = ""
                return {"edit": self.pending}
            self.recalled = self.history[self.cursor]
            if self.id == 99 and self.recalled == "price * count":
                self.advance(1)
            return {"edit": self.recalled}
        if op == "complete":
            return self.complete(line)
        if op == "pick":
            return self.pick(line)
        if op == "interrupt":
            self.buffer.clear()
            if self.mode == "stdin":
                self.mode = "shell"
            return {"output": "^C"}
        if op == "eof":
            if self.mode == "stdin":
                self.mode = "shell"
                data = "".join(s + "\n" for s in self.buffer)
                self.buffer.clear()
                return {"output": self.script(["words.py"], data)}
            if self.mode == "repl":
                self.mode = "shell"
                self.buffer.clear()
                return {}
        if self.mode == "stdin":
            self.buffer.append(line)
            return {}
        if line.strip():
            self.history.append(line)
        self.cursor = len(self.history)
        try:
            if self.mode == "repl":
                return {"output": self.repl(line)}
            if line.strip() in ("clear", "cls"):
                return {"clear": True}
            return {"output": self.shell(line)}
        finally:
            self.recalled = self.completed = ""
            self.choices = []

    def handle(self, op, line):
        try:
            response = self.act(op, line)
        except BaseException as exc:
            self.buffer.clear()
            msg = "".join(traceback.format_exception_only(type(exc), exc)).strip()
            if self.mode == "shell" and isinstance(exc, ValueError):
                msg = str(exc)
            response = {"error": msg[:1800]}
        return json.dumps(dict(response, mode=self.mode, prompt=self.prompt(), step=self.step))
