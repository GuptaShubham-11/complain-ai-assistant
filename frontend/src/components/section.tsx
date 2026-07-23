type PropsSection = {
  title: string;
  children: React.ReactNode;
};

export const Section = ({ title, children }: PropsSection) => {
  return (
    <section className="mb-8">
      <h3 className="mb-5 text-sm font-semibold uppercase tracking-wide text-gray-500">
        {title}
      </h3>

      {children}
    </section>
  );
};