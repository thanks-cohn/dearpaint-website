import socialPreview from './assets/dearpaint.png.png';
import editor from './assets/01-editor.webp';
import preview from './assets/02-preview.webp';
import hero from './assets/hero.webp';
import draw from './assets/draw.webp';
import layers from './assets/layers.webp';
import exportArt from './assets/export.webp';

const origin = 'https://dearpaint.online';
const chromeStore = 'https://chromewebstore.google.com/detail/dearpaint/mmaccjgofofoeeldfdcceccojnflmiep';
const socialImage = origin + '/assets/dearpaint.png.png';
const assets = new Map([
  ['/assets/dearpaint.png.png', socialPreview],
  ['/assets/01-editor.webp', editor],
  ['/assets/02-preview.webp', preview],
  ['/assets/hero.webp', hero],
  ['/assets/draw.webp', draw],
  ['/assets/layers.webp', layers],
  ['/assets/export.webp', exportArt],
]);

// Google Fonts Finger Paint, text=DearPaint. Original subset and SIL OFL license.
const wordmarkFont = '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';
const wordmarkLicense = "Copyright (c) 2011 by Ralph du Carrois, with Reserved Font Name 'Finger Paint'\r\n\r\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\r\nThis license is copied below, and is also available with a FAQ at:\r\nhttp://scripts.sil.org/OFL\r\n\r\n\r\n-----------------------------------------------------------\r\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\r\n-----------------------------------------------------------\r\n\r\nPREAMBLE\r\nThe goals of the Open Font License (OFL) are to stimulate worldwide\r\ndevelopment of collaborative font projects, to support the font creation\r\nefforts of academic and linguistic communities, and to provide a free and\r\nopen framework in which fonts may be shared and improved in partnership\r\nwith others.\r\n\r\nThe OFL allows the licensed fonts to be used, studied, modified and\r\nredistributed freely as long as they are not sold by themselves. The\r\nfonts, including any derivative works, can be bundled, embedded, \r\nredistributed and/or sold with any software provided that any reserved\r\nnames are not used by derivative works. The fonts and derivatives,\r\nhowever, cannot be released under any other type of license. The\r\nrequirement for fonts to remain under this license does not apply\r\nto any document created using the fonts or their derivatives.\r\n\r\nDEFINITIONS\r\n\"Font Software\" refers to the set of files released by the Copyright\r\nHolder(s) under this license and clearly marked as such. This may\r\ninclude source files, build scripts and documentation.\r\n\r\n\"Reserved Font Name\" refers to any names specified as such after the\r\ncopyright statement(s).\r\n\r\n\"Original Version\" refers to the collection of Font Software components as\r\ndistributed by the Copyright Holder(s).\r\n\r\n\"Modified Version\" refers to any derivative made by adding to, deleting,\r\nor substituting -- in part or in whole -- any of the components of the\r\nOriginal Version, by changing formats or by porting the Font Software to a\r\nnew environment.\r\n\r\n\"Author\" refers to any designer, engineer, programmer, technical\r\nwriter or other person who contributed to the Font Software.\r\n\r\nPERMISSION & CONDITIONS\r\nPermission is hereby granted, free of charge, to any person obtaining\r\na copy of the Font Software, to use, study, copy, merge, embed, modify,\r\nredistribute, and sell modified and unmodified copies of the Font\r\nSoftware, subject to the following conditions:\r\n\r\n1) Neither the Font Software nor any of its individual components,\r\nin Original or Modified Versions, may be sold by itself.\r\n\r\n2) Original or Modified Versions of the Font Software may be bundled,\r\nredistributed and/or sold with any software, provided that each copy\r\ncontains the above copyright notice and this license. These can be\r\nincluded either as stand-alone text files, human-readable headers or\r\nin the appropriate machine-readable metadata fields within text or\r\nbinary files as long as those fields can be easily viewed by the user.\r\n\r\n3) No Modified Version of the Font Software may use the Reserved Font\r\nName(s) unless explicit written permission is granted by the corresponding\r\nCopyright Holder. This restriction only applies to the primary font name as\r\npresented to the users.\r\n\r\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\r\nSoftware shall not be used to promote, endorse or advertise any\r\nModified Version, except to acknowledge the contribution(s) of the\r\nCopyright Holder(s) and the Author(s) or with their explicit written\r\npermission.\r\n\r\n5) The Font Software, modified or unmodified, in part or in whole,\r\nmust be distributed entirely under this license, and must not be\r\ndistributed under any other license. The requirement for fonts to\r\nremain under this license does not apply to any document created\r\nusing the Font Software.\r\n\r\nTERMINATION\r\nThis license becomes null and void if any of the above conditions are\r\nnot met.\r\n\r\nDISCLAIMER\r\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\r\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\r\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\r\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\r\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\r\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\r\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\r\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\r\nOTHER DEALINGS IN THE FONT SOFTWARE.";
const css = `
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:#f8f7f2;color:#20241f;font:16px/1.6 system-ui,sans-serif}
a{color:inherit;text-decoration:none}
a:focus-visible{outline:3px solid #467c60;outline-offset:5px}
.wrap{max-width:1280px;margin:auto;padding:0 5%}
header{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:26px 0;border-bottom:1px solid #d9dbd3}
@font-face{font-family:"Finger Paint";src:url("/assets/finger-paint.ttf") format("truetype");font-weight:400;font-display:swap}
.brand{font:400 clamp(29px,3vw,36px)/1.25 "Finger Paint",system-ui,sans-serif;white-space:nowrap;text-decoration:none}
.brand span:nth-child(1){color:#bc3933}
.brand span:nth-child(2){color:#99500b}
.brand span:nth-child(3){color:#32714c}
.brand span:nth-child(4){color:#265f9a}
.brand span:nth-child(5){color:#813d83}
.brand span:nth-child(6){color:#ba375b}
.brand span:nth-child(7){color:#a9520a}
.brand span:nth-child(8){color:#167065}
.brand span:nth-child(9){color:#484c96}
nav,.footer-links{display:flex;gap:24px;flex-wrap:wrap;font-size:14px;font-weight:600}
nav a:hover,nav a[aria-current],.footer-links a:hover,.footer-links a[aria-current]{text-decoration:underline;text-underline-offset:6px}
.kicker{font:600 12px/1.5 monospace;letter-spacing:.15em;text-transform:uppercase}
h1,h2,h3,p{margin-top:0}
h1{font-size:clamp(48px,6vw,90px);line-height:.99;letter-spacing:-.075em;font-weight:650;margin:22px 0 30px;overflow-wrap:break-word}
p.lead{font-size:clamp(18px,2vw,24px);max-width:650px;color:#4c5149}
.section-label{display:flex;justify-content:space-between;border-top:1px solid #d9dbd3;padding:20px 0}
.art{background:#f6d9a8;display:grid;place-items:center;overflow:hidden;min-height:440px;position:relative;border-radius:28px}
.art:before{content:'';position:absolute;width:65%;aspect-ratio:1;border:1px solid #ffffffa0;border-radius:50%}
.art img{position:relative;width:90%;height:390px;object-fit:contain;filter:drop-shadow(0 12px 16px #00000012)}
.hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:50px;align-items:center;padding:70px 0}.hero>div{min-width:0}
.btn{display:inline-block;padding:14px 22px;border-radius:100px;background:#20241f;color:white;font-weight:650;margin:6px 8px 6px 0}
.btn.alt{background:transparent;color:#20241f;border:1px solid #a7aca2}
.features{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin:30px 0 60px}
.features article{border-top:1px solid #aeb3a8;padding:24px 0;min-width:0}
.features h3{font-size:26px;letter-spacing:-.04em}
.step-art{display:block;width:100%;height:210px;object-fit:contain;background:#f6d9a8;border-radius:18px;margin:0 0 22px}
.panel{padding:32px;border-radius:20px;background:#fff;border:1px solid #d9dbd3;margin:24px 0}
.panel h2{font-size:clamp(26px,3.5vw,42px);line-height:1.12;letter-spacing:-.045em;margin-bottom:14px}
.panel p:last-child,.panel ol:last-child{margin-bottom:0}
.policy{max-width:820px;padding:56px 0 10px;overflow-wrap:anywhere}
.policy h1{font-size:clamp(42px,6vw,76px)}
.policy h2{font-size:clamp(23px,3vw,31px);line-height:1.22;letter-spacing:-.035em;margin:36px 0 12px;border-top:1px solid #d9dbd3;padding-top:22px}
.policy h3{font-size:20px;margin:22px 0 8px}
.policy ul,.policy ol,.panel ol{padding-left:1.4em}
.policy li,.panel li{margin:.4em 0}
.policy a,.panel p a,.panel li a{color:#315c46;text-decoration:underline;text-underline-offset:3px}
.updated{color:#50564d;font-size:14px}
.notice{background:#f6e5c8;border:1px solid #d8c3a1;border-radius:16px;padding:20px;margin:24px 0}
.notice p:last-child{margin-bottom:0}
footer{border-top:1px solid #d9dbd3;padding:30px 0;margin-top:70px;display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;color:#50564d;font-size:13px}
.footer-links{gap:16px;font-size:13px}
.skip{position:absolute;top:-80px;left:5%;padding:12px;background:#fff;z-index:2}
.skip:focus{top:8px}
.forever{margin:clamp(40px,6vw,84px) 0 28px;padding:clamp(18px,3vw,42px);background:#e4f0e9;border-radius:24px;color:#173f35}
.forever h2{font-size:clamp(36px,5vw,70px);letter-spacing:-.06em;line-height:1.1;margin:10px 0 16px}
.forever p{max-width:60ch;font-size:clamp(17px,1.6vw,21px);margin-bottom:32px}
.free-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.free-grid article{background:#fffefa;border-radius:15px;padding:clamp(16px,1.8vw,25px);color:#222c27}
.free-grid h3{display:flex;align-items:center;gap:10px;margin:0 0 16px;font-size:21px;line-height:1.2;letter-spacing:-.035em}
.free-grid h3:before{content:"";width:15px;height:15px;border-radius:60% 40% 55% 45%;background:var(--paint);flex:none}
.free-grid ul{list-style:none;padding:0;margin:0}
.free-grid li{border-top:1px solid #e3e8e2;padding:10px 0 10px 21px;position:relative;font-size:15px;line-height:1.45}
.free-grid li:before{content:"✓";position:absolute;left:0;color:#266353;font-weight:700}
@media(max-width:1050px){.free-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:670px){.free-grid{grid-template-columns:1fr}}
.studio,.upgrade,.bench{display:grid;align-items:center;grid-template-columns:1fr 1fr;gap:5%;padding:5% 0}
.studio h1{font-size:clamp(40px,6vw,84px);max-width:12ch}
.catch{margin:0;background-color:#bfe3da;background-image:radial-gradient(#61978b80 1px,transparent 1px);background-size:18px 18px;border-radius:24px;position:relative;aspect-ratio:1}
.catch img{position:absolute;object-fit:contain;inset:7%;width:86%;height:86%}
.bench{align-items:start;gap:0 6%;padding-top:0}
.bench>div{border-top:1px solid #99aa9e;padding:32px 0}
.bench .kicker{color:#34685b}
.bench h2,.upgrade h2{font-size:clamp(26px,3vw,42px);letter-spacing:-.05em;line-height:1.1;margin:12px 0}
.bench p,.upgrade p{font-size:18px;max-width:48ch;margin-bottom:0}
.upgrade{background:#f6d9a8;border-radius:24px;padding:5%;grid-template-columns:30% 1fr}
.upgrade img{width:100%;height:auto}
#checkout{padding-top:8px}
@media(max-width:760px){.bench,.studio,.upgrade{grid-template-columns:1fr;gap:0}.studio{padding:40px 0}.catch{margin-top:24px}.upgrade{padding:24px}.upgrade img{width:44%;margin:0 auto 18px}.bench>div{padding:24px 0}.primary-nav{column-gap:12px}}
@media(max-width:760px){header{align-items:flex-start;flex-direction:column}nav{gap:16px}.hero,.features{grid-template-columns:minmax(0,1fr)}.hero{gap:24px;padding:40px 0}.art{min-height:300px}.art img{height:280px}.policy{padding:35px 0 0}.panel{padding:22px}footer{margin-top:46px}}
@media(max-width:380px){.hero h1{font-size:42px;overflow-wrap:anywhere}}

:root{--ink:#183f36;--paper:#fcfaf4;--rule:#ccd7cc}
body{background:var(--paper);color:#192e29;line-height:1.65}
.wrap{max-width:1340px}
header{padding:24px 0}
nav a[aria-current]{color:#24654e;text-decoration-thickness:2px}
.hero,.studio{padding:clamp(44px,6vw,86px) 0;grid-template-columns:1.12fr 1fr}
h1,.studio h1{font-size:clamp(48px,6vw,86px);letter-spacing:-.065em;line-height:1.03;text-wrap:balance}
h1 em{font-family:Georgia,serif;font-weight:400;color:#22664e;letter-spacing:-.055em}
.kicker{color:#346153;letter-spacing:.13em}
.lead{line-height:1.48}
.btn{background:var(--ink);border-radius:9px;padding:13px 21px}
.btn:hover{background:#265e4d;color:white}
.art,.catch{border-radius:18px;background-color:#ffdda6;background-image:linear-gradient(#fff5 1px,transparent 1px),linear-gradient(90deg,#fff5 1px,transparent 1px);background-size:24px 24px}
.catch{background-color:#bfe3da}
.art:before{display:none}
.step-art{background:transparent;height:160px}
.features article{border:0;padding:0}
.features h3{margin:8px 0}
.showcase{display:grid;grid-template-columns:1.8fr 1fr;background:#163e36;color:white;padding:clamp(20px,4vw,54px);align-items:center;gap:5%;border-radius:18px;margin:24px 0 54px}
.showcase img{display:block;width:100%;height:auto;border-radius:8px;box-shadow:0 16px 32px #041c194d}
.showcase h2{font-size:clamp(28px,3vw,44px);line-height:1.1;letter-spacing:-.04em;margin:16px 0}
.showcase .kicker{color:#ffda96}
.showcase a,.bench a,main>p a{text-decoration:underline;text-underline-offset:4px}
.showcase p{color:#e2eee9}
.policy{margin:auto;max-width:800px;padding-top:clamp(36px,6vw,80px)}
.policy h1{font-size:clamp(40px,5vw,68px)}
.policy h2{color:var(--ink);margin-top:44px}
.policy p,.policy li{font-size:17px}
.policy li{margin:.7em 0}
.notice{border:0;border-left:4px solid #267359;background:#e7f1e8;border-radius:0 12px 12px 0}
.panel,.forever,.free-grid article,.upgrade{border-radius:14px}
.bench h2{font-size:clamp(26px,2.6vw,36px)}
.bench p{color:#41524b}
:target{scroll-margin-top:24px}
@media(max-width:850px){.hero,.studio,.showcase{grid-template-columns:1fr;gap:24px}.art{min-height:0}.art img{height:300px}.catch{aspect-ratio:1.4}.showcase div{grid-row:1}.showcase p{margin-bottom:8px}.policy p,.policy li{font-size:16px}.primary-nav{gap:10px 16px}.btn{font-size:15px;padding:12px 15px}.hero h1,.studio h1{font-size:clamp(40px,10vw,64px)}}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important}}
`;

