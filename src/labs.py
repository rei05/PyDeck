"""Operation exercises. Each goal corresponds to one verified event in terminal.py."""
labs = {}


def lab(number, mode, title, topic, point, example, notes, task, goals,
        hint, solution, explain, *, files=None, setup=None):
    labs[number] = dict(mode=mode, title=title, topic=topic, point=point,
                        example=example, notes=notes, task=task, goals=goals,
                        hint=hint, solution=solution, explain=explain,
                        files=files or {}, setup=setup or [])


lab(4, 'repl', '文字列の値と表示の違い', '対話モード',
    'Python の対話モードで式を入力して Enter を押すと、その場で値を確認できます。',
    '>>> city = "Kyoto"\n>>> city\n\'Kyoto\'\n>>> print(city)\nKyoto',
    '変数に代入しただけでは何も表示されません。文字列を代入した変数の名前を入力すると、文字列が引用符付きで表示されます。`print()` では文字列の中身だけが見えます。',
    '変数 `label` に入っている文字列を、引用符付きと引用符なしの両方で表示してください。',
    ['変数名 `label` だけを入力して値を確認する', '`print()` で `label` の中身を表示する'],
    '`label` を引用符で囲まずに入力します。1 行ずつ Enter を押してください。',
    'label\nprint(label)',
    '1 行目では対話環境が式の値を `repr()` の形式で表示します。2 行目は `print()` が文字列を出力します。`print()` の戻り値は `None` なので、対話環境は戻り値を表示しません。',
    setup=['label = "blue sky"'])

lab(5, 'shell', '引数を付けてスクリプトを実行する', 'sys.argv',
    'シェルは入力したコマンドに従ってプログラムを起動します。`python` の後にファイル名を書き、その後ろに引数を並べます。',
    '$ python paint.py blue 5',
    'この例で `sys.argv` に入るのは `["paint.py", "blue", "5"]` です。引数は空白で区切ります。空白を含む値は引用符で囲むと 1 個の引数になります。',
    '商品名 `milk tea` と個数 `3` を引数にして、`order.py` を 1 回のコマンドで実行してください。',
    ['`order.py` を起動する', '商品名の空白を保ち、`milk tea` と `3` をこの順で 2 個の引数として渡す'],
    '商品名の途中にも空白があります。商品名全体をダブルクォートで囲んでみましょう。',
    'python order.py "milk tea" 3',
    'シェルが引用符を取り除き、`milk tea` を 1 つの値として渡します。`sys.argv[0]` はファイル名なので、注文の引数は `sys.argv[1:]` に入ります。',
    files={'order.py': 'import sys\nprint(sys.argv)\nprint("引数の数", len(sys.argv) - 1)'})

lab(63, 'shell', '実行方法とモジュール名', '__name__',
    '同じファイルでも、直接実行するか、別のプログラムから読み込むかで `__name__` が変わります。',
    "$ python demo.py\n__main__\n$ python\n>>> import demo\ndemo\n>>> demo.__name__\n'demo'",
    'この例では `demo.py` に `print(__name__)` と書いてあります。直接実行すると `__main__` が表示され、初めて読み込んだときにもファイルの中の処理が実行されて `demo` が表示されます。対話モードで属性の値を調べると、引用符付きで表示されます。シェルで `python` だけを実行すると対話モードに入り、`exit()` でシェルに戻れます。',
    '`sample.py` を直接実行したときと、読み込んだときの `__name__` をそれぞれ表示してください。',
    ['シェルで `sample.py` を直接実行する', 'Python の対話モードに入り、`sample` を読み込む', '`sample.__name__` の値を表示する'],
    'シェルの `$` で `python` を実行し、`>>>` に変わったら `import` を使います。',
    'python sample.py\npython\nimport sample\nsample.__name__',
    '直接実行したファイルの名前は `__main__`、読み込んだモジュールの名前は `sample` です。`if __name__ == "__main__":` の中の処理は直接実行したときだけ動きます。',
    files={'sample.py': 'print(__name__)'})

