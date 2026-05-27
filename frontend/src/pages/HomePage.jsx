import Background from "../components/Background";
import Topbar from "../components/Topbar";
import WaveText from "../components/WaveText";

export default function HomePage() {
    return (
        <div className="relative min-h-screen">
            <Background />
            <Topbar />
            <div className="absolute inset-0 flex flex-col items-center justify-center -mt-16 pointer-events-none">
                <WaveText text={"PHYLO"} className="text-9xl font-black tracking-[0.3em]" time="3s" amplitude={30} />
                
                <p className="mt-10 text-xl text-gray-700">
                    Someone's writing place
                </p>
            </div>
        </div>
    );
}