const navItems = [['/', 'Home'], ['/plus', 'DearPaint+'], ['/privacy', 'Privacy'], ['/terms', 'Terms'], ['/support', 'Support']];
const nav = (path, cls, footer = false) => '<nav class="' + cls + '" aria-label="' + (footer ? 'Footer' : 'Primary') + '">' +
  navItems.map(([url, label]) => '<a href="' + url + '"' + (path === url ? ' aria-current="page"' : '') + '>' +
    (footer && url === '/privacy' ? 'Privacy Policy' : footer && url === '/terms' ? 'Terms of Service' : label) + '</a>').join('') + '</nav>';

const features = [
  ['draw', 'Draw freely', 'Sketch with Brush or Pencil, shape a line with Bézier handles, then color it with the Paint Bucket.'],
  ['layers', 'Build in layers', 'Keep your ink, colors, text and photos editable. Arrange and revise each piece independently.'],
  ['export', 'Save and share', 'Save an editable project and export PNG, JPEG or WebP at full resolution, without a watermark.'],
];
const homepage = `
<section class="hero"><div><span class="kicker">DearPaint · Chrome extension</span><h1>Make a little<br><em>masterpiece.</em></h1>
<p class="lead">Sketch, color and edit photos in a Chrome tab. Work offline, keep your layers editable and export without a watermark. Your artwork stays on your device.</p>
<a class="btn" href="${chromeStore}">Add to Chrome — Free</a><a class="btn alt" href="#how">How it works</a><a class="btn alt" href="/plus">Explore DearPaint+</a></div>
<div class="art"><img src="/assets/hero.webp" width="940" height="1000" alt="DearPaint original mascot artwork" decoding="async"></div></section>
<div id="how" class="section-label kicker">How it works</div>
<section class="features" aria-label="Editor features">${features.map(([name, title, detail], i) =>
  '<article><img class="step-art" loading="lazy" decoding="async" alt="" src="/assets/' + name + '.webp"><span class="kicker">0' +
  (i + 1) + '</span><h3>' + title + '</h3><p>' + detail + '</p></article>').join('')}</section>
<section class="showcase"><a href="/assets/01-editor.webp"><img src="/assets/01-editor.webp" width="880" height="550" alt="Open a larger view of the fox drawing and layer controls in DearPaint"></a>
<div><span class="kicker">Inside DearPaint · 0.4.3</span><h2>Keep the ink. Change the colors.</h2><p>Lock your outline, add a layer beneath it and use the Paint Bucket to fill the shapes. Adjust gap closing for small breaks in your lines.</p><a href="#free-title">See the free tools ↓</a></div></section>
<section class="panel" id="welcome"><h2>Welcome to DearPaint.</h2>
<p>If you just installed DearPaint, pin it from Chrome’s Extensions menu, then click its icon to open a new editor tab. Choose Screen Glow or Floppy Days. Use <strong>Save Project</strong> to keep separate editable files before closing a tab.</p>
<p><a href="/support#install">Installation and editing help</a> · <a href="/privacy">What DearPaint can access</a></p></section>
<p><a href="/plus#checkout">Returning from checkout? Check your license</a></p>
<section class="forever" aria-labelledby="free-title">
<span class="kicker">Included with DearPaint · No paywall for drawing</span>
<h2 id="free-title">Free For All!</h2>
<p>Sketch a character, bend its outlines, fill in the colors, add lettering, save your layers and export a finished image. No account, payment, watermark or subscription required for everyday drawing.</p>
<div class="free-grid">
<article style="--paint:#dc6347"><h3>Drawing &amp; curves</h3><ul><li>Brush, Pencil and Eraser</li><li>Draw straight lines and editable Bézier curves</li><li>Adjust curve handles and close paths</li><li>Choose path strokes and fills</li><li>Draw geometric and decorative shapes</li><li>Undo and redo your drawing</li></ul></article>
<article style="--paint:#e6a02c"><h3>Color your artwork</h3><ul><li>Fill closed shapes with the Paint Bucket</li><li>Sample visible or reference-layer boundaries</li><li>Color on a separate layer beneath locked ink</li><li>Adjust fill tolerance and gap closing</li><li>Pick colors with the Eyedropper</li><li>Use basic gradients and color adjustments</li></ul></article>
<article style="--paint:#458d77"><h3>Selections &amp; details</h3><ul><li>Rectangular selections, Lasso and Magic Wand</li><li>Copy, cut, paste, move or delete selections</li><li>Add and edit text with local fonts</li><li>Clone details and replace colors</li><li>Resize, rotate and flip artwork</li><li>Crop and adjust the canvas</li></ul></article>
<article style="--paint:#537fb2"><h3>Editable layers</h3><ul><li>Create, rename and reorder layers</li><li>Duplicate and transform individual layers</li><li>Keep outlines above editable color layers</li><li>Use layer groups, visibility and locks</li><li>Edit masks, align and distribute layers</li><li>Save curves and layers in a project file</li></ul></article>
<article style="--paint:#9666aa"><h3>Your workspace</h3><ul><li>Create and edit without an account</li><li>Draw offline after installation</li><li>Open projects in separate tabs</li><li>Zoom, pan and inspect at actual size</li><li>Choose Screen Glow or Floppy Days</li><li>Print or use manual Quick Save and Quick Load</li></ul></article>
<article style="--paint:#cd5973"><h3>Projects &amp; export</h3><ul><li>Start with a blank canvas or local image</li><li>Save and reopen an editable project</li><li>Keep separate project files as backups</li><li>Export full-resolution PNG or JPEG</li><li>Export WebP, including transparent artwork where supported</li><li>No watermark or artificial paid export cap</li></ul></article>
</div>
<p style="margin:24px 0 0;font-size:15px">Quick Save uses a single local slot that another tab can overwrite. It is not automatic crash recovery. Save separate project files to keep your artwork safe.</p>
</section>`;

