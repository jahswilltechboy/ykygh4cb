import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Shield, Clock, MapPin, Star, ArrowRight } from "lucide-react";

export default function Services() {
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
        <div className="relative bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 rounded-none md:rounded-[50px] overflow-hidden min-h-[300px] md:min-h-[500px] lg:min-h-[600px]">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/238be2059aad3e7b43bc456661fac8e629044e76?width=2946"
            alt="Delivery services background"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-purple-900/60 to-transparent"></div>

          <div className="relative z-10 flex flex-col justify-center h-full px-6 md:px-8 lg:px-20 py-12 md:py-20">
            <div className="max-w-2xl">
              <h1 className="text-2xl md:text-4xl lg:text-6xl font-medium text-white leading-tight mb-4 md:mb-6">
                Our Services
              </h1>
              <p className="text-white text-sm md:text-base lg:text-lg leading-relaxed max-w-md lg:max-w-lg">
                Discover our comprehensive range of delivery solutions designed
                to meet every logistics need. From fast skateboard deliveries to
                large-scale freight services, we deliver with reliability and
                speed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="bg-byke-blue px-4 lg:px-32 py-12 md:py-20">
        <div className="text-center mb-12">
          <div className="inline-block border border-byke-light-blue rounded px-6 py-3 mb-6">
            <span className="text-white text-sm font-medium">What we do</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-white leading-tight mb-8">
            Safe & Reliable Delivery Solutions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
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
                "Fast and eco-friendly delivery for small packages within the city. Perfect for documents, food, and lightweight items with quick turnaround times.",
              features: [
                "Same-day delivery",
                "Eco-friendly transport",
                "Perfect for documents",
                "City-wide coverage",
              ],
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
                "Fast and reliable delivery for medium-sized packages. Ideal for e-commerce deliveries, retail orders, and urgent business documents.",
              features: [
                "Fast delivery",
                "Medium package capacity",
                "Weather protection",
                "Extended range coverage",
              ],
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
                "Sustainable and cost-effective delivery for local areas. Perfect for food delivery, small packages, and environmentally conscious customers.",
              features: [
                "Eco-friendly option",
                "Local area coverage",
                "Cost-effective",
                "Zero emissions",
              ],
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
                "Comprehensive delivery solutions for larger packages and bulk items. Perfect for businesses, furniture, appliances, and heavy-duty deliveries.",
              features: [
                "Large package capacity",
                "Bulk delivery options",
                "Professional handling",
                "Wide coverage area",
              ],
            },
          ].map((service, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 md:p-8 border border-white/10"
            >
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 md:w-24 md:h-24">{service.icon}</div>
              </div>
              <h3 className="text-white text-xl md:text-2xl font-semibold mb-4 text-center">
                {service.title}
              </h3>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6 text-center">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center text-gray-300 text-sm"
                  >
                    <Star className="w-4 h-4 text-byke-orange mr-2 fill-current" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="px-4 lg:px-32 py-12 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-black mb-6">
            Why Choose Our Services?
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            We provide comprehensive delivery solutions that meet all your
            logistics needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Shield className="w-12 h-12 text-byke-blue" />,
              title: "Secure & Safe",
              description:
                "Your packages are insured and handled with care. Real-time tracking ensures complete transparency.",
            },
            {
              icon: <Clock className="w-12 h-12 text-byke-blue" />,
              title: "Fast & Reliable",
              description:
                "Same-day delivery available. On-time delivery guarantee with professional service standards.",
            },
            {
              icon: <MapPin className="w-12 h-12 text-byke-blue" />,
              title: "Wide Coverage",
              description:
                "Extensive delivery network covering urban and suburban areas. No location too far or too close.",
            },
          ].map((benefit, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white rounded-lg shadow-sm border border-gray-200"
            >
              <div className="flex justify-center mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-semibold text-black mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Service Areas */}
      <section className="bg-gray-50 px-4 lg:px-32 py-12 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-medium text-black mb-4">
            Service Areas
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            We proudly serve these areas with our comprehensive delivery
            network.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            "Uyo",
            "Port Harcourt",
            "Lagos",
            "Abuja",
            "Calabar",
            "Akure",
            "Ibadan",
            "Kano",
            "Jos",
            "Enugu",
            "Aba",
            "Warri",
          ].map((city, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-lg shadow-sm text-center"
            >
              <h3 className="text-byke-blue font-semibold">{city}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-4 lg:px-32 py-12 md:py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-medium text-black mb-6">
            Ready to get started?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Choose from our range of delivery services and experience the
            difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/track"
              className="bg-byke-blue text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-800 transition-colors inline-flex items-center justify-center gap-2"
            >
              Start Shipping
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/contact"
              className="bg-white text-byke-blue border-2 border-byke-blue px-8 py-4 rounded-lg font-medium hover:bg-blue-50 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
