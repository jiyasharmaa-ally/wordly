
import Nav from "../components/home/Nav";
import StatsMain from "../components/Stats/StatsMain";
import { useTheme } from "../context/ThemeContext";

const Stats = () => {
    const { activeTheme } = useTheme();

    return (
        <div
            className="min-h-screen"
            style={{
                backgroundColor: activeTheme.background,
                color: activeTheme.text
            }}
        >
            <Nav />
            <StatsMain />
        </div>
    );
};

export default Stats;