const plus = `
<section class="studio">
 <div><span class="kicker">DearPaint+ &nbsp; / &nbsp; Creative finishing toolkit</span>
 <h1>Give your work <em>its finish.</em></h1>
 <p class="lead">Your drawing tools stay free. DearPaint+ adds reusable finishing looks, precise retouching, creative effects and batch processing. Preview a look on your own artwork before you decide. Your files stay on your device.</p>
 <a class="btn" href="#tools">Explore DearPaint+ features ↓</a> <a href="#upgrade">How to upgrade</a></div>
 <figure class="catch"><img src="/assets/export.webp" alt="DearPaint’s ruler fishing for a catch" width="931" height="1000"></figure>
</section>
<section class="showcase"><a href="/assets/02-preview.webp"><img src="/assets/02-preview.webp" width="880" height="550" alt="Open a larger view of White vinyl previewed on a fox illustration"></a><div><span class="kicker">Try Plus · Free preview</span><h2>See it on your own artwork.</h2><p>Choose White vinyl to outline a sticker. Compare the preview with your original. Press Escape to leave it unchanged.</p><a href="#compare">Compare Free and Plus ↓</a></div></section>
<section id="tools" class="bench" aria-label="DearPaint+ features">
<div><span class="kicker">01 &nbsp; / &nbsp; Sticker finishes</span><h2>Give your art a sticker-ready look</h2><p>Preview a white vinyl-style border and a soft shadow on your drawing. Adjust the look and apply it when you are happy. </p></div>
<div><span class="kicker">02 &nbsp; / &nbsp; Lettering</span><h2>Neon and poster-style titles</h2><p>Give editable lettering a neon glow or a dimensional finish. Rework the words and reuse a saved style without rebuilding the whole title.</p></div>
<div><span class="kicker">03 &nbsp; / &nbsp; Photo finishing</span><h2>A new mood for your photos</h2><p>Try warm film and other named color finishes, preview the change, then revisit an editable photo grade. Keep the original artwork intact until you apply.</p></div>
<div><span class="kicker">04 &nbsp; / &nbsp; Live comparison</span><h2>See the difference first</h2><p>Use Try Plus to compare a preview on your own drawing, text or photo. Cancel without changing the original. Applying and saving paid looks requires DearPaint+.</p></div>
<div><span class="kicker">05 &nbsp; / &nbsp; Layer styles</span><h2>Dress up every layer</h2><p>Combine advanced borders, shadows, glows and layered style effects. Copy or clear a paid look, and reuse a saved look on another project.</p></div>
<div><span class="kicker">06 &nbsp; / &nbsp; Retouching</span><h2>Heal and Remove</h2><p>Blend a small blemish into its surroundings with Heal or fill the space left by an unwanted detail with Remove. Both run on your device.</p></div>
<div><span class="kicker">07 &nbsp; / &nbsp; Color control</span><h2>Levels and tonal Curves</h2><p>Fine-tune an image using a histogram, Levels and tonal Curves. These photo adjustments are separate from the free Bézier drawing tool.</p></div>
<div><span class="kicker">08 &nbsp; / &nbsp; Non-destructive edits</span><h2>Editable adjustment layers</h2><p>Adjust exposure, color balance or saturation on a separate layer. Come back later to refine the result.</p></div>
<div><span class="kicker">09 &nbsp; / &nbsp; Creative effects</span><h2>Explore the effects gallery</h2><p>Search and preview effects such as mosaic, oil, pencil-sketch, vignette, grain, emboss and motion or lens blur.</p></div>
<div><span class="kicker">10 &nbsp; / &nbsp; Illustration effects</span><h2>Radial patterns and repeats</h2><p>Explore radial drawing effects for decorative motifs and repeated designs. Basic horizontal and vertical mirrors remain free.</p></div>
<div><span class="kicker">11 &nbsp; / &nbsp; Batch Studio</span><h2>Batch conversion</h2><p>Resize, convert and export multiple local images, apply compatible batch operations and reuse a saved recipe. Keep your original files and export copies.</p></div>
</section>
<section class="panel" id="compare"><h2>Free or Plus?</h2>
<p><strong>Free For All!</strong> The free editor includes drawing, Bézier paths, Lasso, Magic Wand, Clone, color replacement, layer masks, alignment, editable projects and watermark-free PNG, JPEG and WebP exports. <a href="/#free-title">Browse free tools</a>.</p>
<p><strong>DearPaint+</strong> adds applying and saving looks, Heal and Remove, tonal Curves, adjustment layers, creative effects and batch processing.</p></section>
<section id="upgrade" class="upgrade"><img loading="lazy" width="1000" height="1000" src="/assets/layers.webp" alt=""><div>
<span class="kicker">DearPaint+ &nbsp; / &nbsp; Up to three installations</span>
<h2>$2.99 USD · one-time purchase</h2>
<p>No subscription or automatic renewal. Your free drawing tools, layered projects and standard exports remain yours to use.</p>
<p>Open DearPaint and choose <strong>DearPaint+ $2.99</strong> or <strong>Try Plus</strong> in the editor. Confirm the total in Stripe Checkout, and use an email you can access for your recovery code. The free previews do not charge you.</p>
<p>Connect to purchase, restore or refresh your license. Once verified, Plus works offline for up to 72 hours from issuance. <a href="/terms#purchase">Read purchase and refund terms</a>.</p></div></section>
<section id="checkout" class="policy"><h2>Returning from checkout?</h2>
<p>In the editor, open <strong>Restore purchase</strong> or <strong>Manage license</strong> and choose <strong>Check license</strong>. Only verified payment activates DearPaint+. Confirmation can take a moment. Once activated, open a new editor tab or save your work before refreshing.</p>
<p>Closed Stripe without paying? Choose <strong>Resume checkout</strong> to finish, or <strong>Cancel checkout</strong> and wait for confirmation. Once cancelled, you can keep editing for free or restore an existing purchase.</p>
<p>Tinker and Company is the seller. Purchases are non-refundable except where required by applicable law.</p>
<p><a href="/support#licensing">License and recovery help</a> · <a href="/terms">Purchase conditions</a></p></section>`;

