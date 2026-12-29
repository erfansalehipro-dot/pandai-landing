// عدد را با ارقام فارسی نمایش می‌دهد. برای عددهای بدون جداکننده هزارگان
// (مثل شماره مرحله‌ها) گزینه useGrouping: false را بدهید.
export function faNumber(value: number, options: Intl.NumberFormatOptions = {}) {
  return value.toLocaleString('fa-IR', options)
}
