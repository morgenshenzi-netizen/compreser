// Animated sky: the photo drifts slowly and soft cloud puffs float across it.
export default function Sky() {
  return (
    <div className="sky-bg" aria-hidden="true">
      <div className="sky-img" />
      <div className="puff p1" />
      <div className="puff p2" />
      <div className="puff p3" />
      <div className="puff p4" />
      <div className="puff p5" />
      <div className="sky-shade" />
    </div>
  );
}
