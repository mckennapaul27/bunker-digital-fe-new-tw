const barStyle = {
  background: "currentcolor",
  height: "2px",
  left: "12px",
  position: "absolute" as const,
  width: "24px",
};

export default function HamburgerIcon() {
  return (
    <span aria-hidden="true" className="relative block size-12">
      <span style={{ ...barStyle, top: "16px" }} />
      <span style={{ ...barStyle, top: "23px" }} />
      <span style={{ ...barStyle, top: "30px" }} />
    </span>
  );
}
