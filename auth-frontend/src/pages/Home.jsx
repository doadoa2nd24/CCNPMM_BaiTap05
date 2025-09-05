import React, { useEffect, useState } from 'react';

export default function Home() {
  const [novels, setNovels] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/novels')
      .then(res => res.json())
      .then(data => setNovels(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Danh sách tiểu thuyết</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {novels.map(novel => (
          <div
            key={novel.id}
            className="bg-white rounded-lg shadow hover:shadow-lg transition p-4"
          >
            <img
              src={novel.cover}
              alt={novel.title}
              className="w-full h-48 object-cover rounded"
            />
            <h2 className="text-lg font-semibold mt-2">{novel.title}</h2>
            <p className="text-sm text-gray-500">{novel.chapters} chương</p>
            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
              {novel.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
