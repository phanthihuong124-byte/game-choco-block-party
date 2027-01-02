// Cài game lên máy và lưu để chơi không cần mạng (chỉ chạy khi mở từ trang web riêng, không chạy trong khung Claude hay mở bằng file)
if ('serviceWorker' in navigator && window.top === window && location.protocol.startsWith('http')) {
  const ofl = document.getElementById('ofl'), inst = document.getElementById('inst');
  let ask = null;
  const first = !navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.ready.then(() => { if (!first) return; ofl.hidden = false; inst.hidden = true; setTimeout(() => { ofl.hidden = true; inst.hidden = !ask; }, 6000); });
  // Android và máy tính: hiện nút cài. iPhone, iPad phải dùng Chia sẻ → Thêm vào MH chính.
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; inst.hidden = !ofl.hidden; });
  inst.onclick = () => { if (ask) ask.prompt(); ask = null; inst.hidden = true; };
}
