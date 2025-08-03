import { useParams, Link } from "react-router-dom";
import { ChevronLeft, Download } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { TabNavigation } from "../components/TabNavigation";

export function CityDetailPage() {
  const { cityId } = useParams<{ cityId: string }>();

  // Mock data - in real app this would come from API/database
  const cityData = {
    ahmedabad: {
      name: "Ahmedabad",
      state: "Gujarat",
      coordinates: "23°02'N, 72°57'E",
      elevation: "50",
      area: "466",
      population: "55.8",
      mainImage:
        "https://api.builder.io/api/v1/image/assets/TEMP/c4f86a93fcba2dc30b8a7de9af7873f9dc9e4ea8?width=2220",
      keymap:
        "https://api.builder.io/api/v1/image/assets/TEMP/c6e38af480a59302e8ac5f5694d132f0e100a8df?width=422",
      description:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud   Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet doloremagna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud  Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat",
    },
    delhi: {
      name: "Delhi",
      state: "New Delhi",
      coordinates: "28°36'N, 77°12'E",
      elevation: "216",
      area: "1484",
      population: "321.8",
      mainImage:
        "https://api.builder.io/api/v1/image/assets/TEMP/85e95a7757da82a697cc2269d93cd6f29bea9bda?width=664",
      keymap:
        "https://api.builder.io/api/v1/image/assets/TEMP/c6e38af480a59302e8ac5f5694d132f0e100a8df?width=422",
      description:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud   Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet doloremagna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud  Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat",
    },
    gandhinagar: {
      name: "Gandhinagar",
      state: "Gujarat",
      coordinates: "23°13'N, 72°68'E",
      elevation: "81",
      area: "649",
      population: "2.9",
      mainImage:
        "https://api.builder.io/api/v1/image/assets/TEMP/520bc9472cc56c3ad72dc40d9d03d8fffd9c13ce?width=664",
      keymap:
        "https://api.builder.io/api/v1/image/assets/TEMP/c6e38af480a59302e8ac5f5694d132f0e100a8df?width=422",
      description:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud   Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet doloremagna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud  Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat",
    },
  };

  const city = cityData[cityId as keyof typeof cityData];

  if (!city) {
    return (
      <div className="min-h-screen bg-white font-mada">
        <Header />
        <main className="max-w-[1280px] mx-auto px-[84px] py-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-brand-black mb-4">
              City Not Found
            </h1>
            <Link to="/" className="text-brand-red hover:underline">
              Return to Home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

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

        {/* Back Button */}
        <div className="mb-8">
          <Link
            to="/"
            className="flex items-center gap-2 text-brand-red font-bold text-xs hover:underline"
          >
            <ChevronLeft className="w-3 h-3" />
            BACK
          </Link>
        </div>

        {/* City Info */}
        <div className="mb-16">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-[40px] text-brand-text-gray font-light">
                {city.name}
              </h2>
              <p className="text-2xl text-brand-text-gray font-light">
                {city.state}
              </p>
            </div>

            {/* Keymap */}
            <div className="w-[211px] h-[211px]">
              <img
                src={city.keymap}
                alt={`${city.name} keymap`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* City Stats and Main Image */}
        <div className="flex gap-8 mb-16">
          {/* Stats */}
          <div className="w-[218px] shrink-0">
            <div className="text-base text-brand-gray font-mada leading-relaxed">
              <div>{city.coordinates}</div>
              <div>Elevation in metres - {city.elevation}</div>
              <div>Corporation Area in Sqkm - {city.area}</div>
              <div>Population in Lakhs - {city.population}</div>
            </div>
          </div>

          {/* Main Image */}
          <div className="flex-1">
            <div className="w-full max-w-[1110px]">
              <img
                src={city.mainImage}
                alt={`${city.name} figure ground map`}
                className="w-full h-auto shadow-[0_0_4px_rgba(0,0,0,0.25)]"
              />
            </div>
          </div>
        </div>

        {/* Download Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <Download className="w-5 h-5 text-black" />
            <span className="text-base text-brand-black font-mada">
              Download
            </span>
            <div className="flex-1 h-[2px] bg-brand-text-gray"></div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-[22px] h-[22px] rounded-full border border-gray-300 bg-gray-100 relative">
                <div className="w-[10px] h-[10px] rounded-full bg-brand-red absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
              </div>
              <span className="text-sm text-brand-black">PDF</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-[22px] h-[22px] rounded-full border border-gray-300 bg-gray-100"></div>
              <span className="text-sm text-brand-black">JPEG</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="pb-24">
          <div className="max-w-[723px] ml-auto">
            <p className="text-base text-brand-gray font-mada leading-relaxed">
              {city.description}
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
