import { FaBed, FaPlane, FaSubway, FaBus, FaUmbrellaBeach } from "react-icons/fa";

export default function NavTabs() {
  const NavTabs = [
    { icon: FaBed, label: "Hotels", active: true, href: "" },
    { icon: FaPlane, label: "By air", active: false, href: "" },
    { icon: FaSubway, label: "Railway station", active: false, href: "" },
    { icon: FaBus, label: "The buses", active: false, href: "" },
    { icon: FaUmbrellaBeach, label: "Tours", active: false, href: "" },
  ];

  return (
    <div className="relative w-full -mt-40 h-24 md:h-32">
      {/* Nav Tabs */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-2/3 px-5">
        <div className="bg-white shadow-sm rounded-xl p-4 flex gap-10 overflow-x-auto sm:justify-center hide-scrollbar">
          {NavTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <div
                key={tab.label}
                className={`flex items-center  gap-2 cursor-pointer font-semibold text-sm md:text-base relative group ${
                  tab.active ? "text-orange-500" : "text-gray-700"
                }`}
              >
                <Icon
                  className={`text-lg md:text-xl ${
                    tab.active ? "text-orange-500" : "text-gray-700 group-hover:text-orange-500 transition-colors"
                  }`}
                />
                <span
                  className={
                    tab.active
                      ? "text-orange-500"
                      : "group-hover:text-orange-500 transition-colors"
                  }
                >
                  {tab.label}
                </span>

                {/* الشريط السفلي: يظهر عند hover أو عندما يكون العنصر نشط */}
                <span
                  className={
                    "absolute -bottom-1 left-0 w-full h-0.5 bg-orange-500 rounded transition-opacity duration-200 " +
                    (tab.active ? "opacity-100" : "opacity-0 group-hover:opacity-100")
                  }
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}