const privacy = `
<article class="policy"><h1>Privacy Policy</h1><p class="updated">Last updated: December 31, 2026</p>
<p>DearPaint is a local image-editing Chrome extension with optional DearPaint+ licensing. This policy covers the extension and its official website, dearpaint.online, operated by Tinker and Company, Texas, United States. Tinker and Company is the merchant of record for optional purchases.</p>
<div class="notice"><p><strong>What the extension can access</strong></p><p>Clicking the icon opens an editor without reading the page you are viewing. The only host permission covers <code>baracrmlfizliuujmdez.supabase.co</code> for price confirmation, checkout, restoration and license checks.</p></div>
<h2>Local editing and storage</h2>
<p>Clipboard edits and rendering happen locally. Quick Save may store a copy of your artwork in the browser profile. Saved looks and preferences can also persist there. Another tab can replace that Quick Save copy.</p>
<p>Images you open, drawing strokes, layers, text, editor history, projects and exports are processed on your device. DearPaint does not send your artwork, image contents or exports to the licensing service. No account is required for ordinary free editing.</p>
<p>Chrome stores preferences (including skin), a first-install welcome marker and installation licensing material locally. This includes a randomly generated recovery code, an installation key pair (the private key is non-exportable), the public key, pending purchase state and signed entitlement information when applicable. This state is stored in the browser profile, including IndexedDB. Removing the extension, clearing its data or changing profiles can remove access to local state. Save your projects and keep any issued recovery code privately before doing so.</p>
<h2>Installation and website visits</h2>
<p>DearPaint automatically opens this homepage once upon first installation. Restarting Chrome or updating the extension does not repeatedly open it. Clicking the extension icon opens a local editor tab.</p>
<p>The website is hosted by Cloudflare. Ordinary HTTPS requests expose connection information such as IP address, browser user agent and requested URL to the hosting and network providers. The website does not use advertising, third-party analytics scripts, tracking cookies, forms or remote artwork requests. It does not collect payment or recovery details, and does not read extension storage. Cloudflare may process request information to deliver and secure the site.</p>
<h2>Optional licensing and network requests</h2>
<p>Idle free editing does not need a licensing network request. Choosing checkout, checking a pending or existing purchase, restoring a purchase or refreshing a license can contact the DearPaint production licensing service, hosted by Supabase, over HTTPS. Licenses may refresh automatically while an editor is open, including when it regains focus. A local signed license can verify offline for a limited period.</p>
<p>Requests can include the installation public key, fingerprint or installation identifier, signed request, timestamp and unique request ID, purchase or license identifiers, selected offer information and a recovery code when needed. The private signing key remains on your device. Service records include transaction and event references, entitlement and activation state, installation slots, anti-abuse and replay-prevention records, recovery-code hashes and encrypted recovery-email jobs. These are used to fulfill, verify, secure, refresh and restore licenses, prevent fraud or replay and resolve payment or support issues.</p>
<h2>Service providers and data sharing</h2>
<ul>
<li><strong>Cloudflare:</strong> hosts this website and handles ordinary delivery and security-related request information.</li>
<li><strong>Supabase:</strong> hosts the licensing service and database, including order and event references, installation slots, entitlements, recovery hashes and encrypted recovery-mail jobs.</li>
<li><strong>Stripe:</strong> Stripe hosts Checkout, processes payment and customer details, and supplies payment, refund and dispute information to the licensing service. Payment-card numbers are entered on Stripe’s hosted page, not in the editor or this website.</li>
<li><strong>Resend:</strong> receives the purchaser’s email address and the recovery message to deliver license recovery information after a verified purchase.</li>
</ul>
<p>These services may process information in countries other than your own. Their handling of information is also described in their respective privacy policies: <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare</a>, <a href="https://supabase.com/privacy">Supabase</a>, <a href="https://stripe.com/privacy">Stripe</a> and <a href="https://resend.com/legal/privacy-policy">Resend</a>.</p>
<h2>Retention and security</h2>
<p>Local browser data remains until it is cleared or removed; separately saved files remain under your control. Recovery-mail jobs expire for sending after 30 days; expiration is not a promise of deletion. This period does not apply to entitlement, order, event, transaction, installation, provider-log or backup records.  License and payment data is needed for ongoing verification, recovery, fraud prevention and applicable legal obligations; exact production retention and deletion schedules, including provider logs and backups, have not yet been published.</p>
<p>Licensing uses HTTPS, signed requests and installation-bound signed entitlement verification. Recovery codes are hashed for lookup; mail jobs contain encrypted recovery material. These safeguards reduce risk but do not guarantee absolute security. Keep recovery codes private.</p>
<h2>Support requests</h2><p>If you email support, we receive your email address and the information you choose to send. We use it to respond and investigate the issue. For activation problems, we may request your installation ID. Do not send artwork, payment card details or recovery codes.</p>
<h2>Your choices and rights</h2>
<p>You can use free local editing without initiating checkout or restoration, save and delete your own files, and remove DearPaint or clear its browser data. Removing local data does not itself delete server-side purchase or entitlement records. Depending on applicable law, you may have rights to access, correct, delete or restrict processing of personal information, or object to its use. Requests may be subject to verification and legal or legitimate license-record requirements.</p>
<p>For privacy questions or to exercise applicable rights, email <a href="mailto:developer@tinker.services">developer@tinker.services</a>. Describe your request without sending recovery codes, private keys, card details or artwork. We may need to verify your identity before acting on a request. See <a href="/support#contact">private support</a>.</p>
<h2>Chrome Web Store data use</h2>
<p>DearPaint uses extension user data for local image editing and the optional license operations described above, not for advertising or sale of editor data. The extension has no content scripts or broad website access. Its production host permission is limited to the licensing service; it does not require access to your browsing history. DearPaint limits its use of extension user data to the purposes described in this policy in accordance with the <a href="https://developer.chrome.com/docs/webstore/program-policies/limited-use">Chrome Web Store User Data Policy, including its Limited Use requirements</a>.</p>
</article>`;

