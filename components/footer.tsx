
const Footer = () => {
  const links = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Invest", href: "/invest" },
        { label: "Terms of Use", href: "/terms-of-use" },

  ];

  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="relative mx-auto flex max-w-screen-xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row">

        <p className="text-center text-xs font-semibold text-gray-600 sm:absolute sm:left-1/2 sm:-translate-x-1/2">
          &copy; {new Date().getFullYear()} Eifer Store. All rights reserved.
        </p>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center sm:ml-auto"
        >
          {links.map(({ label, href }, index) => (
            <div key={href} className="flex items-center">
              {index > 0 && (
                <span className="h-4 w-px bg-gray-300" />
              )}

              <a
                href={href}
                className="px-3 text-xs font-medium text-gray-500 transition-colors hover:text-black hover:underline"
              >
                {label}
              </a>
            </div>
          ))}
        </nav>

      </div>
    </footer>
  );
};

export default Footer;
