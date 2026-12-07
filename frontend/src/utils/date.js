/**
 * Chuyển Date/ISO string sang chuỗi YYYY-MM-DD theo múi giờ local (tránh lệch ngày UTC+7).
 */
export function toLocalDateKey(dateValue) {
  if (!dateValue) return '';
  const d = new Date(dateValue);
  if (Number.isNaN(d.getTime())) return '';
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
