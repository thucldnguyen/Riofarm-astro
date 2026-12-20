export const locales = ['vi', 'en', 'ko'] as const;
export type Locale = typeof locales[number];
export const localeNames = { vi: 'Tiếng Việt', en: 'English', ko: '한국어' };
export const localeHome = { vi: '/', en: '/en/', ko: '/ko/' };
export const ogLocales = { vi: 'vi_VN', en: 'en_US', ko: 'ko_KR' };

export const shell = {
  vi: {
    language: 'Ngôn ngữ', home: 'Trang chủ', nav: 'Điều hướng chính', mobileNav: 'Điều hướng di động', products: 'Sản Phẩm', blog: 'Blog', contact: 'Liên Hệ',
    cart: 'Giỏ hàng', openCart: 'Mở giỏ hàng', menu: 'Mở menu điều hướng', myCart: 'Giỏ hàng của tôi', close: 'Đóng', total: 'Giá:', shipping: 'Rio Macca xác nhận giá và phí giao hàng qua Zalo.', checkout: 'Xem giỏ hàng', emptyCart: 'Giỏ hàng đang trống', qty: 'SL:',
    fallback: 'Trang này hiện chỉ có tiếng Việt. Chọn ngôn ngữ để mở trang chủ.', vietnamese: 'Tiếng Việt', zalo: 'Liên hệ Zalo Rio Farm', zaloTitle: 'Nhắn Zalo cho chúng tôi',
    business: 'Hộ kinh doanh:', address: 'Địa chỉ:', phone: 'Số điện thoại:', rep: 'Người đại diện:', founded: 'Năm thành lập:', call: 'Gọi điện Rio Macca', map: 'Bản đồ Rio Macca Lâm Hà', openMap: 'Mở bản đồ Rio Macca', built: 'Built by', powered: 'Powered by',
  },
  en: {
    language: 'Language', home: 'Home', nav: 'Main navigation', mobileNav: 'Mobile navigation', products: 'Products', blog: 'Journal', contact: 'Contact',
    cart: 'Cart', openCart: 'Open cart', menu: 'Open navigation menu', myCart: 'My cart', close: 'Close', total: 'Price:', shipping: 'Rio Macca confirms price and delivery fees on Zalo.', checkout: 'Go to cart (Vietnamese)', emptyCart: 'Your cart is empty.', qty: 'Qty:',
    fallback: 'This page is only in Vietnamese. Selecting another language opens its homepage.', vietnamese: 'Vietnamese', zalo: 'Contact Rio Farm on Zalo', zaloTitle: 'Message us on Zalo',
    business: 'Registered business:', address: 'Address:', phone: 'Phone:', rep: 'Representative:', founded: 'Founded:', call: 'Call Rio Macca', map: 'Map of Rio Macca Lâm Hà', openMap: 'Open Rio Macca map', built: 'Built by', powered: 'Powered by',
  },
  ko: {
    language: '언어', home: '홈', nav: '주 메뉴', mobileNav: '모바일 메뉴', products: '제품', blog: '농장 소식', contact: '문의',
    cart: '장바구니', openCart: '장바구니 열기', menu: '메뉴 열기', myCart: '내 장바구니', close: '닫기', total: '가격:', shipping: '가격과 배송비는 Zalo에서 확인해 드립니다.', checkout: '장바구니로 이동 (베트남어)', emptyCart: '장바구니가 비어 있습니다.', qty: '수량:',
    fallback: '이 페이지는 베트남어로만 제공됩니다. 다른 언어를 선택하면 해당 언어의 홈으로 이동합니다.', vietnamese: '베트남어', zalo: 'Zalo로 Rio Farm에 문의하기', zaloTitle: 'Zalo로 메시지 보내기',
    business: '등록 사업체:', address: '주소:', phone: '전화:', rep: '대표:', founded: '설립 연도:', call: 'Rio Macca에 전화하기', map: '람하 Rio Macca 지도', openMap: 'Rio Macca 지도 열기', built: '제작:', powered: '호스팅:',
  },
};
