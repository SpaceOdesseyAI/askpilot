"""Apply one static, two-level navigation to all APP 制作 document pages."""
import argparse
from html import escape
from pathlib import Path
import re

GROUPS = (
    ('通用检查', (('ios-build-error-checklist.html', '错误合集检查'),)),
    ('TonePurge', (('ios-signing-guide.html', 'iOS 签名与 HBuilderX 调试指南'),)),
    ('NoteScope', (
        ('notescope-03-ops-commands.html', '03 运营命令手册（2026-12-09）'),
        ('notescope-04-ops-details.html', '04 运维技术细节（2026-12-09）'),
        ('notescope-05-testflight-upload.html', '05 TestFlight 打包上传（2026-12-09）'),
        ('notescope-06-release-cert-flow.html', '06 发布证书与 TestFlight 打包流程'),
        ('notescope-07-postmortem.html', '07 踩坑复盘（2026-12-10）'),
        ('notescope-08-recognition-latency.html', '08 识别延迟实测（2026-12-11）'),
        ('notescope-09-key-channels.html', '09 Key 通道实测（2026-12-11）'),
        ('notescope-10-deepseek-direct.html', '10 DeepSeek 官方直连实测（2026-12-11）'),
        ('notescope-11-aws-overseas.html', '11 海外部署（AWS）方案与缺口清单'),
    )),
    ('MerryCard', (('merrycard-ios-signing.html', 'iOS 签名与自定义基座'),)),
    ('AskPilot', (('askpilot-ios-signing.html', 'iOS 签名与自定义基座'),)),
)
PAGES = ('index.html', *(path for _, docs in GROUPS for path, _ in docs))
CSS = '<link rel="stylesheet" href="app-docs-navigation-v1.css">'
SCRIPT = '<script defer src="app-docs-navigation-v1.js"></script>'
SIDEBAR = re.compile(r'<aside class="(?:sidebar|side|app-docs-navigation)">.*?</aside>(?=\s*<main\b)', re.S)
MAIN_BODY = re.compile(r'(<main\b.*?</main>)', re.S)


def navigation(current):
    def link(path, label):
        active = ' aria-current="page"' if path == current else ''
        return f'<a href="{escape(path)}"{active}>{escape(label)}</a>'

    lines = ['<aside class="app-docs-navigation">',
             '<a class="docs-brand" href="index.html">APP<span>制作</span></a>',
             '<div class="nav-actions"><button class="nav-toggle" type="button" data-nav-toggle disabled aria-expanded="true">全部折叠</button></div>',
             '<nav aria-label="文档目录">', link('index.html', '文档首页')]
    for title, docs in GROUPS:
        lines.append(f'<details open><summary>{escape(title)}</summary><ul>')
        lines.extend(f'<li>{link(path, label)}</li>' for path, label in docs)
        lines.append('</ul></details>')
    lines.extend(('</nav>', '</aside>'))
    return '\n'.join(lines)


def transform(text, page):
    text, count = SIDEBAR.subn(lambda _: navigation(page), text)
    if count != 1:
        raise ValueError(f'{page}: expected one sidebar before main, found {count}')
    if '<div class="shell app-docs-layout">' not in text:
        if text.count('<div class="shell">') != 1:
            raise ValueError(f'{page}: expected one shell')
        text = text.replace('<div class="shell">', '<div class="shell app-docs-layout">', 1)
    if CSS not in text:
        if text.count('</head>') != 1:
            raise ValueError(f'{page}: expected one head')
        text = text.replace('</head>', CSS + '\n</head>', 1)
    if SCRIPT not in text:
        if text.count('</body>') != 1:
            raise ValueError(f'{page}: expected one body')
        text = text.replace('</body>', SCRIPT + '\n</body>', 1)
    return text


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    output = {}
    for name in PAGES:
        source = (args.source / name).read_text(encoding='utf-8')
        page = transform(source, name)
        source_main = MAIN_BODY.search(source)
        page_main = MAIN_BODY.search(page)
        assert source_main and page_main and source_main.group(1) == page_main.group(1), name
        assert transform(page, name) == page, name
        output[name] = page
    args.output.mkdir(parents=True, exist_ok=True)
    for name, page in output.items():
        (args.output / name).write_text(page, encoding='utf-8')
    css = Path(__file__).with_name('app-docs-navigation-v1.css').read_bytes()
    (args.output / 'app-docs-navigation-v1.css').write_bytes(css)
    js = Path(__file__).with_name('app-docs-navigation-v1.js').read_bytes()
    (args.output / 'app-docs-navigation-v1.js').write_bytes(js)
    print(f'Prepared {len(output)} pages; page bodies unchanged.')


if __name__ == '__main__':
    main()