const terms = `
<article class="policy"><h1>Terms of Service</h1><p class="updated">Last updated: December 31, 2026</p>
<p>These terms describe use of the DearPaint extension and website, operated by Tinker and Company, Texas, United States, and the conditions for optional DearPaint+ licensing. Tinker and Company is the seller and merchant of record.</p>
<h2>Free editing</h2>
<p>DearPaint enables local image editing in independent browser tabs, with editable layers, Screen Glow and Floppy Days skins, project saving and PNG, JPEG and WebP exports. You are responsible for saving your work before closing a tab or clearing browser data and maintaining backups of important files. Use DearPaint only for lawful purposes, and edit or export material you own or have permission to use.</p>
<p>Quick Save is manual and shared across editor tabs. It does not provide automatic recovery. Local fonts must be available when reopening projects.</p>
<h2 id="purchase">Optional DearPaint+ purchase</h2>
<p>Preview looks for free. Plus lets you apply and save them, retouch images with Heal and Remove, and process batches. <a href="/plus#compare">Compare the features</a>.</p>
<p>DearPaint+ is an optional $2.99 USD one-time purchase, not a subscription or annual fee, with up to three installation slots per license. Paid tools require a verified installation-bound license. Reinstallation or switching browser profiles may use a different slot. Check the offer and total in Stripe Checkout before paying. Google does not sell DearPaint+ or process the payment.</p>
<p>Only a verified eligible payment activates premium access. Returning to this site does not confirm payment. Closing Stripe can leave checkout pending. Resume checkout continues the same purchase. Cancel checkout ends an unpaid session after confirmation and does not refund a completed payment. Do not make a second payment merely because confirmation is delayed.</p>
<h2>Verification, offline use and recovery</h2>
<p>Signed offline verification lasts up to 72 hours from issuance and normally refreshes after 24 hours while the editor is open and online. A requirement to reconnect for verification does not by itself end ownership. Access may be unavailable while the license cannot be verified. Keep your private recovery code safely; use it in the extension’s Restore purchase dialog on another installation within the slot limit.</p>
<p>Payment refunds, disputes, failed or ineligible payments can affect verified entitlement, including suspension or revocation. A later verified resolution may restore eligibility. The recovery code is not a payment method and should never be publicly shared.</p>
<h2>Purchases, cancellation, refunds and consumer rights</h2>
<p>Purchases start in the extension and payment is processed by Stripe. DearPaint+ purchases are non-refundable except where required by applicable law. This is a digital license. There is no physical item to return. For a refund request, contact support privately with the date of purchase and receipt reference. Contact <a href="mailto:developer@tinker.services">developer@tinker.services</a> for purchase or license questions. These terms are governed by the laws of Texas, United States, to the extent permitted by applicable law. Nothing here limits mandatory consumer protections, legal rights or remedies that apply to you.</p>
<h2>Availability and privacy</h2>
<p>Local editing and licensing have distinct dependencies. Internet access is required for optional online licensing activities, and provider outages can delay confirmation or refresh. See the <a href="/privacy">Privacy Policy</a> for data handling, and <a href="/support">Support</a> for troubleshooting. Save your work before restarting, updating or reinstalling.</p>
</article>`;

