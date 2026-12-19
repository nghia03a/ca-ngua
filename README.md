# Cờ Cá Ngựa (Ludo) chơi trên web

Game HTML5 + CSS3 + JavaScript thuần, không cần backend. Chạy được bằng cách mở `index.html` hoặc đưa lên GitHub Pages.

## Chạy thử
Mở `index.html` bằng trình duyệt (hoặc chạy `python3 -m http.server` rồi vào `http://localhost:8000`).

## Triển khai GitHub Pages
1. Tạo repository mới trên GitHub.
2. Upload toàn bộ source code (giữ nguyên thư mục `css/`, `js/`, `assets/`).
3. Vào **Settings**.
4. Chọn **Pages**.
5. Ở mục Source chọn **Deploy from a branch**.
6. Chọn branch **main** và thư mục **/ (root)**.
7. Bấm **Save**.
8. Đợi 1–2 phút rồi truy cập link `https://<tên-bạn>.github.io/<tên-repo>/` để chơi.

## Luật chơi đã chọn
- Cần tung 6 để ra quân; tung 6 được thêm lượt.
- Đá quân nếu đáp xuống ô không an toàn có quân đối phương (đá tất cả quân đối phương trên ô đó).
- Ô an toàn: ô xuất phát và ô ★. Quân cùng màu được đứng chung ô.
- Phải tung đúng số bước để vào đích.
- Chỉnh luật trong `js/rules.js` và `js/game.js`.

## Cấu trúc
`rules.js` luật và đường đi · `game.js` luồng lượt · `board.js` vẽ bàn cờ · `dice.js` xúc xắc · `ai.js` AI (dễ/trung bình/khó) · `player.js` người chơi · `storage.js` localStorage · `sound.js` âm thanh Web Audio · `main.js` giao diện.
