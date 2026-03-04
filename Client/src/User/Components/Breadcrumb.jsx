import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const slugify = (text) =>
  text.toLowerCase().replace(/\s+/g, "-");

const Breadcrumb = ({
  pageLabel,
  categoryLabel,
  productLabel,
}) => {
  const location = useLocation();

  if (location.pathname === "/") return null;

  return (
    <nav className="text-sm text-gray-600 mb-4">
      <ul className="flex items-center gap-1 flex-wrap">

        {/* HOME */}
        <li>
          <Link to="/" className="font-medium hover:text-black">
            Home
          </Link>
        </li>

        {/* STATIC PAGE (ABOUT / CONTACT) */}
        {pageLabel && (
          <>
            <ChevronRight size={14} />
            <li className="font-semibold text-black">
              {pageLabel}
            </li>
          </>
        )}

        {/* CATEGORY */}
        {!pageLabel && categoryLabel && (
          <>
            <ChevronRight size={14} />
            <li>
              <Link
                to={`/category/${slugify(categoryLabel)}`}
                className="font-medium hover:text-black"
              >
                {categoryLabel}
              </Link>
            </li>
          </>
        )}

        {/* PRODUCT */}
        {!pageLabel && productLabel && (
          <>
            <ChevronRight size={14} />
            <li className="font-semibold text-black">
              {productLabel}
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Breadcrumb;
