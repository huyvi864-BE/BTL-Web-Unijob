// Lucian UX/UI Prompt #415 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#415
import { useRef, useState } from "react";
import { Link } from "react-router";
import { ChevronRight, House, MoreHorizontal } from "lucide-react";
import { breadcrumb as breadcrumbClasses } from "./layout.styles.js";

export default function Breadcrumb({ items }) {
  const [expanded, setExpanded] = useState(false);
  const firstHidden = useRef(null);
  const collapsible = items.length > 3;
  return (
    <nav className={breadcrumbClasses.breadcrumb} aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => {
          const current = index === items.length - 1;
          const collapsed =
            collapsible && !expanded && index > 0 && index < items.length - 1;
          return (
            <li
              key={item.to || item.label}
              className={breadcrumbClasses.stepGroup}
            >
              {index === 1 && collapsible && (
                <span
                  className={[
                    breadcrumbClasses.step,
                    expanded ? breadcrumbClasses.folded : "",
                  ].join(" ")}
                  inert={expanded}
                >
                  <span>
                    <ChevronRight
                      className={breadcrumbClasses.separator}
                      size={13}
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      className={breadcrumbClasses.more}
                      aria-label="Hiện các cấp điều hướng"
                      aria-expanded={expanded}
                      onClick={() => {
                        setExpanded(true);
                        requestAnimationFrame(() =>
                          firstHidden.current?.focus({ preventScroll: true }),
                        );
                      }}
                    >
                      <MoreHorizontal size={16} aria-hidden="true" />
                    </button>
                  </span>
                </span>
              )}
              <span
                className={[
                  breadcrumbClasses.step,
                  collapsed ? breadcrumbClasses.folded : "",
                ].join(" ")}
                inert={collapsed}
              >
                <span>
                  <span className={breadcrumbClasses.inner}>
                    {index > 0 && (
                      <ChevronRight
                        className={breadcrumbClasses.separator}
                        size={13}
                        aria-hidden="true"
                      />
                    )}
                    {current ? (
                      <span
                        className={breadcrumbClasses.current}
                        aria-current="page"
                      >
                        {item.label}
                      </span>
                    ) : (
                      <Link
                        ref={index === 1 ? firstHidden : undefined}
                        to={item.to}
                        className={breadcrumbClasses.link}
                        aria-label={index === 0 ? item.label : undefined}
                      >
                        {index === 0 && (
                          <House
                            size={16}
                            strokeWidth={1.65}
                            aria-hidden="true"
                          />
                        )}
                        <span>{item.label}</span>
                      </Link>
                    )}
                  </span>
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
