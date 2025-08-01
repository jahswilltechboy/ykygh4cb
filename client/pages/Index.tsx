import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  ArrowRight,
  ArrowRightCircle,
  Menu,
  User,
} from "lucide-react";

export default function Index() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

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
          <div className="hidden lg:flex items-center">
            <Link
              to="/track"
              className="text-black text-xl font-medium hover:text-byke-blue transition-colors"
            >
              Ship Now
            </Link>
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

      {/* Hero Section */}
      <section className="relative px-0 md:px-4 lg:px-6 py-0 md:py-8">
        <div className="relative bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 rounded-none md:rounded-[50px] overflow-hidden min-h-[400px] md:min-h-[700px] lg:min-h-[800px]">
          {/* Background Image */}
          <img
            src="https://cdn.builder.io/api/v1/assets/6455c4b7e5e342e08b77ff412a8abfb7/figma-screenshot-824717?format=webp&width=800"
            alt="Delivery person on bike"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-purple-900/60 to-transparent"></div>

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center h-full px-6 md:px-8 lg:px-20 py-12 md:py-20">
            <div className="max-w-4xl">
              <h1 className="text-2xl md:text-4xl lg:text-6xl xl:text-7xl font-medium text-white leading-tight mb-6 md:mb-8">
                Your most affordable and reliable delivery service provider.
              </h1>

              {/* Mobile CTA Button */}
              <div className="md:hidden mb-8">
                <Link
                  to="/track"
                  className="bg-byke-orange text-white px-12 py-3 rounded-full text-sm font-medium hover:bg-orange-500 transition-colors w-full max-w-xs text-center"
                >
                  I want to send a package
                </Link>
              </div>

              {/* Desktop CTA Buttons */}
              <div className="hidden md:flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  to="/track"
                  className="bg-byke-orange text-white px-12 py-4 rounded-lg text-lg font-medium hover:bg-orange-500 transition-colors text-center"
                >
                  Ship Now
                </Link>
              </div>
            </div>

            {/* Bottom tagline - hidden on mobile */}
            <div className="hidden md:block absolute bottom-8 right-8 lg:right-20"></div>
          </div>
        </div>
      </section>

      {/* Track Order Section */}
      <section className="px-6 md:px-4 lg:px-32 py-8 md:py-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-semibold text-black mb-4 md:mb-8">
            Track your order promptly
          </h2>

          {/* Mobile description text */}
          <div className="md:hidden mb-6">
            <p className="text-sm text-gray-600 leading-relaxed max-w-xs mx-auto">
              We provide an integrated logistics solution built on Express
              Parcel, Cross Border, Warehousing, Freight and Software value
              added services that helps brands deliver faster and provide a
              superior experience
            </p>
          </div>

          <div className="flex flex-col gap-3 md:gap-4 md:flex-row items-center max-w-4xl mx-auto">
            <div className="flex-1 w-full">
              <input
                type="text"
                placeholder="Enter order number"
                className="w-full px-4 md:px-6 py-3 md:py-4 border border-gray-300 rounded-lg text-sm md:text-lg focus:outline-none focus:ring-2 focus:ring-byke-blue placeholder-gray-400"
              />
            </div>
            <Link
              to="/track"
              className="bg-byke-blue text-white px-6 md:px-8 py-3 md:py-4 rounded-lg text-sm md:text-lg font-medium hover:bg-blue-800 transition-colors w-full md:w-auto whitespace-nowrap text-center"
            >
              Track order
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-byke-blue px-6 md:px-4 lg:px-32 py-12 md:py-20">
        <div className="flex flex-col gap-8 md:gap-12">
          {/* Heading */}
          <div className="text-center md:text-left">
            <div className="inline-block border border-byke-light-blue rounded px-4 md:px-6 py-2 md:py-3 mb-4 md:mb-6">
              <span className="text-white text-xs md:text-sm font-medium">
                What we do
              </span>
            </div>
            <h2 className="text-xl md:text-3xl lg:text-4xl font-medium text-white leading-tight max-w-xs md:max-w-none mx-auto md:mx-0">
              Safe & Reliable Delivery Solutions
            </h2>
          </div>

          {/* Services Grid - Mobile Stack, Desktop Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {[
              {
                icon: (
                  <svg
                    width="84"
                    height="116"
                    viewBox="0 0 84 116"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M33.6597 7.16494V1"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M58.3195 35.9347C54.5692 49.0352 37.2046 53.6075 34.1221 54.3268C33.8187 54.404 33.5008 54.404 33.1974 54.3268C30.1149 53.6075 12.7503 49.0352 9 35.9347V27.1497C8.99996 26.717 9.13652 26.2953 9.39021 25.9447C9.64389 25.5942 10.0018 25.3327 10.4128 25.1974L33.0176 17.6454C33.436 17.5166 33.8835 17.5166 34.3019 17.6454L56.9067 25.1974C57.3178 25.3327 57.6756 25.5942 57.9293 25.9447C58.183 26.2953 58.3195 26.717 58.3195 27.1497V35.9347Z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M34.1276 47.6652C31.6888 47.1036 17.9501 43.5341 14.9829 33.3066"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M14.9829 9.98242V23.1357L33.5293 16.5548L52.0757 23.1357V9.98242C52.0757 8.32557 50.7326 6.98242 49.0757 6.98242H17.9829C16.3261 6.98242 14.9829 8.32557 14.9829 9.98242Z"
                      fill="#00D1FF"
                      stroke="white"
                      strokeWidth="2"
                    />
                    <path
                      d="M33.6597 37.9898V17.5427"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M38.9138 36.8963L38.9138 28.5205"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M19.7688 17.7513V11.7686"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M56.8616 20.1447V9.37585"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
                title: "Skateboard Services",
                description:
                  "Following the quality of our service thus having gained trust of our many clients.",
              },
              {
                icon: (
                  <svg
                    width="77"
                    height="116"
                    viewBox="0 0 77 116"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2.3335 45H54.7144"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M32.7142 45V2.91304C32.7142 2.40567 32.5092 1.91908 32.1443 1.56032C31.7795 1.20155 31.2846 1 30.7686 1H7.42165C6.90565 1 6.41079 1.20155 6.04592 1.56032C5.68105 1.91908 5.47607 2.40567 5.47607 2.91304V45"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M32.7144 13.5714H48.5715C50.2283 13.5714 51.5715 14.9146 51.5715 16.5714V43.9524H32.7144V13.5714Z"
                      fill="#00D1FF"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M13.8569 10.4286H21.1903"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M1.28564 40.8096L1.28564 26.1429"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M55.7617 30.333L55.7617 15.6663"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M35.8569 9.38098L43.1903 9.38098"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M17 26.1426H24.3333"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M13.8569 35.5714H21.1903"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M40.0474 35.5714H44.2378"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M40.0474 26.1426H44.2378"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
                title: "Motor bike Services",
                description:
                  "Following the quality of our service thus having gained trust of our many clients.",
              },
              {
                icon: (
                  <svg
                    width="76"
                    height="115"
                    viewBox="0 0 76 115"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M17.3044 55.4348H53.174"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M34.3333 40.4766L49.8553 31.1317"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.6958 37.8877L15.711 43.9029"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M1 35.7139L7.01521 41.7291"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M15.7682 35.4434L25.2257 44.5155C26.4868 45.7266 28.0957 46.4883 29.8132 46.6874C31.5308 46.8865 33.2652 46.5124 34.7585 45.6206L72.7391 23.0045L68.073 17.1449C66.8593 15.6262 65.1553 14.6023 63.269 14.2582C61.3827 13.9141 59.4385 14.2726 57.7877 15.2688L46.6494 21.9765L31.5976 16.8365L27.4584 18.6612C27.1487 18.7971 26.8774 19.0108 26.6696 19.2824C26.4617 19.554 26.3239 19.8749 26.2689 20.2154C26.2139 20.556 26.2435 20.9052 26.355 21.2309C26.4664 21.5567 26.6561 21.8484 26.9065 22.0793L34.608 29.1725L27.5838 33.2845L20.5597 30.2005L16.3452 32.0509C16.0386 32.1859 15.7696 32.397 15.5627 32.6652C15.3558 32.9335 15.2174 33.2503 15.1602 33.5871C15.1029 33.9239 15.1285 34.27 15.2346 34.5941C15.3408 34.9183 15.5242 35.2101 15.7682 35.4434V35.4434Z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M68.9347 18.4782C62.9047 23.2143 56.9523 23.8095 52.6304 18.4782L56.0263 16.2708C60.2464 13.5278 65.8659 14.4887 68.9347 18.4782Z"
                      fill="#00D1FF"
                      stroke="white"
                      strokeWidth="2"
                    />
                  </svg>
                ),
                title: "Bicycle Services",
                description:
                  "Following the quality of our service thus having gained trust of our many clients.",
              },
              {
                icon: (
                  <svg
                    width="77"
                    height="126"
                    viewBox="0 0 77 126"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M42.0713 28.7857V18.8214H47.6681C50.5026 18.8214 53.0574 20.5308 54.1387 23.151L56.1791 28.095C56.3149 28.4241 56.073 28.7857 55.7169 28.7857H42.0713Z"
                      fill="#00D1FF"
                      stroke="white"
                      strokeWidth="2"
                    />
                    <path
                      d="M4.42871 35.4286H42.0716"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M45.3929 53.1431C49.0616 53.1431 52.0357 50.169 52.0357 46.5003C52.0357 42.8315 49.0616 39.8574 45.3929 39.8574C41.7241 39.8574 38.75 42.8315 38.75 46.5003C38.75 50.169 41.7241 53.1431 45.3929 53.1431Z"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M16.6072 53.1431C20.276 53.1431 23.2501 50.169 23.2501 46.5003C23.2501 42.8315 20.276 39.8574 16.6072 39.8574C12.9385 39.8574 9.96436 42.8315 9.96436 46.5003C9.96436 50.169 12.9385 53.1431 16.6072 53.1431Z"
                      fill="#00D1FF"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M38.75 45.3926H23.25"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.90907 45.3926H6.31085C5.81168 45.3926 5.33295 45.1884 4.97998 44.8251C4.62701 44.4617 4.42871 43.9689 4.42871 43.4551V16.3301C4.42871 15.8162 4.62701 15.3234 4.97998 14.9601C5.33295 14.5967 5.81168 14.3926 6.31085 14.3926H42.0716V40.3551"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M42.0713 28.7861H57.5713V43.548C57.5713 44.0374 57.3672 44.5068 57.0038 44.8528C56.6405 45.1989 56.1476 45.3933 55.6338 45.3933H51.8972"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8.85693 28.0946L8.85693 18.8214"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M28.7859 31L38.0591 31"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M28.7855 49.7148L32.1069 49.7148"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
                title: "Local Delivery Services",
                description:
                  "Following the quality of our service thus having gained trust of our many clients.",
              },
            ].map((service, index) => (
              <div key={index} className="flex items-start gap-3 md:gap-4">
                <div className="flex-shrink-0 w-12 md:w-16 lg:w-20 h-12 md:h-16 lg:h-20">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-white text-base md:text-lg lg:text-xl font-semibold mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 text-xs md:text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative">
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/238be2059aad3e7b43bc456661fac8e629044e76?width=2946"
          alt="Delivery map"
          className="w-full h-96 lg:h-[500px] object-cover"
        />
      </section>

      {/* Achievements Section */}
      <section className="bg-byke-blue px-6 md:px-4 lg:px-32 py-12 md:py-16">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-white mb-6 md:mb-8">
            Our Achievements
          </h2>

          <div className="grid grid-cols-2 gap-4 md:gap-8 max-w-sm md:max-w-none mx-auto md:grid-cols-4">
            {[
              { number: "1820+", label: "Frequent Package" },
              { number: "99.5%", label: "Satisfaction Clients" },
              { number: "300+", label: "Company branch" },
              { number: "30k", label: "Business serves" },
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-3 md:p-6 border border-white/10"
              >
                <div className="text-xl md:text-3xl lg:text-4xl font-bold text-white mb-1 md:mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-300 text-xs md:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="px-6 md:px-4 lg:px-32 py-12 md:py-16 text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-black mb-3 md:mb-4">
          Why choose us?
        </h2>
        <p className="text-gray-600 text-sm md:text-base max-w-xs md:max-w-3xl mx-auto mb-8 md:mb-12 leading-relaxed">
          We provide an integrated logistics solution built on Express Parcel,
          Cross Border, Warehousing, Freight and Software value added services
          that helps brands deliver faster and provide a superior experience
        </p>

        {/* Testimonials */}
        <div className="grid grid-cols-1 gap-4 md:gap-6 mb-8 md:mb-12 max-w-xs md:max-w-none mx-auto md:grid-cols-3">
          {[
            {
              name: "John Martin",
              company: "Restoration Company",
              image:
                "https://api.builder.io/api/v1/image/assets/TEMP/10c6dbe9b84ae089d480f1e306a9fef2d7e079da?width=209",
              bg: "bg-byke-blue",
              textColor: "text-white",
            },
            {
              name: "Kathleen Smith",
              company: "Fuel Company",
              bg: "bg-white",
              textColor: "text-gray-800",
            },
            {
              name: "John Martin",
              company: "Restoration Company",
              bg: "bg-byke-blue",
              textColor: "text-white",
            },
          ].map((testimonial, index) => (
            <div
              key={index}
              className={`${testimonial.bg} p-4 md:p-6 lg:p-8 rounded-lg md:rounded-xl`}
            >
              <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                <div className="w-10 md:w-12 lg:w-16 h-10 md:h-12 lg:h-16 rounded-full bg-gray-300 overflow-hidden flex-shrink-0">
                  {testimonial.image && (
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="text-left flex-1 min-w-0">
                  <div
                    className={`font-medium text-xs md:text-sm lg:text-base ${testimonial.textColor}`}
                  >
                    {testimonial.name}
                  </div>
                  <div
                    className={`text-xs md:text-sm ${testimonial.textColor} opacity-80`}
                  >
                    {testimonial.company}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-8 md:w-10 lg:w-12 h-8 md:h-10 lg:h-12 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
                    <span className="text-lg md:text-xl lg:text-2xl">"</span>
                  </div>
                </div>
              </div>
              <p
                className={`text-xs md:text-sm italic ${testimonial.textColor} opacity-80 mb-3 md:mb-4 leading-relaxed`}
              >
                Leverage agile frameworks to provide a robust synopsis for
                strategy foster collaborative thinking to further the overall
                value proposition. Organically grow the holistic world view of
                disruptive innovation via workplace diversity and empowerment.
              </p>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-3 md:w-4 h-3 md:h-4 fill-yellow-400"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button className="bg-byke-blue text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-800 transition-colors inline-flex items-center gap-2">
          <ArrowRight className="w-5 h-5" />
          Get started
        </button>
      </section>

      {/* FAQ Section */}
      <section className="px-6 md:px-4 lg:px-32 py-12 md:py-16">
        <div className="flex flex-col gap-8 md:gap-12">
          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-4xl lg:text-6xl font-medium text-black mb-6 md:mb-8">
              Frequently asked questions
            </h2>

            {/* Mobile/Tablet Category Navigation */}
            <div className="flex items-center justify-center md:justify-start gap-6 md:gap-8 mb-6 md:mb-0">
              {["General", "Clients", "Riders"].map((category, index) => (
                <div key={category} className="flex items-center gap-4">
                  <div
                    className={`text-sm md:text-lg font-semibold ${index === 0 ? "text-black" : "text-gray-400"}`}
                  >
                    {category}
                  </div>
                  {index < 2 && <div className="w-px h-4 bg-gray-400"></div>}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 md:space-y-6">
            {[
              "How do I create an account with Byke ?",
              "How does Byke ensure the security of my deliveries?",
              "What types of deliveries can I perform with Byke ?",
              "What benefits does Byke offer for its users?",
            ].map((question, index) => (
              <div
                key={index}
                className="border-b border-gray-300 pb-4 md:pb-6"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="flex items-center justify-between w-full text-left"
                >
                  <span className="text-sm md:text-lg text-gray-700 font-medium pr-4">
                    {question}
                  </span>
                  <ChevronDown
                    className={`w-4 md:w-6 h-4 md:h-6 text-gray-400 transition-transform flex-shrink-0 ${
                      expandedFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expandedFaq === index && (
                  <div className="mt-3 md:mt-4 text-gray-600 text-sm md:text-base">
                    This is where the answer to the question would be displayed.
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-byke-blue px-6 md:px-4 lg:px-32 py-12 md:py-16">
        <div className="flex flex-col gap-8 md:gap-12">
          {/* Logo */}
          <div className="text-center md:text-left">
            {/* Mobile Logo */}
            <svg
              width="94"
              height="31"
              viewBox="0 0 94 31"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="mx-auto md:mx-0 mb-6 md:mb-8 md:hidden"
            >
              <path
                d="M14.7419 17.7251C17.7676 18.6399 21.1101 19.8361 21.1101 23.4952C21.1101 29.406 17.5917 30.4263 11.3994 30.4263C10.4143 30.4263 7.91627 30.3911 5.69972 30.3911V30.3559H0V5.72754H10.6606C15.9029 5.72754 19.8083 6.36084 19.8083 11.6384C19.8083 14.2067 17.9435 15.5085 14.7067 16.6344C13.6512 16.9862 12.1383 16.74 11.0124 16.74V17.6899C11.7161 17.6899 12.5957 17.5844 13.4401 17.5844C13.8975 17.5844 14.3548 17.6195 14.7419 17.7251ZM5.69972 14.2771H8.76067C11.8568 14.2771 13.8623 13.9956 13.8623 12.0254C13.8623 10.0551 12.0679 10.0199 8.76067 10.0199H5.69972V14.2771ZM5.69972 26.1691H8.58476C13.229 26.1691 15.1641 26.345 15.1641 23.3544C15.1641 20.5046 12.5605 20.2935 7.59962 20.2935C7.2126 20.2935 6.7904 20.2935 5.946 20.2583H5.69972V26.1691Z"
                fill="white"
              />
              <path
                d="M28.9925 5.72754L32.9331 12.1661C33.7423 13.4327 33.8126 15.2974 33.8126 16.8103H34.7626C34.7626 15.2974 34.833 13.4327 35.6422 12.1661L39.7235 5.72754H46.0565L37.2958 18.7102V30.1097H31.385V18.7102L22.6243 5.72754H28.9925Z"
                fill="white"
              />
              <path
                d="M56.0667 12.9401L64.7218 5.72754H72.3215L62.3646 15.1919L73.3066 30.3559H65.9533L57.8259 18.5343L54.7297 21.1027V30.3559H49.03V5.72754H54.7297V12.3068C54.7297 13.3623 53.9909 14.453 53.5687 15.403L54.4483 15.79C54.8705 14.8752 55.2575 13.6086 56.0667 12.9401Z"
                fill="white"
              />
              <path
                d="M75.2114 30.3559V5.72754H93.0846V11.2865H80.9112V15.1215H92.205V20.6805H80.9112V24.797H93.2606V30.3559H75.2114Z"
                fill="white"
              />
              <rect
                x="32.1816"
                y="0.000976562"
                width="4.99982"
                height="4.76173"
                rx="0.595217"
                fill="white"
              />
              <path
                d="M34.8603 2.55961L32.9954 0.603755C32.7787 0.37644 32.9398 0.000178314 33.2539 0.000178301L36.8245 0.000178145C37.0218 0.000178136 37.1817 0.160071 37.1817 0.357308L37.1817 4.10638C37.1817 4.42888 36.788 4.58619 36.5658 4.35252L34.8603 2.55961Z"
                fill="#80CCFA"
              />
            </svg>

            {/* Desktop Logo */}
            <svg
              width="208"
              height="68"
              viewBox="0 0 208 68"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="hidden md:block mb-8"
            >
              <path
                d="M32.8789 39.5322C39.6273 41.5724 47.082 44.2404 47.082 52.4013C47.082 65.5842 39.235 67.8599 25.4243 67.8599C23.2271 67.8599 17.6557 67.7814 12.7121 67.7814V67.7029H0V12.7739H23.7764C35.4684 12.7739 44.1786 14.1864 44.1786 25.9569C44.1786 31.6852 40.0197 34.5886 32.8004 37.0996C30.4464 37.8843 27.0721 37.335 24.5611 37.335V39.4537C26.1305 39.4537 28.0923 39.2183 29.9755 39.2183C30.9956 39.2183 32.0158 39.2968 32.8789 39.5322ZM12.7121 31.8421H19.539C26.4444 31.8421 30.9172 31.2144 30.9172 26.8201C30.9172 22.4257 26.9152 22.3473 19.539 22.3473H12.7121V31.8421ZM12.7121 58.365H19.1467C29.5047 58.365 33.8206 58.7573 33.8206 52.0874C33.8206 45.7313 28.0138 45.2605 16.9495 45.2605C16.0863 45.2605 15.1447 45.2605 13.2614 45.182H12.7121V58.365Z"
                fill="white"
              />
              <path
                d="M64.6623 12.7739L73.451 27.1339C75.2558 29.9589 75.4127 34.1178 75.4127 37.492H77.5314C77.5314 34.1178 77.6883 29.9589 79.4931 27.1339L88.5957 12.7739H102.72L83.1812 41.7293V67.1536H69.9983V41.7293L50.4593 12.7739H64.6623Z"
                fill="white"
              />
              <path
                d="M125.046 28.8603L144.35 12.7739H161.299L139.092 33.8823L163.496 67.7029H147.096L128.97 41.337L122.064 47.0653V67.7029H109.352V12.7739H122.064V27.4478C122.064 29.8019 120.416 32.2345 119.475 34.3532L121.437 35.2163C122.378 33.1761 123.241 30.3512 125.046 28.8603Z"
                fill="white"
              />
              <path
                d="M167.745 67.7029V12.7739H207.608V25.1722H180.457V33.7254H205.646V46.1237H180.457V55.3047H208V67.7029H167.745Z"
                fill="white"
              />
              <rect
                x="71.7751"
                y="0.000488281"
                width="11.1512"
                height="10.6201"
                rx="1.32752"
                fill="white"
              />
              <path
                d="M77.749 5.70854L73.5897 1.34637C73.1063 0.83939 73.4657 0.000211665 74.1662 0.000211634L82.1298 0.000211286C82.5697 0.000211267 82.9263 0.356822 82.9263 0.796722L82.9263 9.15833C82.9263 9.87758 82.0484 10.2284 81.5527 9.70729L77.749 5.70854Z"
                fill="#80CCFA"
              />
            </svg>
          </div>

          {/* Divider */}
          <div className="h-px bg-gray-600 w-full"></div>

          {/* Footer Links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                title: "Company",
                links: ["Product", "Why us?", "About us"],
              },
              {
                title: "Services",
                links: [
                  "Skateboard delivery",
                  "Bicycle delivery",
                  "Motor bike delivery",
                ],
              },
              {
                title: "Legal",
                links: ["Terms of use", "Privacy policy"],
              },
              {
                title: "Support",
                links: ["Contact us", "FAQ"],
              },
            ].map((section, index) => (
              <div key={index}>
                <h3 className="text-white font-medium text-sm md:text-lg mb-3 md:mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-2 md:space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href="#"
                        className="text-gray-300 hover:text-white transition-colors text-xs md:text-sm"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact Info */}
          <div className="text-center md:text-left">
            <div className="mb-4 md:mb-6">
              <div className="flex flex-col md:flex-row items-center gap-2 text-white font-medium mb-2">
                <span className="text-sm md:text-base">+234 819 815 7158</span>
                <span className="hidden md:inline text-gray-400">|</span>
                <span className="text-sm md:text-base">hello@byke.com</span>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-white font-bold text-lg mb-2">Nigeria</h4>
              <p className="text-white text-sm leading-relaxed">
                Office 9796
                <br />
                182 Nwaiba road
                <br />
                Uyo
                <br />
                Akwa Ibom State
                <br />
                E6 2JA
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3">
              {/* LinkedIn, WhatsApp, Instagram, Twitter, Facebook, YouTube icons would go here */}
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-byke-blue text-xs">in</span>
              </div>
              <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">
                <span className="text-white text-xs">W</span>
              </div>
              <div className="w-8 h-8 bg-pink-500 rounded flex items-center justify-center">
                <span className="text-white text-xs">IG</span>
              </div>
              <div className="w-8 h-8 bg-blue-400 rounded flex items-center justify-center">
                <span className="text-white text-xs">T</span>
              </div>
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white text-xs">f</span>
              </div>
              <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center">
                <span className="text-white text-xs">YT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-600 pt-8 flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <span className="text-white">English (United Kingdom)</span>
            <ChevronDown className="w-5 h-5 text-white" />
          </div>

          <div className="flex items-center gap-2 text-white">
            <span className="text-sm">©</span>
            <span className="text-sm">Byke, LLC.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
