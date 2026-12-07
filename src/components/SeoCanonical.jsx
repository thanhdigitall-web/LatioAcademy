import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Tên miền chính thức - mọi biến thể (www, dấu "/" cuối, query) đều quy về đây
const SITE_ORIGIN = 'https://latioacademy.com';

const upsertTag = (selector, create) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  return el;
};

const SeoCanonical = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
    const isAdmin = cleanPath === '/admin' || cleanPath.startsWith('/admin/');

    const canonical = upsertTag('link[rel="canonical"]', () => {
      const link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      return link;
    });
    canonical.setAttribute('href', `${SITE_ORIGIN}${cleanPath}`);

    const ogUrl = upsertTag('meta[property="og:url"]', () => {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:url');
      return meta;
    });
    ogUrl.setAttribute('content', `${SITE_ORIGIN}${cleanPath}`);

    // Trang quản trị không được lập chỉ mục
    const robots = document.head.querySelector('meta[name="robots"]');
    if (isAdmin) {
      upsertTag('meta[name="robots"]', () => {
        const meta = document.createElement('meta');
        meta.setAttribute('name', 'robots');
        return meta;
      }).setAttribute('content', 'noindex, nofollow');
    } else if (robots) {
      robots.remove();
    }
  }, [pathname]);

  return null;
};

export default SeoCanonical;
