# game-choco-block-party

**Tiệc Kẹo Khối**: game xếp khối kẹo 3D bằng tiếng Việt, có 5 màn và 3 trò chơi nhỏ.

Mở `index.html` bằng trình duyệt là chơi được, không cần cài đặt gì.

- `index.html`: giao diện, nút bấm, kiểu chữ
- `game.js`: dữ liệu màn chơi (`LV`), luật chơi, âm thanh, trò chơi nhỏ
- `art.js`: hương vị kẹo, khuôn mặt, khối 3D, đồ trang trí
- `three.min.js`: thư viện Three.js r147 (giấy phép MIT)

## Cài lên điện thoại, máy tính bảng

Sau khi bật GitHub Pages (Settings → Pages → nhánh `main`, thư mục `/ (root)`), mở
https://phanthihuong124-byte.github.io/game-choco-block-party/ một lần khi có mạng, rồi:

- iPhone, iPad (Safari): Chia sẻ → Thêm vào MH chính
- Android (Chrome): bấm "Cài game vào máy", hoặc menu ⋮ → Thêm vào màn hình chính

Từ đó chơi được không cần mạng.

- `sw.js`: lưu game vào máy. **Mỗi lần sửa game phải tăng số `VER`** thì máy đã cài mới nhận bản mới.
- `app.js`, `manifest.webmanifest`, `icons/`: phần cài đặt và biểu tượng
- `fonts/`: phông Baloo 2 (giấy phép OFL)
