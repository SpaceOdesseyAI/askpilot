"""Rebuild askpilot-ios-signing.html from askpilot-ios-signing.md.

Reuses the MerryCard page shell (app-docs-page-template.html) so both pages
share the same CSS / colored code highlighting / project nav, then applies
build-app-docs-navigation.py's sidebar transform for the active page.

Usage: python3 build-askpilot-signing.py
"""
import importlib.util
import re
from pathlib import Path

from markdown_it import MarkdownIt
from pygments import highlight
from pygments.formatters import HtmlFormatter
from pygments.lexers import get_lexer_by_name

HERE = Path(__file__).resolve().parent
MD = HERE / 'askpilot-ios-signing.md'
TEMPLATE = HERE / 'app-docs-page-template.html'
OUT = HERE / 'askpilot-ios-signing.html'

HEADING_IDS = {
    '1. 本地私钥与 CSR': 'key-csr',
    '2. Apple Development 证书与 Profile': 'apple-files',
    '3. 比较证书与私钥的公钥并导出 P12': 'verify-key',
    '4. 检查 Profile 的 App ID 与用途': 'profile-check',
    '5. 检查 Profile 与 P12 是否含同一张证书': 'p12-check',
    '6. HBuilderX 打 iOS 自定义调试基座': 'hbuilderx',
    '6.1 工程初始化与安装自定义基座': 'base-init',
    '6.2 每次重新云打包前递增 versionCode': 'base-version',
    '7. 打包前核对原生模块与资源': 'preflight',
    '8. AskPilot 后端状态': 'backend-status',
    '9. 生成团队 Distribution 证书与 Distribution P12': 'dist-cert',
    '10. 检查 App Store Profile 与 Distribution P12 匹配': 'dist-check',
    '11. 自定义基座：三条命令与执行时机': 'debug-base-commands',
    '11.1 工程初始化（每个工程首次配置时运行一次）': 'debug-base-init',
    '11.2 云打包前预检（每次生成新 IPA 前）': 'debug-base-check',
    '11.3 安装并启动（调试基座生成后、真机运行前）': 'debug-base-install',
    '12. 打包 TF（TestFlight / App Store）': 'testflight',
    '12.1 App Store Profile 与 Distribution P12（已完成）': 'tf-profile',
    '12.2 云打包前同步 manifest 并递增 versionCode': 'tf-manifest',
    '12.3 HBuilderX 云打包（发布包）': 'tf-cloud-build',
    '12.4 打包出 IPA 后：检查 → 上传': 'tf-verify-upload',
}


def hl(code, lang, attrs):
    if lang:
        try:
            return highlight(code, get_lexer_by_name(lang), HtmlFormatter(nowrap=True))
        except Exception:
            pass
    return ''


def render_article(src: str) -> str:
    md = MarkdownIt('commonmark', {'highlight': hl, 'xhtmlOut': False}).enable('table')
    body = md.render(src)
    body = re.sub(r'<pre><code class="language-([a-z0-9]+)">',
                  r'<pre><code class="language-\1 highlight">', body)
    seen = set()

    def add_id(m):
        tag, text = m.group(1), m.group(2).strip()
        hid = HEADING_IDS.get(text)
        if hid:
            seen.add(text)
            return f'<{tag} id="{hid}">{m.group(2)}</{tag}>'
        return m.group(0)

    body = re.sub(r'<(h2|h3)>(.*?)</\1>', add_id, body)
    missing = set(HEADING_IDS) - seen
    if missing:
        raise SystemExit('heading ids not applied: %s' % sorted(missing))
    return body


def main():
    src = MD.read_text(encoding='utf-8')
    body = render_article(src)

    tpl = TEMPLATE.read_text(encoding='utf-8')
    m = re.search(r'(<article class="card">)(.*?)(</article>)', tpl, re.S)
    if not m:
        raise SystemExit('template has no article.card')
    prefix = tpl[:m.start(2)]
    suffix = tpl[m.end(2):]

    prefix = prefix.replace(
        '<title>MerryCard iOS 签名与自定义基座 · APP制作</title>',
        '<title>AskPilot iOS 签名、自定义基座与 TestFlight · APP制作</title>')
    old_crumbs = ('<div class="project-crumbs"><a href="index.html">全部项目文档</a>'
                  '<span aria-hidden="true">›</span><a href="index.html#sec-10">MerryCard</a>'
                  '<span aria-hidden="true">›</span><span>签名与自定义基座</span></div>')
    new_crumbs = ('<div class="project-crumbs"><a href="index.html">全部项目文档</a>'
                  '<span aria-hidden="true">›</span><a href="index.html#askpilot">AskPilot</a>'
                  '<span aria-hidden="true">›</span><span>签名与自定义基座</span></div>')
    if old_crumbs not in prefix:
        raise SystemExit('template crumbs not found')
    prefix = prefix.replace(old_crumbs, new_crumbs)

    old_switch = re.search(r'<div class="project-switch" aria-label="切换项目">.*?</div>', prefix, re.S)
    if not old_switch:
        raise SystemExit('template switch not found')
    new_switch = ('<div class="project-switch" aria-label="切换项目">'
                  '<a href="ios-signing-guide.html" title="TonePurge 签名指南">TonePurge</a>'
                  '<a href="notescope-03-ops-commands.html" title="NoteScope 文档">NoteScope</a>'
                  '<a href="merrycard-ios-signing.html" title="MerryCard 签名指南">MerryCard</a>'
                  '<a href="askpilot-ios-signing.html" title="AskPilot 签名指南" aria-current="page">AskPilot</a></div>')
    prefix = prefix[:old_switch.start()] + new_switch + prefix[old_switch.end():]
    prefix = prefix.replace('ykp.yuchetech.com/app-docs · MerryCard', 'ykp.yuchetech.com/app-docs · AskPilot')

    raw_link = ('<p style="margin-top:28px;padding-top:12px;border-top:1px solid var(--line);font-size:13px">'
                '<a href="raw/askpilot-ios-signing.md">查看原始 Markdown</a> · '
                '<a href="index.html#askpilot">返回文档索引</a></p>')
    article = body.rstrip('\n') + '\n' + raw_link
    suffix = suffix.replace('<footer>MerryCard iOS 签名记录</footer>',
                            '<footer>AskPilot iOS 签名记录</footer>')
    html = prefix + article + suffix

    spec = importlib.util.spec_from_file_location('docsnav', HERE / 'build-app-docs-navigation.py')
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    html = mod.transform(html, 'askpilot-ios-signing.html')

    if 'MerryCard iOS 签名' in html:
        raise SystemExit('MerryCard leftovers in output')
    OUT.write_text(html, encoding='utf-8')
    print('wrote', OUT, len(html.encode('utf-8')), 'bytes')


if __name__ == '__main__':
    main()
