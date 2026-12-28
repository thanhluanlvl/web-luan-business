# -*- coding: utf-8 -*-
"""
Xử lý ảnh cho website (cần Pillow; chạy trên máy tiệm, kết quả nằm sẵn trong public/ nên Vercel không phải làm gì).

  python scripts/anh.py them <ảnh nguồn> <tên> [--cat 0.1,0,0.9,1] [--ti-le 4:3] [--tam 0.5,0.4] [--rong 1600] [--sang 1.05]
        cắt, thu nhỏ, bỏ thông tin máy ảnh, ghi public/anh/<tên>.webp
  python scripts/anh.py quet
        tạo các bản nhỏ (-400, -640, -800, -1080) cho mọi ảnh trang đang dùng, ghi kích thước vào src/data/anh.json,
        xóa bản nhỏ của ảnh không còn dùng (ảnh gốc thì giữ),
        tạo ảnh chia sẻ 1200x630 cho từng bài viết, từng trang dịch vụ vào public/anh/chia-se/
        (trang tiếng Anh chỉ có ảnh riêng khi ảnh đầu trang là hình vẽ chữ Anh, tên tệp có đuôi -en)

Ảnh nguồn không bị sửa.
"""
import io, json, os, re, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageEnhance, ImageOps

GOC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONG = os.path.join(GOC, 'public')
SO = os.path.join(GOC, 'src', 'data', 'anh.json')
NHO = (400, 640, 800, 1080)

def mo(p):
    im = ImageOps.exif_transpose(Image.open(p))
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA'); nen = Image.new('RGB', im.size, (255, 255, 255)); nen.paste(im, mask=im.split()[-1]); return nen
    return im.convert('RGB')

def cat_ti_le(im, ti_le, tam=(0.5, 0.5)):
    """Cắt về tỉ lệ rộng/cao cho trước, giữ quanh điểm tâm (0–1)."""
    w, h = im.size
    if w / h > ti_le: nw, nh = round(h * ti_le), h
    else: nw, nh = w, round(w / ti_le)
    x = min(max(round(w * tam[0] - nw / 2), 0), w - nw); y = min(max(round(h * tam[1] - nh / 2), 0), h - nh)
    return im.crop((x, y, x + nw, y + nh))

def thu(im, rong):
    return im if im.width <= rong else im.resize((rong, round(im.height * rong / im.width)), Image.LANCZOS)

