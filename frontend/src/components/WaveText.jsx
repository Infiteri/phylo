export default function WaveText({ text, time = "1.2s", delay = 0.08, amplitude = 8, className = "" }) {
    return (
        <span>
            {text.split("").map((char, i) => (
                <span
                    className={className}
                    key={i}
                    style={{
                        display: "inline-block",
                        animation: `wave ${time} cubic-bezier(0.45, 0, 0.55, 1) infinite`,
                        animationDelay: `-${i * delay}s`,
                        "--wave-top": `-${amplitude}px`,
                        "--wave-bottom": `${amplitude}px`,
                    }}
                >
                    {char === " " ? "\u00A0" : char}
                </span>
            ))}
        </span>
    );
}