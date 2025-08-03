import { Search } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { TabNavigation } from "../components/TabNavigation";
import { SearchDropdown } from "../components/SearchDropdown";
import { CityCard } from "../components/CityCard";

export function HomePage() {
  const cities = [
    {
      id: "ahmedabad",
      name: "Ahmedabad",
      state: "Gujarat",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/60bd3d611b84f6c8c1259219dc113d683b42f2cd?width=664",
    },
    {
      id: "delhi",
      name: "Delhi",
      state: "New Delhi",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/85e95a7757da82a697cc2269d93cd6f29bea9bda?width=664",
    },
    {
      id: "gandhinagar",
      name: "Gandhinagar",
      state: "Gujarat",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/520bc9472cc56c3ad72dc40d9d03d8fffd9c13ce?width=664",
    },
  ];

  return (
    <div className="min-h-screen bg-white font-mada">
      <Header />

      <main className="max-w-[1280px] mx-auto px-[84px]">
        {/* Title Section */}
        <div className="pt-[17px] pb-14">
          <div className="flex flex-col gap-14">
            <div>
              <div className="text-brand-red text-base font-bold mb-6">
                RESOURCES
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-[40px] leading-[45px] text-brand-black font-mada mb-0">
                    Figure Grounds of Indian Cities
                  </h1>
                </div>
                <div className="max-w-[556px]">
                  <p className="text-base text-brand-gray font-mada">
                    A digital repository of maps of Indian cities, providing
                    spatial data to support a deeper understanding of the form
                    and structure of cities.
                  </p>
                </div>
              </div>
            </div>

            {/* Tab Navigation */}
            <TabNavigation activeTab="home" />
          </div>
        </div>

        {/* Search Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-[1107px]">
            <div className="w-[332px]">
              <SearchDropdown />
            </div>
            <div className="flex items-center">
              <Search className="w-5 h-5 text-brand-black cursor-pointer hover:text-brand-red transition-colors" />
            </div>
          </div>
        </div>

        {/* Cities Grid */}
        <div className="pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-[58px] gap-y-12">
            {cities.map((city) => (
              <CityCard
                key={city.id}
                id={city.id}
                name={city.name}
                state={city.state}
                image={city.image}
              />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
