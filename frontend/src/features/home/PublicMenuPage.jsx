import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, UtensilsCrossed, QrCode } from 'lucide-react';
import BrandLogo from '../../components/common/BrandLogo';
import { menuApi } from '../../services/menu.api';

function normalize(value) {
  return (value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

const PublicMenuPage = () => {
  const [categories, setCategories] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [selectedCatId, setSelectedCatId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const [catRes, itemRes] = await Promise.all([
          menuApi.getCategories(true),
          menuApi.getItems({ isSelling: true }),
        ]);
        setCategories(catRes?.data || []);
        setMenuItems(itemRes?.data || []);
      } catch (err) {
        console.error('Lỗi tải thực đơn:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const filteredItems = useMemo(() => {
    const q = normalize(searchQuery.trim());
    return menuItems.filter((item) => {
      const matchesCat = selectedCatId === null || item.categoryId === selectedCatId;
      const matchesSearch =
        !q || normalize(item.name).includes(q) || normalize(item.description).includes(q);
      return matchesCat && matchesSearch;
    });
  }, [menuItems, selectedCatId, searchQuery]);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-navy-900 flex flex-col font-sans">
      {/* Header chỉ hiển thị logo và nút quay lại trang chủ */}
      <header className="sticky top-0 z-40 bg-white border-b border-stone-200 px-6 lg:px-12 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <BrandLogo size="md" showTagline={true} />
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-navy-900 border border-stone-300 hover:bg-stone-50 transition"
        >
          <ArrowLeft size={14} />
          <span>Về trang chủ</span>
        </Link>
      </header>

      <main className="max-w-5xl w-full mx-auto px-6 py-10 flex-1 space-y-6">
        {/* Title & Notice */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-navy-900 font-display">
              Thực đơn Tasty House
            </h1>
            <p className="text-sm text-stone-500 mt-1">
              Tham khảo các món ăn &amp; đồ uống đang phục vụ tại nhà hàng
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium">
            <QrCode size={15} className="shrink-0" />
            <span>Quý khách vui lòng quét mã QR tại bàn để gọi món</span>
          </div>
        </div>

        {/* Search & Categories */}
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400"
              size={16}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm món ăn, đồ uống..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-navy-900"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedCatId(null)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
                selectedCatId === null
                  ? 'bg-navy-900 text-white shadow-sm'
                  : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
              }`}
            >
              Tất cả
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCatId(c.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
                  selectedCatId === c.id
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid (Chỉ xem, không có nút đặt món) */}
        {loading ? (
          <div className="py-16 flex flex-col items-center justify-center text-stone-400 gap-2">
            <UtensilsCrossed size={28} className="animate-pulse" />
            <p className="text-sm font-medium">Đang tải thực đơn...</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="py-16 text-center text-stone-500 text-sm bg-white rounded-2xl border border-stone-200">
            Không tìm thấy món ăn phù hợp.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm flex flex-col justify-between ${
                  !item.isAvailable ? 'opacity-65' : ''
                }`}
              >
                <div className="h-44 overflow-hidden relative bg-stone-100">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-stone-300">
                      <UtensilsCrossed size={32} />
                    </div>
                  )}
                  {!item.isAvailable && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-stone-900/80 text-white text-[11px] font-bold">
                      Tạm hết
                    </span>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    {item.category?.name && (
                      <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">
                        {item.category.name}
                      </span>
                    )}
                    <h3 className="font-bold text-navy-900 text-base mt-0.5">{item.name}</h3>
                    {item.description && (
                      <p className="text-xs text-stone-500 mt-1 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                    <span className="font-extrabold text-navy-900 text-sm">
                      {item.price?.toLocaleString('vi-VN')}đ
                    </span>
                    <span
                      className={`text-[11px] font-semibold ${
                        item.isAvailable ? 'text-emerald-600' : 'text-stone-400'
                      }`}
                    >
                      {item.isAvailable ? 'Đang phục vụ' : 'Tạm hết món'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default PublicMenuPage;
