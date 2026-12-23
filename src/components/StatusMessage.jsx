export function LoadingMessage({ children }) {
  return <p className="status-message">{children}</p>;
}

export function ErrorMessage({ children, as: Element = "p", ...props }) {
  if (!children) return null;

  return (
    <Element className="error-message" {...props}>
      {children}
    </Element>
  );
}