const reviewGuide = `
<article class="policy"><span class="kicker">Chrome Web Store · DearPaint 0.4.3</span><h1>Reviewer guide</h1>
<p class="lead">DearPaint opens a local drawing and image editor in a new tab. No account or payment is needed to test the free editor or preview Plus effects.</p>
<div class="notice"><p><strong>No payment required.</strong> For paid tools, use the dedicated reviewer code supplied privately in the Developer Dashboard. If unavailable, <a href="/support#contact">contact support</a>. Do not complete a live checkout.</p></div>
<h2>1. Open the editor</h2><p>First installation opens the welcome page once. Click the extension icon to open the editor. It does not read the current webpage. You can disconnect for the free editing checks.</p>
<h2>2. Draw, save and reopen</h2><ol><li>Press B and draw a closed loop. Choose a second color and use Shift+G inside the loop. Undo and redo the fill.</li><li>Add a layer. Press Shift+L, draw a line and choose Path → Bend line. Drag a handle to adjust the curve.</li><li>Switch skins. Choose File → Save Project, then Open Project. Check the layers and export a PNG.</li></ol>
<h2>3. Preview Plus for free</h2><p>Select artwork and open Try Plus. Choose White vinyl, adjust the strength and press Escape. The original should remain unchanged.</p>
<h2>4. Restore reviewer access online</h2><p>Reconnect. Choose <strong>Restore purchase</strong>, enter the private reviewer code and select <strong>Restore</strong>. Wait for activation. The regular offer is $2.99 USD once for up to three installations.</p>
<h3>Already opened Stripe Checkout?</h3>
<p>Closing Stripe leaves the purchase unfinished. <strong>Resume checkout</strong> reopens the same active session. Choose <strong>Cancel checkout</strong> to end an unpaid session.</p>
<ul><li><strong>Restore in one step.</strong> Enter the code directly in <strong>Restore purchase</strong>, select <strong>Restore</strong> and confirm <strong>Cancel checkout and restore</strong>. DearPaint ends the unpaid session before trying the code. If the code is rejected, correct it and retry. Choose <strong>Keep checkout</strong> to leave the session open.</li>
<li><strong>Cancel first.</strong> Select <strong>Cancel checkout</strong> and confirm. Wait for <strong>Checkout cancelled.</strong> Then use <strong>Restore purchase</strong>. Always wait for cancellation confirmation before starting another purchase.</li></ul>
<p>DearPaint checks payment status to prevent a conflicting purchase or restoration. If payment completed, DearPaint preserves it. If the outcome is uncertain, use <strong>Check license</strong> and wait before retrying.</p>
<p>For help, choose <strong>Restore purchase → Advanced support → Show installation ID → Copy</strong>. Send only the installation ID privately to <a href="mailto:developer@tinker.services">developer@tinker.services</a>. Keep your recovery code private.</p>
<h2>5. Confirm paid access</h2>
<p><strong>Refresh the DearPaint editor tab to see the premium tools.</strong> To protect unsaved artwork, DearPaint leaves your current project open after activation. Save your project first, then press <strong>Ctrl+R</strong> or <strong>Command+R</strong> on Mac in the editor tab.</p>
<p>Alternatively, save your work and click the DearPaint toolbar icon to open a new editor tab. Refreshing this guide has no effect on the editor.</p>
<p>Check <strong>Manage license</strong>. Apply White vinyl to a copy of the drawing, then undo it. Heal and Remove are paid tools. Lasso and Clone are available for free.</p>
<h2>Permissions and data</h2><p>The only host permission is for the production licensing service at <code>baracrmlfizliuujmdez.supabase.co</code>. It handles pricing, checkout, restoration and periodic license verification. Artwork stays local. Stripe hosts payment and Resend delivers recovery emails.</p><p><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/support#contact">Developer support</a></p></article>`;