lab(64, 'repl', 'モジュールの中身を調べる', 'dir()',
    '`dir()` にモジュールを渡すと、関数や定数などの名前を一覧で確認できます。',
    '>>> import json\n>>> "loads" in dir(json)\nTrue',
    '関数名の一覧には丸括弧が付きません。関数を呼ぶときは `モジュール名.関数名(引数)` と書きます。',
    '`math` に平方根を求める関数があることを調べ、その関数で 81 の平方根を表示してください。',
    ['`math` モジュールを読み込む', '`dir()` で `math` に `sqrt` があることを確認する', '`sqrt()` で 81 の平方根を求める'],
    '`dir(math)` で一覧を表示しても、`in` で関数名の有無を調べても構いません。',
    'import math\n"sqrt" in dir(math)\nmath.sqrt(81)',
    '`"sqrt"` は関数名を表す文字列です。`math.sqrt(81)` は関数を呼び出す式で、結果は浮動小数点数の `9.0` です。')

lab(67, 'shell', 'ファイルを標準入力に渡す', '標準入力とリダイレクト',
    'プログラムが入力を読み取る仕組みの一つが標準入力です。シェルで `<` を使うと、キーボードの代わりにファイルから入力できます。入力元をこうして切り替える操作をリダイレクトと呼びます。',
    '$ cat data.txt\nA B C\n$ python count.py < data.txt\n3',
    '`cat` はファイルの内容を表示します。`<` の右側のファイル名はプログラムの引数には入りません。`cat data.txt | python count.py` のように、別のコマンドの出力をパイプ `|` で渡す方法もあります。',
    '`note.txt` の全文を `words.py` の標準入力に渡し、見出しと本文の単語数を表示してください。先にファイルの内容を確認しても構いません。',
    ['ファイルの全文を標準入力に渡して `Note 3` を表示する'],
    '`<` または `|` を使えます。`python words.py` を先に実行して全文を手入力する場合は、最後に「入力終了」を押します。',
    'python words.py < note.txt',
    '`<` の右側のファイルが標準入力になります。`readline()` が最初の 1 行を読み、`read()` が残りをすべて読みます。`Note` は見出しなので、本文の `one`、`two`、`three` だけを数えて `Note 3` と表示します。内容を事前に表示する操作は任意です。',
    files={'note.txt': 'Note\none two\nthree', 'words.py': 'import sys\ntitle = sys.stdin.readline().strip()\nbody = sys.stdin.read()\nprint(title, len(body.split()))'})

lab(93, 'shell', '失敗したテストを再実行する', 'unittest',
    '`python -m unittest` はテストを実行するコマンドです。名前を指定すると、対象を 1 件に絞れます。',
    '$ python -m unittest test_box.BoxTest.test_size',
    'ドットで区切ってモジュール名、クラス名、メソッド名の順に指定します。進行表示の `.` は成功、`F` は失敗、`E` はエラー、`s` はスキップです。',
    '`test_math.py` で失敗するテストを特定し、その 1 件だけを再実行してください。失敗を再現できれば正解です。',
    ['すべてのテストを実行し、失敗したテストの名前を確認する', '失敗したテストだけを再実行する'],
    '最初は `python -m unittest` だけで実行できます。失敗したメソッド名は `FAIL` の右に表示されます。',
    'python -m unittest\npython -m unittest test_math.MathTest.test_sum',
    '`test_sum` では `2 + 3` の結果を 6 と比較するため、テストに失敗します。テストの失敗と、この操作問題の正誤は別々に判定します。',
    files={'test_math.py': 'import unittest\n\nclass MathTest(unittest.TestCase):\n    def test_product(self):\n        self.assertEqual(2 * 3, 6)\n\n    def test_sum(self):\n        self.assertEqual(2 + 3, 6)'})

lab(96, 'shell', '仮想環境を作って切り替える', 'venv',
    '仮想環境を作ると、プロジェクトごとに Python のパッケージを管理できます。作成後、使いたい環境をシェルで有効にします。',
    '$ python -m venv study\n$ source study/bin/activate\n(study) $ deactivate',
    'この例は Bash での操作です。Windows の PowerShell では `.\\study\\Scripts\\Activate.ps1` で有効にします。有効にした環境の名前がプロンプトの先頭に表示されます。',
    '新しい仮想環境 `.venv` で `check.py` を実行し、Python が使う環境を確認してください。実行する前に、表示される 2 行のパスが同じになるか予想してみましょう。',
    ['`.venv` という名前で仮想環境を作る', '`.venv` を有効にする', '有効にした環境で `check.py` を実行する'],
    '例の `study` を `.venv` に置き換えます。名前の先頭のドットも必要です。',
    'python -m venv .venv\nsource .venv/bin/activate\npython check.py',
    '`sys.prefix` は有効な環境の場所、`sys.base_prefix` は元の Python の場所です。仮想環境では 2 つの値が異なります。コード演習では 2 行の値を比較して仮想環境かどうかを判定します。`deactivate` で元の環境に戻せます。',
    files={'check.py': 'import sys\nprint(sys.prefix)\nprint(sys.base_prefix)'})

