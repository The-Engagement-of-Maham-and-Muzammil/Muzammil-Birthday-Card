
export default function PageBackground({
  image,
  children,
  className = ""
}) {
  return (
    <section
      className={`page-background ${className}`}
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(0, 0, 0, 0.68),
            rgba(0, 0, 0, 0.78)
          ),
          url("${image}")
        `
      }}
    >
      {children}
    </section>
  );
}
