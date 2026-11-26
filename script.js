/*
  SỬA DANH SÁCH VOUCHER Ở ĐÂY:
  - platform: "shopee" hoặc "tiktok"
  - category: "shop", "freeship" hoặc "flash"
  - code: mã voucher thực tế
  - url: link sản phẩm/ưu đãi hoặc trang mở ứng dụng
  Lưu ý: hãy thay dữ liệu mẫu trước khi chia sẻ website.
*/
const vouchers = [
  {
    id: 1, platform: "shopee", category: "shop",
    discount: "MẪU", title: "Voucher giảm giá Shopee",
    detail: "Thay bằng mô tả và điều kiện áp dụng của mã thật.",
    code: "THEM_MA_SHOPEE", url: "https://shopee.vn/"
  },
  {
    id: 2, platform: "tiktok", category: "flash",
    discount: "MẪU", title: "Ưu đãi TikTok Shop",
    detail: "Thay bằng mức giảm, đơn tối thiểu và thời hạn sử dụng.",
    code: "THEM_MA_TIKTOK", url: "https://www.tiktok.com/shop"
  },
  {
    id: 3, platform: "shopee", category: "freeship",
    discount: "MẪU", title: "Mã miễn phí vận chuyển",
    detail: "Ghi rõ phạm vi áp dụng và mức giảm phí vận chuyển.",
    code: "THEM_MA_FREESHIP", url: "https://shopee.vn/"
  }
];

let selectedPlatform = "all";
let selectedCategory = "all";
const grid = document.getElementById("voucherGrid");
const empty = document.getElementById("emptyState");
const count = document.getElementById("resultCount");
const search = document.getElementById("searchInput");

function renderVouchers() {
  const term = search.value.trim().toLocaleLowerCase("vi");
  const filtered = vouchers.filter(v => {
    const platformMatch = selectedPlatform === "all" || v.platform === selectedPlatform;
    const categoryMatch = selectedCategory === "all" || v.category === selectedCategory;
    const text = `${v.title} ${v.detail} ${v.code}`.toLocaleLowerCase("vi");
    return platformMatch && categoryMatch && text.includes(term);
  });

  grid.innerHTML = filtered.map(v => `
    <article class="voucher">
      <div class="ticket-side">
        <span class="discount">${escapeHTML(v.discount)}</span>
        <small>ƯU ĐÃI</small>
      </div>
      <div class="voucher-info">
        <div>
          <div class="voucher-top">
            <span class="tag ${v.platform}">${v.platform === "shopee" ? "SHOPEE" : "TIKTOK SHOP"}</span>
            <span class="tag">${categoryName(v.category)}</span>
          </div>
          <h3>${escapeHTML(v.title)}</h3>
          <p>${escapeHTML(v.detail)}</p>
        </div>
        <div class="voucher-bottom">
          <span class="code">Mã: <strong>${escapeHTML(v.code)}</strong></span>
          <button class="copy-btn" data-id="${v.id}">Lấy mã ↗</button>
        </div>
      </div>
    </article>
  `).join("");

  count.textContent = `${filtered.length} ưu đãi`;
  empty.hidden = filtered.length !== 0;

  grid.querySelectorAll(".copy-btn").forEach(button => {
    button.addEventListener("click", () => {
      const voucher = vouchers.find(v => v.id === Number(button.dataset.id));
      if (!voucher) return;
      // Sao chép mã trước, sau đó mở trang nền tảng.
      navigator.clipboard?.writeText(voucher.code).catch(() => {});
      window.open(voucher.url, "_blank", "noopener,noreferrer");
      button.textContent = "Đã mở ✓";
      setTimeout(() => button.textContent = "Lấy mã ↗", 1800);
    });
  });
}

function categoryName(category) {
  return ({shop:"MÃ SHOP", freeship:"FREESHIP", flash:"FLASH SALE"})[category] || "ƯU ĐÃI";
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}

document.querySelectorAll(".platform").forEach(button => {
  button.addEventListener("click", () => {
    selectedPlatform = button.dataset.platform;
    document.querySelectorAll(".platform").forEach(b => b.classList.toggle("active", b === button));
    renderVouchers();
  });
});
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === button));
    renderVouchers();
  });
});
search.addEventListener("input", renderVouchers);
document.getElementById("year").textContent = new Date().getFullYear();
renderVouchers();
