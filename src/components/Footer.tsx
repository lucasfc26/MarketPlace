interface FooterProps {
  onNavigate?: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400 tracking-wide uppercase">
            © 2024 Marketplace Inc. Elite Tier Verified.
          </p>
          <div className="flex items-center gap-6">
            {['Terms', 'Privacy', 'Trust & Safety'].map((item) => (
              <button key={item} className="text-xs text-gray-400 hover:text-gray-600 tracking-wide uppercase transition-colors">
                {item}
              </button>
            ))}
            <button
              onClick={() => onNavigate?.('home')}
              className="text-xs text-navy-900 font-semibold tracking-wide uppercase hover:text-navy-700 transition-colors"
            >
              Help Center
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