lab(97, 'shell', 'インストール済みのパッケージを調べる', 'pip freeze',
    '`pip freeze` はパッケージの一覧を表示します。1 つのパッケージを詳しく調べるには `pip show` を使います。',
    '$ python -m pip show demo\nName: demo\nVersion: 1.0',
    '`python -m pip` は現在の Python で pip を起動します。この練習用シェルの `show` は名前とバージョンだけを表示します。',
    '練習用の環境に入っている `flask` のバージョンを、一覧と個別の情報で確認してください。',
    ['`freeze` でパッケージの一覧を表示する', '`show` で `flask` の情報を表示する'],
    '`show` の後にパッケージ名を書きます。`==` やバージョンの指定は不要です。',
    'python -m pip freeze\npython -m pip show flask',
    '一覧の `flask==3.1.0` と、詳細の `Version: 3.1.0` は同じバージョンを示します。練習用の環境にはあらかじめパッケージを用意しています。')

lab(98, 'shell', 'バージョンを指定してから更新する', 'pip install',
    '`pip install` でバージョンを固定するには `==` を使います。インストール済みのものを更新するには `--upgrade` を指定します。',
    '$ python -m pip install sample==1.0\n$ python -m pip install --upgrade sample',
    'パッケージ名と `==` の間に空白は入れません。ここでは練習用に用意したバージョンだけを使い、インターネットからは何も取得しません。',
    'まず練習用のパッケージ `demo` のバージョン 1.0 をインストールしてください。次に最新版に更新し、一覧で結果を確認してください。',
    ['`demo` のバージョン `1.0` を指定してインストールする', '`--upgrade` で `2.0` に更新する', '`freeze` で更新後の一覧を表示する'],
    'この環境には `demo` の 1.0 と 2.0 を用意しています。更新するときはバージョンを付けずに名前だけを指定します。',
    'python -m pip install demo==1.0\npython -m pip install --upgrade demo\npython -m pip freeze',
    '初めに `==1.0` でバージョンを指定します。次に `--upgrade` を使うと、この環境で利用できる最新の 2.0 が選ばれます。')

lab(99, 'repl', '履歴から式を呼び出す', '入力履歴',
    '対話モードで ↑ キーを押すと、直前の入力を呼び出せます。さらに ↑ を押すと 1 つ前に戻り、↓ で新しい入力に進みます。',
    '>>> x = 5\n>>> x * 2\n10',
    'この例の直後に ↑ を押すと `x * 2` が入力欄に戻ります。結果の 10 は履歴に入りません。呼び出した行は実行前に編集できます。',
    '入力履歴から `price * count` を呼び出し、編集せずにもう一度実行してください。',
    ['↑ キーか「前の入力」で `price * count` を呼び出す', 'Enter を押して `360` を表示する'],
    '最初の状態では、目的の式は直前の行の 1 つ前にあります。',
    '↑ を 2 回押す\nprice * count が表示されたら Enter を押す',
    '履歴に残るのは入力した式です。計算結果の 360 は履歴に入りません。再実行すると、その時点での `price` と `count` の値を使って計算します。',
    setup=['price = 120', 'count = 3', 'price * count', 'print("OK")'])

lab(100, 'repl', 'Tab キーで変数名を補完する', 'タブ補完',
    '名前を途中まで入力して Tab キーを押すと、入力済みの文字から始まる名前を探せます。',
    '>>> station = "Tokyo"\n>>> sta\n（Tab キーを押すと station に補完）',
    '候補が 1 つの場合は名前の末尾まで補い、複数ある場合は一覧から選びます。`order_` では複数の候補が見つかります。`order_to` まで入力してから補完すれば候補は 1 つです。',
    'タブ補完を使って `order_total` を入力し、値を表示してください。',
    ['Tab キーか「補完」を使って変数名 `order_total` を補完する', 'Enter を押して `840` を表示する'],
    '`order_` から候補を選ぶ方法と、`order_to` から Tab キーで名前を補完する方法のどちらでも解けます。',
    'order_ と入力して Tab を押す\norder_total を選び、Enter を押す',
    '`order_tax` と `order_total` は先頭の `order_t` まで同じです。次の 1 文字を `o` にすると候補が 1 つに絞れます。',
    setup=['order_tax = 40', 'order_total = 840'])