const support = `
<article class="policy"><h1>Support</h1><p class="lead">Get started, keep your work safe and recover DearPaint+ access.</p>
<h2 id="install">Install and open DearPaint</h2>
<ol><li><a href="${chromeStore}">Install the official DearPaint extension from the Chrome Web Store</a>. On first installation, Chrome opens this welcome website once.</li><li>Click Chrome’s Extensions (puzzle piece) menu and pin DearPaint for easy access.</li><li>Click the DearPaint icon to launch a new editor tab. You can open independent editor tabs for different projects.</li><li>Open or import a local image, draw and edit using layers, then save your project or export PNG, JPEG or WebP. Save before closing a tab.</li></ol>
<p>If the editor does not open, check that DearPaint is enabled in <strong>chrome://extensions</strong>. Save open work before restarting Chrome. Avoid clearing extension data as a troubleshooting first step.</p>
<h2 id="editing">Editing and files</h2>
<p>Choose Screen Glow or Floppy Days in the editor’s appearance controls; both use the same editing canvas. Use undo and layer controls to revise your work. Save a project if you need editable layers later; export an image when you need a finished file. Check your browser’s download or save location for exported files.</p>
<p>Local free editing can work offline. No cloud account is needed. Clearing browser or extension data, reinstalling, or switching profiles can remove local preferences and licensing state, so save files and any available private recovery code first.</p>
<p>Quick Save shares one slot across tabs and can fail if storage fills up. Use Save Project for separate copies. Local font files are not embedded. Load the same font when reopening a project on another device.</p>
<h2 id="licensing">DearPaint+ and Checkout</h2>
<div class="notice"><p><strong>DearPaint+ is an optional $2.99 USD one-time purchase.</strong> Select DearPaint+ in the editor to open Stripe Checkout. Use a valid email for recovery. See the <a href="/terms">purchase terms</a> before paying.</p></div>
<p>Stripe hosts Checkout separately from the editor. Both successful and cancelled Checkout returns open the same homepage. The website cannot verify which occurred or activate an entitlement.</p>
<ol><li>Go back to your existing editor tab. Choose <strong>Restore purchase</strong> (free or pending) or <strong>Manage license</strong> (activated), then <strong>Check license</strong>.</li><li>If payment is pending, allow time for confirmation and check again. Do not pay again to speed this up. If you closed Stripe without paying, choose <strong>Resume checkout</strong> to continue or <strong>Cancel checkout</strong> to end the unpaid session. Wait for confirmation before starting again.</li><li>When DearPaint+ activates, save your work and open a new editor tab to use premium tools. Your current work stays open.</li></ol>
<h2 id="recovery">Restore a purchase or find the recovery code</h2>
<ol><li>On an installation that already has a verified license, choose <strong>Manage license → Show recovery code</strong>. Copy and keep the code somewhere private.</li><li>Alternatively, find the recovery email sent following a verified payment. Check spam or junk if it is missing.</li><li>On the new installation, choose <strong>Restore purchase</strong>, enter the code in the private masked field and select <strong>Restore</strong>. After activation, open a new editor tab.</li></ol>
<p>A license supports up to three installation slots. If the limit is reached, do not repeatedly reinstall or clear data; use an existing verified installation if available. No self-service slot removal is provided in the extension. If you have lost the code and no activated installation remains, keep your purchase records and contact <a href="mailto:developer@tinker.services">developer@tinker.services</a> privately for assistance. Recovery without a code is not guaranteed.</p>
<h2 id="offline">Offline or unavailable license</h2>
<p>A valid signed license can work offline for up to 72 hours after issuance, with normal refresh after 24 hours. Reconnect to the internet, open DearPaint and select <strong>Check license</strong>. Service unavailability can temporarily prevent verification. If you see an ineligible-payment or review message, preserve your records and avoid starting another purchase.</p>
<h2 id="contact">Contact and privacy requests</h2>
<p>Contact DearPaint support and submit privacy requests at <a href="mailto:developer@tinker.services">developer@tinker.services</a>. For diagnosis, keep the Chrome version, DearPaint version, exact error message, operating system, and approximate time of the problem. For a purchase issue, retain your receipt privately.</p>
<p>Never post recovery codes, private keys, card details, receipts containing personal information or artwork in public. Only share an installation ID if requested through a verified private support channel; it is available under <strong>Restore purchase → Advanced support → Show installation ID</strong>. See the <a href="/privacy">Privacy Policy</a> for data and rights information.</p></article>`;