def them(a):
    im = mo(a.nguon)
    if a.cat:
        l, t, r, b = map(float, a.cat.split(',')); im = im.crop((round(l * im.width), round(t * im.height), round(r * im.width), round(b * im.height)))
    if a.ti_le:
        x, y = map(float, a.ti_le.split(':')); im = cat_ti_le(im, x / y, tuple(map(float, a.tam.split(','))))
    if a.sang != 1: im = ImageEnhance.Brightness(im).enhance(a.sang)
    if a.tuong_phan != 1: im = ImageEnhance.Contrast(im).enhance(a.tuong_phan)
    im = thu(im, a.rong)
    ra = os.path.join(CONG, 'anh', a.ten + '.webp'); os.makedirs(os.path.dirname(ra), exist_ok=True)
    im.save(ra, 'WEBP', quality=82, method=6)
    print('%s %dx%d %d KB' % (os.path.relpath(ra, GOC).replace('\\', '/'), im.width, im.height, os.path.getsize(ra) // 1024))

def dang_dung():
    """Mọi ảnh .webp được nhắc tới trong src: viết đủ đường dẫn, hoặc chỉ viết tên như A('ten-anh') trong anhViec.js."""
    ds = set(); co = {f[:-5] for f in os.listdir(os.path.join(CONG, 'anh')) if f.endswith('.webp') and not re.search(r'-(%s)\.webp$' % '|'.join(map(str, NHO)), f)}
    for r, _, fs in os.walk(os.path.join(GOC, 'src')):
        for f in fs:
            if f.endswith(('.json', '.js', '.jsx')) and f != 'anh.json':
                chu = io.open(os.path.join(r, f), encoding='utf-8').read()
                ds.update(re.findall(r"""["'(](/[\w\-/.]+\.webp)""", chu))
                if not f.endswith('.json'): ds.update('/anh/%s.webp' % t for t in re.findall(r"""["']([a-z0-9][a-z0-9-]+)["']""", chu) if t in co)
    # Bộ sưu tập chỉ ghi ảnh lớn, ảnh thu nhỏ nằm cạnh với đuôi -nho
    ds.update(u[:-5] + '-nho.webp' for u in list(ds) if os.path.exists(os.path.join(CONG, u.lstrip('/')[:-5] + '-nho.webp')))
    return sorted(ds)

def lam_nho(url):
    p = os.path.join(CONG, url.lstrip('/').replace('/', os.sep))
    if not os.path.exists(p): return url, None
    im = Image.open(p); w, h = im.size; co = []
    for n in NHO:
        if n >= w * 0.9 or w < 600: continue
        ra = p[:-5] + '-%d.webp' % n
        if not os.path.exists(ra) or os.path.getmtime(ra) < os.path.getmtime(p):
            thu(im.convert('RGB'), n).save(ra, 'WEBP', quality=78, method=6)
        co.append(n)
    return url, [w, h, co]

HINH_VE = re.compile(r'so-do-|tu-dong-hoa-|man-(?!hinh-)')

def tron_hinh(im):
    """Sơ đồ, màn hình dựng lại: giữ trọn hình cho khỏi mất chữ, hai bên kéo dài màu nền ở mép ra cho đủ 1200x630."""
    rong = round(im.width * 630 / im.height)
    if rong >= 1200: return cat_ti_le(im, 1200 / 630).resize((1200, 630), Image.LANCZOS)
    im = im.resize((rong, 630), Image.LANCZOS); ra = Image.new('RGB', (1200, 630)); x = (1200 - rong) // 2
    ra.paste(im.crop((0, 0, 1, 630)).resize((x + 1, 630)), (0, 0))
    ra.paste(im.crop((rong - 1, 0, rong, 630)).resize((1200 - x - rong + 1, 630)), (x + rong - 1, 0))
    ra.paste(im, (x, 0)); return ra

def chia_se(viec):
    ten, url, tam = viec
    p = os.path.join(CONG, url.lstrip('/').replace('/', os.sep))
    ra = os.path.join(CONG, 'anh', 'chia-se', ten + '.jpg')
    if not os.path.exists(p): return 'THIẾU ' + url
    os.makedirs(os.path.dirname(ra), exist_ok=True)
    im = tron_hinh(mo(p)) if HINH_VE.match(os.path.basename(url)) else cat_ti_le(mo(p), 1200 / 630, tam).resize((1200, 630), Image.LANCZOS)
    im.save(ra, 'JPEG', quality=84, optimize=True, progressive=True)
    return None

def tam_cua(vi_tri):
    """'center 30%' → (0.5, 0.3)"""
    so = {'left': 0, 'center': 0.5, 'right': 1, 'top': 0, 'bottom': 1}
    ph = (vi_tri or 'center').split()
    gt = [so[x] if x in so else float(x.rstrip('%')) / 100 for x in ph]
    return (gt[0], gt[1] if len(gt) > 1 else 0.5)

def don_nho(so):
    """Xóa bản nhỏ do chính tệp này tạo mà anh.json không còn ghi. Chỉ đụng tệp có ảnh gốc nằm ngay cạnh."""
    bo = 0
    for tm in ('anh', 'the-thao'):
        d = os.path.join(CONG, tm)
        for f in os.listdir(d):
            m = re.match(r'(.+)-(%s)\.webp$' % '|'.join(map(str, NHO)), f)
            if m and os.path.exists(os.path.join(d, m.group(1) + '.webp')) and int(m.group(2)) not in so.get('/%s/%s.webp' % (tm, m.group(1)), [0, 0, []])[2]:
                os.remove(os.path.join(d, f)); bo += 1
    return bo

def quet():
    ds = dang_dung(); so = {}; thieu = []
    trang = []
    for tm in ('bai-viet', 'en/bai-viet'):
        tm = os.path.join(GOC, 'src', 'data', tm)
        for f in sorted(os.listdir(tm)):
            b = json.load(io.open(os.path.join(tm, f), encoding='utf-8')); trang.append((b['slug'], b['image'], b.get('imagePosition')))
    # Trang dịch vụ: hỏi thẳng tệp dữ liệu JavaScript
    ma = "Promise.all(['./src/data/dichVu.js','./src/data/en/dichVu.js'].map(t=>import(t))).then(b=>console.log(JSON.stringify(b.flatMap(m=>m.DICH_VU.map(p=>[p.slug,p.image,p.imagePosition||''])))))"
    r = subprocess.run(['node', '-e', ma], cwd=GOC, capture_output=True, text=True, encoding='utf-8', creationflags=0x08000000 if os.name == 'nt' else 0)
    if r.returncode: print('không đọc được dichVu.js:', r.stderr[-400:])
    else: trang += json.loads(r.stdout)
    # Hai bản Việt, Anh dùng chung ảnh thì chỉ làm một lần, theo bản tiếng Việt (đứng trước trong danh sách)
    chon = {}
    for s, i, v in trang: chon.setdefault(s + ('-en' if i.endswith('-en.webp') else ''), (i, v))
    viec = [(s, i, tam_cua(v)) for s, (i, v) in chon.items()]
    with ProcessPoolExecutor(8) as ex:
        for url, kq in ex.map(lam_nho, ds):
            if kq: so[url] = kq
            else: thieu.append(url)
        for x in ex.map(chia_se, viec):
            if x: thieu.append(x)
    io.open(SO, 'w', encoding='utf-8', newline='\n').write('{\n' + ',\n'.join('  %s: %s' % (json.dumps(k), json.dumps(v)) for k, v in so.items()) + '\n}\n')
    print('%d ảnh, %d ảnh chia sẻ, xóa %d bản nhỏ thừa' % (len(so), len(viec), don_nho(so)))
    if thieu: print('THIẾU:', *thieu, sep='\n  '); sys.exit(1)

if __name__ == '__main__':
    import argparse
    if hasattr(sys.stdout, 'reconfigure'): sys.stdout.reconfigure(encoding='utf-8')
    p = argparse.ArgumentParser(); s = p.add_subparsers(dest='viec', required=True)
    t = s.add_parser('them'); t.add_argument('nguon'); t.add_argument('ten'); t.add_argument('--cat'); t.add_argument('--ti-le', dest='ti_le'); t.add_argument('--tam', default='0.5,0.5')
    t.add_argument('--rong', type=int, default=1600); t.add_argument('--sang', type=float, default=1); t.add_argument('--tuong-phan', dest='tuong_phan', type=float, default=1)
    s.add_parser('quet')
    a = p.parse_args()
    them(a) if a.viec == 'them' else quet()
