/**
 * Chuẩn hóa chuỗi tiếng Việt (bỏ dấu, chuyển chữ thường) để tìm kiếm không phân biệt hoa/thường/dấu.
 */
export function normalizeVietnamese(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

/**
 * Tìm kiếm theo mã hiển thị (DH.../HD...) hoặc số bàn.
 * Khi người dùng nhập thuần số (vd: "1", "3") hoặc "bàn 3", chỉ khớp đúng số bàn để không dính nhầm chữ số trong mã đơn/hóa đơn.
 */
export function matchesCodeOrTable(searchTerm, displayCode, tableObj, fallbackTableId) {
  const term = normalizeVietnamese(searchTerm.trim());
  if (!term) return true;

  const rawTableText = tableObj?.tableNumber || (fallbackTableId ? String(fallbackTableId) : '');
  const tableDigitsMatch = rawTableText.match(/\d+/);
  const tableNum = tableDigitsMatch ? Number(tableDigitsMatch[0]) : null;

  if (/^\d+$/.test(term)) {
    return tableNum !== null && tableNum === Number(term);
  }

  const banMatch = term.match(/^ban\s*(\d+)$/);
  if (banMatch) {
    return tableNum !== null && tableNum === Number(banMatch[1]);
  }

  const codeNorm = normalizeVietnamese(displayCode);
  const tableNorm = normalizeVietnamese(rawTableText);
  return codeNorm.includes(term) || tableNorm.includes(term);
}