const pages = new Map([
  ['/plus', ['DearPaint+ | Creative effects and finishing tools', 'Preview sticker borders, neon titles, photo finishes and creative effects. Unlock DearPaint+ for $2.99 once.', plus]],
  ['/', ['DearPaint | Make a little masterpiece.', 'Draw with free Pencil and Bézier curves, color in layers and export your artwork offline without a watermark.', homepage]],
  ['/privacy', ['Privacy Policy | DearPaint', 'How DearPaint handles local editing, website visits and optional licensing data.', privacy]],
  ['/terms', ['Terms of Service | DearPaint', 'DearPaint usage terms and optional purchase conditions.', terms]],
  ['/support', ['Support | DearPaint', 'Installation, editing, licensing and recovery help for DearPaint.', support]],
]);

const headers = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'none'; img-src 'self'; font-src 'self'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Strict-Transport-Security': 'max-age=31536000',
};
function html(path, title, description, content, canonical = true) {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + title +
    '</title><meta name="description" content="' + description + '">' + (canonical ? '<link rel="canonical" href="' + origin + path + '"><meta property="og:type" content="website"><meta property="og:title" content="' + title + '"><meta property="og:description" content="' + description + '"><meta property="og:url" content="' + origin + path + '"><meta property="og:image" content="' + socialImage + '"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1216"><meta property="og:image:height" content="1293"><meta property="og:image:alt" content="DearPaint mascot artwork"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' + title + '"><meta name="twitter:description" content="' + description + '"><meta name="twitter:image" content="' + socialImage + '">' : '<meta name="robots" content="noindex">') +
    '<style>' + css + '</style></head><body><a class="skip" href="#main">Skip to content</a><div class="wrap"><header><a class="brand" href="/" aria-label="DearPaint"><span>D</span><span>e</span><span>a</span><span>r</span><span>P</span><span>a</span><span>i</span><span>n</span><span>t</span></a>' +
    nav(path, 'primary-nav') + '</header><main id="main">' + content + '</main><footer><span>© 2026 DearPaint</span>' +
    nav(path, 'footer-links', true) + '</footer></div></body></html>';
}
function redirect(location) {
  return new Response(null, {status: 308, headers: {...headers, Location: location, 'Cache-Control': 'no-store, no-transform'}});
}
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, {status: 405, headers: {...headers, Allow: 'GET, HEAD', 'Cache-Control': 'no-store, no-transform'}});
    }
    const path = url.pathname;
    if (url.protocol === 'http:') return redirect(origin + path);
    if (path === '/chrome-store' || path === '/chrome-store/') return redirect(chromeStore);
    if (path === '/dearpaint' || path === '/dearpaint/') return redirect(origin + '/');
    if (['/plus/', '/privacy/', '/terms/', '/support/', '/for-reviewers/'].includes(path)) return redirect(origin + path.slice(0, -1));
    if (path === '/assets/finger-paint.ttf' || path === '/assets/finger-paint-OFL.txt') {
      const font = path.endsWith('.ttf');
      const data = font ? Uint8Array.from(atob(wordmarkFont), c => c.charCodeAt(0)) : wordmarkLicense;
      return new Response(request.method === 'HEAD' ? null : data, {headers:{...headers,
        'Content-Type':font ? 'font/ttf' : 'text/plain; charset=utf-8',
        'Link':'</assets/finger-paint-OFL.txt>; rel="license"', 'Cache-Control':'public, max-age=86400'}});
    }
    if (assets.has(path)) return new Response(request.method === 'HEAD' ? null : assets.get(path), {
      headers: {...headers, 'Content-Type': path.endsWith('.png') ? 'image/png' : 'image/webp', 'Cache-Control': 'public, max-age=86400, no-transform'},
    });
    if (path === '/for-reviewers') {
      return new Response(request.method === 'HEAD' ? null :
        html(path, 'Review guide | DearPaint', 'Chrome Web Store reviewer instructions.', reviewGuide, false),
        {headers: {...headers, 'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'private, no-store, no-transform', 'X-Robots-Tag': 'noindex, nofollow, nosnippet'}});
    }
    const page = pages.get(path);
    const content = page ? html(path, ...page) : html('', 'Page not found | DearPaint', 'Return to DearPaint.', '<section class="policy"><h1>Page not found.</h1><p><a href="/">Return to DearPaint</a></p></section>', false);
    return new Response(request.method === 'HEAD' ? null : content, {status: page ? 200 : 404,
      headers: {...headers, 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store, no-transform'}});
  },
};
