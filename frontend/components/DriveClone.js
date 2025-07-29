import { useState } from 'react';
import { 
  FaPlus, FaHome, FaFolder, FaDesktop, FaUserFriends, 
  FaClock, FaStar, FaBan, FaTrash, FaCloud, 
  FaSearch, FaFileAlt, FaUser, FaCalendarAlt, 
  FaChevronDown, FaEllipsisV, FaQuestionCircle, 
  FaCog, FaTh, FaTimes 
} from 'react-icons/fa';
import { FiFile, FiImage, FiFileText } from 'react-icons/fi';
import { BsFileEarmarkPdf, BsFileEarmarkZip } from 'react-icons/bs';
import { HiOutlineDocumentText } from 'react-icons/hi';

const DriveClone = () => {
  const [showNotification, setShowNotification] = useState(true);

  const navItems = [
    { icon: <FaHome className="text-base" />, label: "Home", active: true },
    { icon: <FaFolder className="text-base" />, label: "My Drive" },
    { icon: <FaDesktop className="text-base" />, label: "Computers" },
    { icon: <FaUserFriends className="text-base" />, label: "Shared with me" },
    { icon: <FaClock className="text-base" />, label: "Recent" },
    { icon: <FaStar className="text-base" />, label: "Starred" },
    { icon: <FaBan className="text-base" />, label: "Spam" },
    { icon: <FaTrash className="text-base" />, label: "Trash" },
    { icon: <FaCloud className="text-base" />, label: "Storage" },
  ];

  const filterButtons = [
    { icon: <FaFileAlt className="text-xs" />, label: "Type" },
    { icon: <FaUser className="text-xs" />, label: "People" },
    { icon: <FaCalendarAlt className="text-xs" />, label: "Modified" },
    { icon: <FaFolder className="text-xs" />, label: "Location" },
  ];

  const suggestedFolders = [
    { name: "Documents", location: "In My Drive" },
    { name: "Web Projects", location: "In My Drive" },
  ];

  const suggestedFiles = [
    { 
      icon: <FaFileAlt className="text-[#1a73e8]" />, 
      name: "Ahmad CV", 
      reason: "You modified · Mar 28, 2025", 
      owner: "me", 
      location: "Documents" 
    },
    { 
      icon: <BsFileEarmarkZip className="text-[#e3742f]" />, 
      name: "Developer Ahmad Logos (DA).rar", 
      reason: "You uploaded · Jul 2, 2025", 
      owner: "me", 
      location: "My Drive" 
    },
    { 
      icon: <BsFileEarmarkPdf className="text-[#d93025]" />, 
      name: "Ahmad CV.pdf", 
      reason: "You opened · Apr 9, 2025", 
      owner: "me", 
      location: "Documents" 
    },
    { 
      icon: <FiFileText className="text-[#5f6368]" />, 
      name: "Backup-codes-nadeem03049127946 (1).txt", 
      reason: "You created · Apr 9, 2025", 
      owner: "me", 
      location: "Documents" 
    },
    { 
      icon: <FiFile className="text-purple-600" />, 
      name: "Side Pose Image Modification", 
      reason: "You created · Apr 9, 2025", 
      owner: "me", 
      location: "Google AI St..." 
    },
    { 
      icon: <FiImage className="text-[#e3746f]" />, 
      name: "SAVE_20250327_010601 (1) (2) (2).jpg", 
      reason: "You created · Apr 9, 2025", 
      owner: "me", 
      location: "Google AI St..." 
    },
    { 
      icon: <FiImage className="text-[#e3746f]" />, 
      name: "SAVE_20250327_010601 (1) (2) (2).jpg", 
      reason: "You created · Apr 9, 2025", 
      owner: "me", 
      location: "Google AI St..." 
    },
  ];

  const rightSideIcons = [
    { src: "https://storage.googleapis.com/a1aa/image/c1de9d7a-3336-4e0c-8324-cc7f1b46da9a.jpg", alt: "Google Calendar" },
    { src: "https://storage.googleapis.com/a1aa/image/0e09638e-60de-4853-2e93-337a62f74a91.jpg", alt: "Google Keep" },
    { src: "https://storage.googleapis.com/a1aa/image/fe78e1e6-fc9d-4007-4c3c-68db28d8351b.jpg", alt: "Google Tasks" },
    { src: "https://storage.googleapis.com/a1aa/image/7e0672d1-57e0-4f34-1e88-2cbcc06a6f6d.jpg", alt: "Google Contacts" },
  ];

  return (
    <div className="bg-[#121212] text-white min-h-screen flex relative">
      {/* Sidebar */}
      <aside className="flex flex-col bg-[#202124] w-64 min-h-screen p-4 space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <img 
            alt="Google Drive logo" 
            className="w-8 h-8" 
            src="https://upload.wikimedia.org/wikipedia/commons/1/1e/Google_Drive_icon.png"
          />
          <span className="text-white text-lg font-normal select-none">Drive</span>
        </div>
        
        <button className="flex items-center justify-center bg-[#3c4043] hover:bg-[#5f6368] rounded-md text-white text-sm font-medium py-2 px-4 w-20">
          <FaPlus className="mr-2" />
          New
        </button>
        
        <nav className="flex flex-col space-y-1 text-sm font-normal text-[#e8eaed]">
          {navItems.map((item, index) => (
            <a 
              key={index}
              className={`flex items-center space-x-3 ${item.active ? 'bg-[#1a73e8] text-white' : 'hover:bg-[#3c4043]'} rounded-full px-4 py-2`}
              href="#"
            >
              {item.icon}
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
        
        <div className="mt-auto">
          <div className="text-xs text-[#9aa0a6] mb-1">427.6 MB of 15 GB used</div>
          <button className="border border-[#3c4043] rounded-full px-4 py-1 text-xs text-[#8ab4f8] hover:bg-[#3c4043]">
            Get more storage
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-white text-xl font-normal mb-6 text-center">Welcome to Drive</h1>
          
          {/* Search bar */}
          <div className="flex justify-center mb-4">
            <div className="w-full max-w-3xl">
              <div className="relative">
                <input 
                  className="w-full rounded-full bg-[#202124] text-white placeholder-[#8a8a8a] py-2 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a73e8]" 
                  placeholder="Search in Drive" 
                  type="search"
                />
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8a8a8a] text-sm" />
              </div>
            </div>
          </div>
          
          {/* Filters */}
          <div className="flex justify-center space-x-3 mb-6 flex-wrap gap-2">
            {filterButtons.map((button, index) => (
              <button 
                key={index}
                className="flex items-center space-x-1 bg-[#3c4043] hover:bg-[#5f6368] rounded-full px-3 py-1 text-xs font-medium"
                type="button"
              >
                {button.icon}
                <span>{button.label}</span>
                <FaChevronDown className="text-[8px]" />
              </button>
            ))}
          </div>
          
          {/* Suggested folders */}
          <section className="mb-6">
            <div className="flex items-center space-x-2 mb-2 select-none">
              <FaChevronDown className="text-xs" />
              <span className="text-sm font-semibold text-white">Suggested folders</span>
            </div>
            <div className="flex space-x-4">
              {suggestedFolders.map((folder, index) => (
                <div 
                  key={index}
                  className="flex items-center space-x-3 bg-[#202124] rounded-lg px-4 py-3 w-44 cursor-pointer hover:bg-[#3c4043]"
                >
                  <FaFolder className="text-[#fbbc04] text-lg" />
                  <div className="flex flex-col text-xs text-white">
                    <span className="font-semibold">{folder.name}</span>
                    <span className="text-[#8a8a8a]">{folder.location}</span>
                  </div>
                  <button 
                    aria-label={`More options for ${folder.name} folder`}
                    className="ml-auto text-[#8a8a8a] hover:text-white"
                    type="button"
                  >
                    <FaEllipsisV />
                  </button>
                </div>
              ))}
            </div>
          </section>
          
          {/* Suggested files */}
          <section>
            <div className="flex items-center space-x-2 mb-2 select-none">
              <FaChevronDown className="text-xs" />
              <span className="text-sm font-semibold text-white">Suggested files</span>
            </div>
            <table className="w-full text-left text-xs text-[#e8eaed] border-separate border-spacing-y-1">
              <thead>
                <tr className="border-b border-[#3c4043]">
                  <th className="pl-3 py-2 font-semibold">Name</th>
                  <th className="py-2 font-semibold">Reason suggested</th>
                  <th className="py-2 font-semibold">Owner</th>
                  <th className="pr-3 py-2 font-semibold">Location</th>
                  <th className="w-6"></th>
                </tr>
              </thead>
              <tbody>
                {suggestedFiles.map((file, index) => (
                  <tr key={index} className="bg-[#202124] rounded-lg">
                    <td className="pl-3 py-2 flex items-center space-x-2">
                      {file.icon}
                      <span className="font-semibold">{file.name}</span>
                    </td>
                    <td className="py-2">{file.reason}</td>
                    <td className="py-2">
                      <img 
                        alt="User avatar" 
                        className="w-6 h-6 rounded-full inline-block" 
                        src="https://storage.googleapis.com/a1aa/image/ef070b87-b0b0-4076-ba57-c0b0aa8d8ed0.jpg"
                      />
                      <span className="ml-1">{file.owner}</span>
                    </td>
                    <td className="pr-3 py-2 flex items-center space-x-1">
                      <FaFolder />
                      <span>{file.location}</span>
                    </td>
                    <td className="pr-3 py-2 text-[#8a8a8a] cursor-pointer">
                      <FaEllipsisV />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      </main>

      {/* Right side icons bar */}
      <aside className="fixed right-0 top-20 flex flex-col space-y-4 p-2 bg-transparent z-20 w-10">
        {rightSideIcons.map((icon, index) => (
          <button 
            key={index}
            aria-label={icon.alt}
            className="bg-[#202124] rounded-full p-2 hover:bg-[#3c4043] text-white"
            type="button"
          >
            <img alt={icon.alt} className="w-6 h-6" src={icon.src} />
          </button>
        ))}
      </aside>

      {/* Top right icons */}
      <div className="fixed top-4 right-4 flex items-center space-x-4 text-white z-30 select-none text-lg">
        <button aria-label="Help" className="hover:bg-[#3c4043] rounded-full p-2" type="button">
          <FaQuestionCircle />
        </button>
        <button aria-label="Settings" className="hover:bg-[#3c4043] rounded-full p-2" type="button">
          <FaCog />
        </button>
        <button aria-label="Starred" className="hover:bg-[#3c4043] rounded-full p-2" type="button">
          <FaStar />
        </button>
        <button aria-label="Google apps" className="hover:bg-[#3c4043] rounded-full p-2" type="button">
          <FaTh />
        </button>
        <button aria-label="User profile" className="hover:bg-[#3c4043] rounded-full p-1 border border-[#3c4043]" type="button">
          <img 
            alt="User profile" 
            className="w-8 h-8 rounded-full" 
            src="https://storage.googleapis.com/a1aa/image/ff617960-e27e-4bdf-859c-67bea84105f0.jpg"
          />
        </button>
      </div>

      {/* Bottom left notification */}
      {showNotification && (
        <div className="fixed bottom-4 left-4 bg-[#3c4043] rounded-md p-3 max-w-md text-xs text-[#e8eaed] flex items-center space-x-4">
          <span>
            Get notifications on your desktop for shared files and important events
          </span>
          <button 
            aria-label="Turn on notifications" 
            className="text-[#8ab4f8] hover:underline font-medium" 
            type="button"
          >
            Turn on
          </button>
          <button 
            aria-label="Close notification" 
            className="text-[#e8eaed] hover:text-white" 
            onClick={() => setShowNotification(false)}
            type="button"
          >
            <FaTimes />
          </button>
        </div>
      )}
    </div>
  );
};

export default DriveClone;