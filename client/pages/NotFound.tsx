import { useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, ArrowRightCircle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#EEF9FF]">
      {/* Header */}
      <header className="relative z-50 px-4 lg:px-32 py-4 md:py-6 bg-[#EEF9FF]">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <svg
                width="53"
                height="18"
                viewBox="0 0 53 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="lg:hidden"
              >
                <path
                  d="M8.3778 10.0731C10.0974 10.593 11.9969 11.2728 11.9969 13.3522C11.9969 16.7114 9.99738 17.2912 6.4783 17.2912C5.91845 17.2912 4.49882 17.2712 3.23915 17.2712V17.2512H0V3.25488H6.05841C9.03763 3.25488 11.257 3.61479 11.257 6.614C11.257 8.07362 10.1973 8.81342 8.35781 9.45326C7.75796 9.6532 6.89819 9.51324 6.25836 9.51324V10.0531C6.65825 10.0531 7.15812 9.99312 7.638 9.99312C7.89793 9.99312 8.15786 10.0131 8.3778 10.0731ZM3.23915 8.11361H4.97869C6.73823 8.11361 7.87793 7.95365 7.87793 6.83394C7.87793 5.71424 6.8582 5.69424 4.97869 5.69424H3.23915V8.11361ZM3.23915 14.8718H4.87872C7.51803 14.8718 8.61774 14.9718 8.61774 13.2723C8.61774 11.6527 7.13813 11.5327 4.31887 11.5327C4.09892 11.5327 3.85899 11.5327 3.37911 11.5127H3.23915V14.8718Z"
                  fill="#020066"
                />
                <path
                  d="M16.4765 3.25488L18.7159 6.91392C19.1757 7.63373 19.2157 8.69346 19.2157 9.55323H19.7556C19.7556 8.69346 19.7956 7.63373 20.2555 6.91392L22.5749 3.25488H26.1739L21.1952 10.6329V17.1112H17.8361V10.6329L12.8574 3.25488H16.4765Z"
                  fill="#020066"
                />
                <path
                  d="M31.8627 7.35381L36.7814 3.25488H41.1003L35.4418 8.63347L41.6602 17.2512H37.4813L32.8625 10.533L31.1029 11.9926V17.2512H27.8638V3.25488H31.1029V6.9939C31.1029 7.59375 30.683 8.21358 30.4431 8.75344L30.943 8.97338C31.1829 8.45352 31.4029 7.73371 31.8627 7.35381Z"
                  fill="#020066"
                />
                <path
                  d="M42.7427 17.2512V3.25488H52.9V6.41405H45.9818V8.59348H52.4002V11.7527H45.9818V14.092H53V17.2512H42.7427Z"
                  fill="#020066"
                />
                <rect
                  x="18.2891"
                  width="2.8414"
                  height="2.7061"
                  rx="0.338262"
                  fill="#020066"
                />
                <path
                  d="M19.8112 1.45492L18.7514 0.34341C18.6282 0.214226 18.7198 0.000396716 18.8983 0.000396708L20.9275 0.000396619C21.0395 0.000396614 21.1304 0.0912637 21.1304 0.203354L21.1304 2.33396C21.1304 2.51723 20.9067 2.60663 20.7804 2.47384L19.8112 1.45492Z"
                  fill="#80CCFA"
                />
              </svg>
              <svg
                width="86"
                height="29"
                viewBox="0 0 86 29"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="hidden lg:block"
              >
                <path
                  d="M13.5942 16.3448C16.3844 17.1883 19.4666 18.2914 19.4666 21.6656C19.4666 27.1163 16.2222 28.0572 10.512 28.0572C9.60352 28.0572 7.29997 28.0247 5.25598 28.0247V27.9923H0V5.28125H9.83063C14.6648 5.28125 18.2662 5.86525 18.2662 10.7319C18.2662 13.1003 16.5466 14.3008 13.5617 15.339C12.5884 15.6634 11.1933 15.4363 10.1551 15.4363V16.3123C10.804 16.3123 11.6151 16.215 12.3937 16.215C12.8155 16.215 13.2373 16.2474 13.5942 16.3448ZM5.25598 13.1652H8.07864C10.9337 13.1652 12.7831 12.9057 12.7831 11.0888C12.7831 9.2719 11.1284 9.23946 8.07864 9.23946H5.25598V13.1652ZM5.25598 24.1314H7.91641C12.1991 24.1314 13.9835 24.2936 13.9835 21.5359C13.9835 18.9079 11.5826 18.7132 7.00797 18.7132C6.65109 18.7132 6.26175 18.7132 5.48309 18.6808H5.25598V24.1314Z"
                  fill="#020066"
                />
                <path
                  d="M26.7354 5.28125L30.3691 11.2186C31.1154 12.3866 31.1803 14.1061 31.1803 15.5012H32.0563C32.0563 14.1061 32.1211 12.3866 32.8674 11.2186L36.6309 5.28125H42.4709L34.3922 17.2532V27.7652H28.9416V17.2532L20.863 5.28125H26.7354Z"
                  fill="#020066"
                />
                <path
                  d="M51.7018 11.9323L59.6831 5.28125H66.6911L57.5093 14.0088L67.5995 27.9923H60.8186L53.324 17.091L50.4689 19.4594V27.9923H45.2129V5.28125H50.4689V11.3483C50.4689 12.3217 49.7876 13.3274 49.3982 14.2034L50.2094 14.5603C50.5987 13.7168 50.9556 12.5488 51.7018 11.9323Z"
                  fill="#020066"
                />
                <path
                  d="M69.3561 27.9923V5.28125H85.8378V10.4075H74.612V13.9439H85.0267V19.0701H74.612V22.8661H86V27.9923H69.3561Z"
                  fill="#020066"
                />
                <rect
                  x="29.6763"
                  width="4.61057"
                  height="4.39102"
                  rx="0.548878"
                  fill="#020066"
                />
                <path
                  d="M32.1462 2.36017L30.4265 0.556586C30.2266 0.346967 30.3752 -9.7463e-07 30.6648 -9.8729e-07L33.9574 -1.13122e-06C34.1393 -1.13917e-06 34.2868 0.147444 34.2868 0.329325L34.2868 3.78653C34.2868 4.08391 33.9238 4.22898 33.7188 4.0135L32.1462 2.36017Z"
                  fill="#80CCFA"
                />
              </svg>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10">
            {[
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: "Track", path: "/track" },
              { name: "Contact Us", path: "/contact" },
            ].map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-black text-xl font-medium hover:text-byke-blue transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Ship Now */}
          <div className="hidden lg:flex items-center gap-2">
            <span className="text-black text-xl font-medium">Ship Now</span>
            <ArrowRightCircle className="w-6 h-6 text-byke-light-blue" />
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-3 rounded-lg bg-white shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors"
              aria-label="Toggle menu"
            >
              <Menu className="w-6 h-6 text-byke-blue" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-200 z-50 animate-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col py-4">
              {[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: "Track", path: "/track" },
                { name: "Contact Us", path: "/contact" },
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="text-black text-lg font-medium hover:text-byke-blue hover:bg-blue-50 transition-all px-6 py-4 border-b border-gray-100 last:border-b-0 active:bg-blue-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-6 py-4 text-black text-lg font-medium bg-blue-50 border-t border-blue-100">
                Ship Now
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* 404 Content */}
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-byke-blue">404</h1>
          <p className="text-xl text-gray-600 mb-4">Oops! Page not found</p>
          <Link
            to="/"
            className="bg-byke-blue text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors"
          >
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
