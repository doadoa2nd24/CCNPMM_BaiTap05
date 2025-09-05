const express = require('express');
const router = express.Router();

// Dữ liệu mẫu (có thể thay bằng MongoDB sau)
const novels = [
  {
    id: 1,
    title: 'Đại Chúa Tể',
    cover: 'https://i.imgur.com/novel1.jpg',
    chapters: 256,
    description: 'Thiếu niên bước lên đỉnh cao vũ trụ.'
  },
  {
    id: 2,
    title: 'Đấu Phá Thương Khung',
    cover: 'https://i.imgur.com/novel2.jpg',
    chapters: 1640,
    description: 'Hành trình Tiêu Viêm lật ngược vận mệnh.'
  },
  {
    id: 3,
    title: 'Thần Mộ',
    cover: 'https://i.imgur.com/novel3.jpg',
    chapters: 800,
    description: 'Ngôi mộ thần bí, bí ẩn vượt thời không.'
  }
];

// API: Lấy danh sách truyện
router.get('/', (req, res) => {
  res.json(novels);
});

// API: Lấy chi tiết truyện theo ID
router.get('/:id', (req, res) => {
  const novel = novels.find(n => n.id === parseInt(req.params.id));
  if (!novel) return res.status(404).json({ message: 'Novel not found' });
  res.json(novel);
});

module.exports = router;
