const enProjects = {
  chatapp: ['ChatApp','Coming soon · Mobile app','Fictional chats · Tap a preview to zoom.',[
    ['phone private','Private chat'],['phone rooms','Damascus rooms'],['phone night','Evenings in Damascus']]],
  coffee: ['Coffee Beans','Mobile design concept','The opening screen uses café photography to set the mood. The menu shifts to a light background so drink photos, prices and add buttons are easy to compare.',[
    ['cup start','Welcome'],['cup menu','Drink menu']]],
  dribbble: ['Dribbble redesign','Independent web concept','I brought search into the hero and grouped discovery filters directly beneath it, so visitors can start with a keyword or browse a category.',[['dribbble.jpg','Landing page']]],
  youtube: ['YouTube redesign','Independent web concept','A dark home feed with category shortcuts above a grid of thumbnails. A separate navigation rail keeps subscriptions and browsing tools within reach.',[['youtube.jpg','Home feed']]]
};
const arProjects = {
  chatapp: ['ChatApp','قريباً · تطبيق موبايل','محادثات تخيلية · اضغط على المعاينة للتكبير.',[['phone private','محادثة خاصة'],['phone rooms','غرف دمشق'],['phone night','أمسيات دمشق']]],
  coffee: ['Coffee Beans','تصميم موبايل تجريبي','شاشة افتتاحية بصور المقاهي، وقائمة فاتحة لتسهيل مقارنة المشروبات والأسعار.',[['cup start','الترحيب'],['cup menu','قائمة المشروبات']]],
  dribbble: ['Dribbble redesign','تصميم ويب مستقل','واجهة بحث رئيسية مع فلاتر الاكتشاف لتسهيل تصفح المحتوى.',[['dribbble.jpg','الصفحة الرئيسية']]],
  youtube: ['YouTube redesign','تصميم ويب مستقل','واجهة داكنة مع تصنيفات فوق الصور المصغّرة وشريط تنقل جانبي.',[['youtube.jpg','الصفحة الرئيسية']]]};
const projects = document.documentElement.lang === 'ar' ? arProjects : enProjects;
const assetBase = new URL('assets/', document.currentScript.src);
const dialog = document.querySelector('dialog');
const get = id => document.getElementById(id);
let current, index;
function show(step) {
  const slides = current[3];
  index = (index + step + slides.length) % slides.length;
  const [asset, label] = slides[index];
  const phone = asset.startsWith('phone ');
  const image = document.createElement(phone ? 'button' : asset.endsWith('.jpg') ? 'img' : 'span');
  if (image.tagName === 'IMG') {
    image.src = new URL(asset,assetBase).href;
    image.alt = current[0] + ' — ' + label;
  } else {
    image.className = asset;
    if (!phone) image.setAttribute('role','img');
    image.setAttribute('aria-label',current[0] + ' — ' + label);
  }
  if (phone) {
    image.setAttribute('aria-label',(document.documentElement.lang === 'ar' ? 'تكبير ' : 'Zoom ') + label);
    image.setAttribute('aria-pressed','false');
    image.onclick = () => {
      const zoomed=image.classList.toggle('zoomed');
      image.setAttribute('aria-pressed',String(zoomed));
      if (zoomed) dialog.scrollTop = get('stage').offsetTop - 70;
      else dialog.scrollTop = 0;
    };
  }
  get('stage').replaceChildren(image);
  dialog.scrollTop=0;
  get('caption').textContent = slides.length > 1 ? (index+1) + ' / ' + slides.length + ' · ' + label : label;
  get('next').hidden = get('back').hidden = slides.length === 1;
}
document.querySelectorAll('[data-project]').forEach(button => button.onclick = () => {
  current = projects[button.dataset.project];
  index = 0;
  get('project-name').textContent = current[0];
  get('kind').textContent = current[1];
  get('summary').textContent = current[2];
  show(0);
  dialog.showModal();
  dialog.scrollTop = 0;
});
get('next').onclick = () => show(1);
get('back').onclick = () => show(-1);
get('close').onclick = () => dialog.close();
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
dialog.onkeydown = e => {
  if (e.key === 'ArrowRight') show(1);
  if (e.key === 'ArrowLeft') show(-1);
};
