import { useState } from 'react';
import { 
  FaBars, FaSearch, FaMicrophone, FaBell, FaHome, 
  FaBolt, FaPlayCircle, FaHistory, FaList, 
  FaVideo, FaClock as FaClockSolid, FaThumbsUp, 
  FaCut, FaChevronDown, FaTh 
} from 'react-icons/fa';
import { FiClock } from 'react-icons/fi';

const YouTubeClone = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const mainNavItems = [
    { icon: <FaHome className="text-white text-lg" />, label: "Home", active: true },
    { icon: <FaBolt className="text-gray-400 text-lg" />, label: "Shorts" },
    { icon: <FaPlayCircle className="text-gray-400 text-lg" />, label: "Subscriptions", hasNew: true },
  ];

  const userNavItems = [
    { icon: <FaHistory className="text-gray-400 text-lg" />, label: "History" },
    { icon: <FaList className="text-gray-400 text-lg" />, label: "Playlists" },
    { icon: <FaVideo className="text-gray-400 text-lg" />, label: "Your videos" },
    { icon: <FiClock className="text-gray-400 text-lg" />, label: "Watch later" },
    { icon: <FaThumbsUp className="text-gray-400 text-lg" />, label: "Liked videos" },
    { icon: <FaCut className="text-gray-400 text-lg" />, label: "Your clips" },
  ];

  const subscriptions = [
    { logo: "https://storage.googleapis.com/a1aa/image/1ddac435-f015-4181-0ca6-a7e3537dcfd6.jpg", name: "92 News HD", isLive: true },
    { logo: "https://storage.googleapis.com/a1aa/image/ed7c9a3f-8d19-411f-ec7f-8cebd61ddccd.jpg", name: "Simplilearn", isLive: true },
    { logo: "https://storage.googleapis.com/a1aa/image/37c67c54-146f-4680-345f-c81226c330c1.jpg", name: "A.J Ahsan", hasNew: true },
    { logo: "https://storage.googleapis.com/a1aa/image/6b4c9243-d2f3-4e83-659c-ce11f4c10b13.jpg", name: "Anas Ali" },
    { logo: "https://storage.googleapis.com/a1aa/image/ddd9fa23-67c7-47e5-0546-009d14a5e274.jpg", name: "Anurag Singh Pr...", hasNew: true },
    { logo: "https://storage.googleapis.com/a1aa/image/cb6af889-08ca-442b-6d9c-7e3c1debc2d1.jpg", name: "Apna College" },
    { logo: "https://storage.googleapis.com/a1aa/image/8c0f6899-579f-427d-a154-52bca2b169dd.jpg", name: "Asbar Ali" },
  ];

  const categories = [
    "All", "Music", "Mixes", "T-Series", "Indian pop music", 
    "Naseebo Lal", "News", "Movie musicals", "Alka Yagnik", 
    "Live", "Dramedy", "Ghazal", "Folk dances", "Recently uploaded"
  ];

  const videos = [
    {
      thumbnail: "https://storage.googleapis.com/a1aa/image/aba8eddb-4d24-48de-ee7a-05cae6f890d4.jpg",
      title: "Mix - Mad Bunny | Pind Peya Saara Jombieland Baneya | Binnu, Kanika| Jasmine Sandlas, Sukh-E | Avvy Sra",
      channel: "Jasmine Sandlas, Sagar, Avvy Sra, and more",
      time: "Updated today",
      duration: "Mix"
    },
    {
      thumbnail: "https://storage.googleapis.com/a1aa/image/62be656f-5d35-4eba-0e1d-f74ba41c1369.jpg",
      title: "Akhian mila ka Dhola |slowed reverb song|slowed reverb song",
      channel: "MahaNoor Abdullah 2.0",
      time: "4.2M views • 1 year ago",
      duration: ""
    },
    {
      thumbnail: "https://storage.googleapis.com/a1aa/image/79547a75-3444-42cf-b67b-bc070316b49c.jpg",
      title: "Punjabi Mashup-7 songs | Shruti Sood and @vishalvocals |",
      channel: "Shruti Sood 🎸",
      time: "442 views • 1 day ago",
      duration: "4:15"
    }
  ];

  const breakingNews = [
    {
      thumbnail: "https://storage.googleapis.com/a1aa/image/0c95a9f2-8f46-42c2-b867-03b4b5d7a72a.jpg",
      title: "Quetta Anti-Terrorism Court hears murder case of woman and man ||| Breaking News",
      label: "BREAKING NEWS",
      duration: "1:50"
    },
    {
      thumbnail: "https://storage.googleapis.com/a1aa/image/97524e63-a0fb-4198-883e-214b044d869e.jpg",
      title: "Quetta | Accused in Degari Double Murd*er Remanded to Police for 10 Days | Breaking News",
      label: ["BREAKING", "NEWS"],
      duration: "1:03"
    },
    {
      thumbnail: "https://storage.googleapis.com/a1aa/image/c20d3f49-9870-4696-6983-f7347eb8a74f.jpg",
      title: "Out | Calls Daughter's Murder a Baloch Tradition",
      label: "HE",
      duration: "03PM"
    }
  ];

  return (
    <div className="bg-[#0f0f0f] text-white select-none min-h-screen">
      {/* Header */}
      <header className="flex items-center px-4 py-2 bg-[#0f0f0f] sticky top-0 z-50 border-b border-[#272727]">
        <button 
          aria-label="Menu" 
          className="text-white text-xl mr-4 focus:outline-none md:hidden"
          onClick={() => setShowMobileMenu(!showMobileMenu)}
        >
          <FaBars />
        </button>
        
        <a className="flex items-center space-x-1" href="#">
          <img 
            alt="YouTube logo" 
            className="w-6 h-6" 
            src="https://storage.googleapis.com/a1aa/image/be0bf268-fa01-43a4-49e1-8dfb503b100f.jpg"
          />
          <span className="text-white font-semibold text-sm">YouTube</span>
          <span className="text-xs text-gray-400 ml-1 hidden sm:inline">PK</span>
        </a>
        
        <form className="flex flex-grow max-w-xl mx-4 hidden sm:flex">
          <input 
            className="flex-grow rounded-l-full bg-[#262626] text-white text-sm px-4 py-1 focus:outline-none" 
            placeholder="Search" 
            type="text"
          />
          <button 
            aria-label="Search" 
            className="bg-[#262626] px-4 rounded-r-full flex items-center justify-center hover:bg-[#3d3d3d]" 
            type="submit"
          >
            <FaSearch className="text-white" />
          </button>
        </form>
        
        <button 
          aria-label="Voice Search" 
          className="bg-[#262626] p-2 rounded-full hover:bg-[#3d3d3d] ml-2 hidden sm:inline"
        >
          <FaMicrophone className="text-white" />
        </button>
        
        <button 
          aria-label="Create" 
          className="ml-4 px-3 py-1 border border-gray-600 rounded-full text-white text-sm hover:bg-[#3d3d3d] hidden md:inline"
        >
          + Create
        </button>
        
        <button 
          aria-label="Notifications" 
          className="relative ml-4 p-2 rounded-full hover:bg-[#3d3d3d]"
        >
          <FaBell className="text-white" />
          <span className="absolute -top-1 -right-1 bg-red-600 text-xs font-semibold rounded-full px-1.5">
            9+
          </span>
        </button>
        
        <button 
          aria-label="User profile" 
          className="ml-4 w-8 h-8 rounded-full overflow-hidden border border-gray-600"
        >
          <img 
            alt="User profile" 
            className="w-full h-full object-cover" 
            src="https://storage.googleapis.com/a1aa/image/181cee60-81e3-421e-713e-74a4abd59fdd.jpg"
          />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex flex-col md:flex-row h-[calc(100vh-48px)] overflow-hidden">
        {/* Sidebar */}
        <nav 
          aria-label="Sidebar" 
          className={`bg-[#0f0f0f] w-full md:w-56 flex-shrink-0 border-t border-[#272727] md:border-t-0 md:border-r md:overflow-y-auto md:h-[calc(100vh-48px)] ${showMobileMenu ? 'block' : 'hidden md:block'}`}
        >
          {/* Main Navigation */}
          <ul className="py-2 space-y-1 text-sm font-semibold flex md:block overflow-x-auto md:overflow-visible scrollbar-hide md:scrollbar-auto">
            {mainNavItems.map((item, index) => (
              <li key={index} className="md:mr-0 mr-4">
                <a 
                  aria-current={item.active ? "page" : undefined}
                  className={`flex items-center space-x-3 px-4 py-2 ${item.active ? 'bg-[#262626] text-white' : 'text-gray-400 hover:bg-[#262626]'} rounded-r-full whitespace-nowrap`}
                  href="#"
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.hasNew && (
                    <span 
                      aria-label="New content indicator" 
                      className="ml-auto w-2 h-2 bg-blue-600 rounded-full inline-block"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* User Section */}
          <section className="mt-6 px-4 text-gray-400 font-semibold text-xs uppercase tracking-wide hidden md:block">
            You
          </section>
          <ul className="py-2 space-y-1 text-sm hidden md:block">
            {userNavItems.map((item, index) => (
              <li key={index}>
                <a 
                  className="flex items-center space-x-3 px-4 py-2 hover:bg-[#262626] rounded-r-full text-gray-400"
                  href="#"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          {/* Subscriptions Section */}
          <section className="mt-6 px-4 text-gray-400 font-semibold text-xs uppercase tracking-wide hidden md:block">
            Subscriptions
          </section>
          <ul className="py-2 space-y-2 text-sm px-2 flex md:block overflow-x-auto md:overflow-visible scrollbar-hide md:scrollbar-auto">
            {subscriptions.map((sub, index) => (
              <li key={index} className="md:mb-2 md:mr-0 mr-4">
                <a 
                  className="flex items-center space-x-3 px-2 py-1 hover:bg-[#262626] rounded-full whitespace-nowrap text-gray-400"
                  href="#"
                >
                  <img 
                    alt={`${sub.name} channel logo`} 
                    className="w-6 h-6 rounded-full" 
                    src={sub.logo}
                  />
                  <span>{sub.name}</span>
                  {sub.isLive && (
                    <span className="ml-auto text-red-600 text-xs font-bold hidden md:inline">
                      (live)
                    </span>
                  )}
                  {sub.hasNew && (
                    <span className="ml-auto w-2 h-2 bg-blue-600 rounded-full inline-block" />
                  )}
                </a>
              </li>
            ))}
            <li className="md:mb-2 md:mr-0 mr-4">
              <button className="flex items-center space-x-3 px-2 py-1 w-full text-gray-400 hover:bg-[#262626] rounded-full whitespace-nowrap">
                <span>Show more</span>
                <FaChevronDown className="text-xs" />
              </button>
            </li>
          </ul>
        </nav>

        {/* Main Content Area */}
        <section className="flex-grow overflow-y-auto px-2 sm:px-4 py-3 space-y-4">
          {/* Categories */}
          <div aria-label="Video categories" className="flex space-x-2 overflow-x-auto scrollbar-hide pb-2">
            {categories.map((category, index) => (
              <button 
                key={index}
                className={`text-xs font-semibold rounded-full px-3 py-1 whitespace-nowrap ${index === 0 ? 'bg-white text-black' : 'bg-[#262626] text-gray-400'}`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Videos Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {videos.map((video, index) => (
              <article key={index} className="space-y-2">
                <div className="relative">
                  <img 
                    alt="" 
                    className="w-full rounded-lg" 
                    src={video.thumbnail}
                  />
                  {video.duration && (
                    <div className="absolute bottom-1 right-2 bg-black bg-opacity-70 text-white text-xs px-1 rounded">
                      {video.duration}
                    </div>
                  )}
                </div>
                <h3 className="text-sm font-semibold text-white leading-tight">
                  {video.title}
                </h3>
                <p className="text-xs text-gray-400 leading-tight">
                  {video.channel}
                </p>
                <p className="text-xs text-gray-500">
                  {video.time}
                </p>
              </article>
            ))}
          </div>

          {/* Breaking News Section */}
          <h2 className="text-white font-bold text-sm mt-6">
            Breaking news
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {breakingNews.map((news, index) => (
              <article key={index} className="space-y-2">
                <div className="relative">
                  <img 
                    alt="" 
                    className="w-full rounded-lg" 
                    src={news.thumbnail}
                  />
                  {Array.isArray(news.label) ? (
                    <>
                      <div className="absolute top-1 left-1 bg-yellow-400 text-black text-xs font-bold px-2 rounded-l">
                        {news.label[0]}
                      </div>
                      <div className="absolute top-1 left-[80px] bg-red-600 text-white text-xs font-bold px-2 rounded-r">
                        {news.label[1]}
                      </div>
                    </>
                  ) : (
                    <div className="absolute top-1 left-1 bg-blue-800 text-white text-xs font-bold px-2 rounded">
                      {news.label}
                    </div>
                  )}
                  <div className="absolute bottom-1 right-2 bg-black bg-opacity-70 text-white text-xs px-1 rounded">
                    {news.duration}
                  </div>
                </div>
                <h3 className="text-xs font-semibold text-white leading-tight">
                  {news.title}
                </h3>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default YouTubeClone;