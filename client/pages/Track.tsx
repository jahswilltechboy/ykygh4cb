import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  MessageSquare,
  Star,
  Send,
  Menu,
  User,
  ArrowRightCircle,
} from "lucide-react";

export default function Track() {
  const [orderNumber, setOrderNumber] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
          <div className="hidden lg:block text-black text-xl font-normal">
            Ship Now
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
        <div className="relative bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 rounded-none md:rounded-[50px] overflow-hidden min-h-[300px] md:min-h-[500px] lg:min-h-[600px]">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/b31f721d40dec8714a7c98ae0d2da3f2b59f5bcb?width=3368"
            alt="Map background"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-purple-900/60 to-transparent"></div>

          <div className="relative z-10 flex flex-col justify-center h-full px-6 md:px-8 lg:px-20 py-12 md:py-20">
            <div className="max-w-2xl">
              <h1 className="text-2xl md:text-4xl lg:text-6xl font-medium text-white leading-tight mb-4 md:mb-6">
                Track order
              </h1>
              <p className="text-white text-sm md:text-base lg:text-lg leading-relaxed max-w-md lg:max-w-lg">
                We provide an integrated logistics solution built on Express
                Parcel, Cross Border, Warehousing, Freight and Software value
                added services that helps brands deliver faster and provide a
                superior experience
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Track Order Form */}
      <section className="px-4 lg:px-32 py-8 md:py-12">
        <div className="flex flex-col gap-3 md:gap-4 md:flex-row items-center max-w-4xl mx-auto">
          <div className="flex-1 w-full">
            <input
              type="text"
              placeholder="Enter order number"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              className="w-full px-4 md:px-6 py-3 md:py-4 border border-gray-300 rounded-lg text-sm md:text-lg focus:outline-none focus:ring-2 focus:ring-byke-blue placeholder-gray-400"
            />
          </div>
          <button className="bg-byke-blue text-white px-6 md:px-8 py-3 md:py-4 rounded-lg text-sm md:text-lg font-medium hover:bg-blue-800 transition-colors w-full md:w-auto whitespace-nowrap">
            Track order
          </button>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative px-4 lg:px-32 py-8">
        <div className="relative h-[400px] md:h-[600px] lg:h-[700px] rounded-lg overflow-hidden">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/395f4deb58017cec226bab932d260a46d094f06a?width=2880"
            alt="Delivery map"
            className="w-full h-full object-cover"
          />

          {/* Route Path */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1440 1028"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M655 183L684 193V213L675 233L648 283L762 323C765 324 773 325.7 781 324.5C789 323.3 802.667 317.667 808.5 315H811.5L816 316.5L818 318.5L821.5 324.5L843.5 384.5L846 389.5L849 393.5L855 403L858 410L859.5 417.5L861 426L862.5 437L863.5 443L866 450.5L868.5 455.5L870 460V465V470.5L871.5 475L880 498L887.5 506.5L900 516.5L905 526L906.5 532L1015.5 498L1020 507.5L1027.5 520.5L1036.5 531L1047 542L1055 546.5L1063 547.5L1072.5 549L1077 550.5L1084.5 555.5L1088.5 561.5L1092 568.5L1096 584.5L1109 598L1128 616L1133.5 625L1142 649L1144.5 661L1146 671V679.5L1147 683.5L1169.5 752.5L1179.5 750.5H1186.5L1192 752.5L1205 760.5H1208.5L1236.5 750.5"
              stroke="#5932EA"
              strokeWidth="4"
              fill="none"
            />
          </svg>

          {/* Location Markers */}
          <div className="absolute top-[15%] left-[45%] transform -translate-x-1/2 -translate-y-1/2">
            <div className="bg-white rounded-lg shadow-lg p-3 mb-2 min-w-[200px]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-green-500"></div>
                </div>
                <div>
                  <div className="font-semibold text-sm">2972 Westheimer</div>
                  <div className="text-gray-500 text-xs">
                    Rd. Santa Ana, Illinois 85486
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-[15%] right-[25%] transform translate-x-1/2 translate-y-1/2">
            <div className="bg-white rounded-lg shadow-lg p-3 min-w-[200px]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-purple-500"></div>
                </div>
                <div>
                  <div className="font-semibold text-sm">8502 Preston</div>
                  <div className="text-gray-500 text-xs">
                    Rd. Inglewood, Maine 98380
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Vehicle Icon */}
          <div className="absolute top-1/2 left-[60%] transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 2L3 7L12 12L21 7L12 2Z" fill="#5932EA" />
                <path
                  d="M3 12L12 17L21 12"
                  stroke="#5932EA"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Order Card */}
      <section className="px-4 lg:px-32 py-8">
        <div className="max-w-2xl mx-auto bg-white rounded-xl border border-byke-blue shadow-lg p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <div className="text-gray-500 text-sm font-medium mb-1">
                Order number
              </div>
              <div className="text-black text-lg font-bold">EV-2017002346</div>
              <div className="text-gray-600 text-sm mt-1">Clothes</div>
            </div>

            <div className="flex items-center gap-3">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/10c6dbe9b84ae089d480f1e306a9fef2d7e079da?width=209"
                alt="David Steward"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <div className="text-gray-500 text-sm">Rider</div>
                <div className="text-black font-semibold">David Steward</div>
                <div className="text-gray-600 text-sm">Bicycle rider</div>
              </div>
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-colors">
                  <Phone className="w-5 h-5 text-byke-blue" />
                </button>
                <button className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-colors relative">
                  <MessageSquare className="w-5 h-5 text-byke-blue" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
                </button>
              </div>
            </div>
          </div>

          <hr className="border-gray-200 mb-6" />

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-green-500"></div>
                </div>
                <div>
                  <div className="font-semibold text-sm">2972 Westheimer</div>
                  <div className="text-gray-500 text-xs">
                    Rd. Santa Ana, Illinois 85486
                  </div>
                </div>
              </div>

              <div className="w-16 h-px bg-gray-300 hidden md:block"></div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-purple-500"></div>
                </div>
                <div>
                  <div className="font-semibold text-sm">8502 Preston</div>
                  <div className="text-gray-500 text-xs">
                    Rd. Inglewood, Maine 98380
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="bg-byke-blue px-4 lg:px-32 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="flex items-center gap-6">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/10c6dbe9b84ae089d480f1e306a9fef2d7e079da?width=209"
              alt="David Steward"
              className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover"
            />
            <div>
              <h3 className="text-white text-2xl md:text-3xl font-bold mb-2">
                David Steward
              </h3>
              <div className="border border-yellow-400 rounded-full px-4 py-1 inline-block mb-3">
                <span className="text-white text-sm">Bicycle rider</span>
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
                <span className="text-white text-sm ml-2">3.0</span>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <p className="text-white/80 text-sm md:text-base leading-relaxed">
              Delhivery's infrastructure and technology power our Express parcel
              service that caters to eCommerce marketplaces, D2C brands,
              omnichannel retailers, small and medium industries, large
              enterprises and consumers. With Industry leading TATs and service
              level adherence, we ensure that your shipments reach more than
              99.5% of India's population reliably and effectively.
            </p>
          </div>
        </div>
      </section>

      {/* Delivery History */}
      <section className="px-4 lg:px-32 py-12 md:py-16">
        <div className="mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-medium text-black mb-4">
            Delivery History
          </h2>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl">
            Providing a better service is all that matters to us, leave a review
            for our riders for better management.
          </p>
        </div>

        <div className="grid gap-6 md:gap-8">
          {/* Delivery Card 1 */}
          <div className="bg-white rounded-xl border border-byke-blue shadow-lg p-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
              <div>
                <div className="text-gray-500 text-sm font-medium mb-1">
                  Order number
                </div>
                <div className="text-black text-lg font-bold">
                  EV-2017002543
                </div>
                <div className="text-gray-600 text-sm mt-1">Food Materials</div>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/10c6dbe9b84ae089d480f1e306a9fef2d7e079da?width=209"
                  alt="David Steward"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="text-gray-500 text-sm">Rider</div>
                  <div className="text-black font-semibold">David Steward</div>
                  <div className="text-gray-600 text-sm">Bicycle rider</div>
                </div>
                <div className="flex gap-1">
                  {[...Array(4)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <Star className="w-4 h-4 text-yellow-400" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="Send a review"
                    className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg text-sm focus:outline-none focus:border-byke-blue placeholder-gray-400"
                  />
                  <button className="p-2 rounded-lg bg-yellow-400 hover:bg-yellow-500 transition-colors">
                    <Send className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>

            <hr className="border-gray-200" />
          </div>

          {/* Delivery Card 2 */}
          <div className="bg-white rounded-xl border border-byke-blue shadow-lg p-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
              <div>
                <div className="text-gray-500 text-sm font-medium mb-1">
                  Order number
                </div>
                <div className="text-black text-lg font-bold">
                  EV-2017002565
                </div>
                <div className="text-gray-600 text-sm mt-1">Goods</div>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/10c6dbe9b84ae089d480f1e306a9fef2d7e079da?width=209"
                  alt="David Steward"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="text-gray-500 text-sm">Rider</div>
                  <div className="text-black font-semibold">David Steward</div>
                  <div className="text-gray-600 text-sm">Bicycle rider</div>
                </div>
                <div className="flex gap-1">
                  {[...Array(4)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                  <Star className="w-4 h-4 text-yellow-400" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="Send a review"
                    className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg text-sm focus:outline-none focus:border-byke-blue placeholder-gray-400"
                  />
                  <button className="p-2 rounded-lg bg-yellow-400 hover:bg-yellow-500 transition-colors">
                    <Send className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>
            </div>

            <hr className="border-gray-200" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-byke-blue text-white px-4 lg:px-32 py-12">
        <div className="flex flex-col gap-12">
          {/* Logo */}
          <div>
            <svg
              width="208"
              height="68"
              viewBox="0 0 208 68"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M32.8789 39.5317C39.6273 41.5719 47.082 44.2399 47.082 52.4008C47.082 65.5837 39.235 67.8594 25.4243 67.8594C23.2271 67.8594 17.6557 67.7809 12.7121 67.7809V67.7024H0V12.7734H23.7764C35.4684 12.7734 44.1786 14.1859 44.1786 25.9564C44.1786 31.6847 40.0197 34.5881 32.8004 37.0991C30.4464 37.8838 27.0721 37.3345 24.5611 37.3345V39.4532C26.1305 39.4532 28.0923 39.2178 29.9755 39.2178C30.9956 39.2178 32.0158 39.2963 32.8789 39.5317ZM12.7121 31.8416H19.539C26.4444 31.8416 30.9172 31.2139 30.9172 26.8196C30.9172 22.4252 26.9152 22.3468 19.539 22.3468H12.7121V31.8416ZM12.7121 58.3645H19.1467C29.5047 58.3645 33.8206 58.7568 33.8206 52.0869C33.8206 45.7308 28.0138 45.26 16.9495 45.26C16.0863 45.26 15.1447 45.26 13.2614 45.1815H12.7121V58.3645Z"
                fill="white"
              />
              <path
                d="M64.6623 12.7734L73.451 27.1334C75.2558 29.9584 75.4127 34.1173 75.4127 37.4915H77.5314C77.5314 34.1173 77.6883 29.9584 79.4931 27.1334L88.5957 12.7734H102.72L83.1812 41.7289V67.1531H69.9983V41.7289L50.4593 12.7734H64.6623Z"
                fill="white"
              />
              <path
                d="M125.046 28.8598L144.35 12.7734H161.299L139.092 33.8819L163.496 67.7024H147.096L128.97 41.3365L122.064 47.0648V67.7024H109.352V12.7734H122.064V27.4473C122.064 29.8014 120.416 32.234 119.475 34.3527L121.437 35.2159C122.378 33.1756 123.241 30.3507 125.046 28.8598Z"
                fill="white"
              />
              <path
                d="M167.745 67.7024V12.7734H207.608V25.1717H180.457V33.7249H205.646V46.1232H180.457V55.3042H208V67.7024H167.745Z"
                fill="white"
              />
              <rect
                x="71.7749"
                y="0.000976562"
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

          <hr className="border-gray-600" />

          {/* Footer Content */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-white text-lg font-medium mb-4">Company</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Product
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Why us?
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    About us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white text-lg font-medium mb-4">Services</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Skateboard delivery
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Bicycle delivery
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Motor bike delivery
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white text-lg font-medium mb-4">Legal</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Terms of use
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Privacy policy
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white text-lg font-medium mb-4">Support</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    Contact us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              <span className="text-white text-lg">+234 819 815 7158</span>
              <div className="w-px h-6 bg-gray-600"></div>
              <span className="text-white text-lg">hello@byke.com</span>
            </div>

            <div>
              <div className="text-white font-semibold mb-1">Nigeria</div>
              <div className="text-gray-300 text-sm">
                Office 9796
                <br />
                182 Nwaiba road
                <br />
                Uyo
                <br />
                Akwa Ibom State
                <br />
                E6 2JA
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              <span className="text-white text-lg">
                English (United Kingdom)
              </span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12.5303 17.1397C12.2374 17.4326 11.7626 17.4326 11.4697 17.1397L3.96967 9.63971C3.67678 9.34681 3.67678 8.87194 3.96967 8.57905C4.26256 8.28615 4.73744 8.28615 5.03033 8.57905L12 15.5487L18.9697 8.57905C19.2626 8.28615 19.7374 8.28615 20.0303 8.57905C20.3232 8.87194 20.3232 9.34681 20.0303 9.63971L12.5303 17.1397Z"
                  fill="white"
                />
              </svg>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8 0C6.4087 0 4.88258 0.632141 3.75736 1.75736C2.63214 2.88258 2 4.4087 2 8C2 9.5913 2.63214 11.1174 3.75736 12.2426C4.88258 13.3679 6.4087 14 8 14C9.5913 14 11.1174 13.3679 12.2426 12.2426C13.3679 11.1174 14 9.5913 14 8C14 6.4087 13.3679 4.88258 12.2426 3.75736C11.1174 2.63214 9.5913 2 8 2ZM8 12.8C6.6 12.8 5.4 11.6 5.4 10.2C5.4 8.8 6.6 7.6 8 7.6C9.4 7.6 10.6 8.8 10.6 10.2C10.6 11.6 9.4 12.8 8 12.8Z"
                    fill="white"
                  />
                </svg>
                <span className="text-white text-sm">Byke, LLC.</span>
              </div>

              <div className="flex items-center gap-3">
                {/* Social Media Icons */}
                <a
                  href="#"
                  className="text-white hover:text-gray-300 transition-colors"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-white hover:text-gray-300 transition-colors"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-white hover:text-gray-300 transition-colors"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
