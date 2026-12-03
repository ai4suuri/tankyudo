# 数学たんきゅう堂 / Math Curiosity Shop

高校生の数学・情報の探究活動のための問題を集めたサイト「数学たんきゅう堂」のソースです。

サイト：https://ai4suuri.github.io/tankyudo/

各問題は，アルゴリズムの国際会議 Fun with Algorithms の論文を種として，サイトの「プロンプト」のページにある方法で生成したものです。問い合わせは，サイトの「このサイトについて」にある窓口へお願いします。

This repository holds the source of the Math Curiosity Shop, a catalog of problems for high-school inquiry projects in mathematics and informatics. Each problem was generated from a paper of the conference Fun with Algorithms by the method on the site's "Prompts" page. For contact, see the site's "About" page.

## ビルド / Build

```sh
pip install -r requirements.txt
mkdocs build --strict                        # pre-publication build (with edit buttons)
PORTAL_STAGE=public mkdocs build --strict    # the build published on GitHub Pages
```

`main` への push ごとに `.github/workflows/build.yml` が公開用のビルドを GitHub Pages に置きます（repository variable `DEPLOY_PAGES` が `true` のとき）。

## 利用条件 / License

[LICENSE](LICENSE)（CC0 1.0）。
