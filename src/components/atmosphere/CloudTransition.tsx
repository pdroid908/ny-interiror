import "./CloudTransition.css";

type CloudTransitionProps = {
  nextTitle: string;
  tone?: "mist" | "warm" | "stone";
};

export default function CloudTransition({
  nextTitle,
  tone = "mist",
}: CloudTransitionProps) {
  return (
    <div
      className={`cloud-transition cloud-transition--${tone}`}
      data-reveal
      aria-label={`Bagian berikutnya: ${nextTitle}`}
    >
      <p className="cloud-transition__label">
        <span>RUANG BERIKUTNYA</span>
        <strong>{nextTitle}</strong>
      </p>
    </div>
  );
}
