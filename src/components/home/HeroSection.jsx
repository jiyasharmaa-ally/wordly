
import LeftHero from "./LeftHero";
import RightHero from "./RightHero";
import { useTheme } from "../../context/ThemeContext";

const HeroSection = () => {
  const { activeTheme } = useTheme();

  return (
    <div
      className="min-h-screen min-w-0 lg:flex"
      style={{
        backgroundColor: activeTheme.background,
        color: activeTheme.text,
      }}
    >
      <div className="min-w-0 lg:w-11/20">
        <LeftHero />
      </div>

      <div className="min-w-0 lg:w-9/20">
        <RightHero />
      </div>
    </div>
  );
};

export default HeroSection;
