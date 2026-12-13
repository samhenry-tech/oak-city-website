function columns(children: React.ReactNode) {
  const nodes = Array.isArray(children) ? children : [children];
  return nodes.filter(
    (node) =>
      node != null &&
      node !== false &&
      node !== true &&
      (typeof node !== "string" || node.trim() !== ""),
  );
}

export const LeftRightSplit = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const [left, right] = columns(children);

  return (
    <div className={`grid grid-cols-1 gap-4 md:grid-cols-2 ${className}`.trim()}>
      <div className="min-w-0">{left}</div>
      <div className="min-w-0">{right}</div>
    </div>
  );
};

export const RightLeftSplit = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const [left, right] = columns(children);

  return (
    <div className={`grid grid-cols-1 gap-4 md:grid-cols-2 ${className}`.trim()}>
      <div className="order-1 min-w-0 md:order-2">{right}</div>
      <div className="order-2 min-w-0 md:order-1">{left}</div>
    </div>
  );
};

export const SplitContent = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`${className} flex h-full flex-col justify-center px-5 py-5 md:px-10 md:py-14`}>
    <div className="max-w-xl">{children}</div>
  </div>
);
