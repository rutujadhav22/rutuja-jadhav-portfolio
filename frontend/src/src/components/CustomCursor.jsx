export default function CustomCursor({ x, y, visible }) {
  return (
    <>
      <div
        className="cursor-dot"
        style={{
          left: x,
          top: y,
          opacity: visible ? 1 : 0
        }}
      />
      <div
        className="cursor-ring"
        style={{
          left: x,
          top: y,
          opacity: visible ? 1 : 0
        }}
      />
    </>
  );
}
