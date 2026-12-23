import { classNames } from "@/utils/strings";
import Image from "next/image";

export type SocialLinkProps = {
  image?: string;
  title: string;
  subtitle?: string;
  url: string;
  printOnClick?: boolean;
  hiddenForPrint?: boolean;
  printOnly?: boolean;
};

export const SocialLink = ({
  image,
  title,
  url,
  subtitle,
  printOnClick,
  hiddenForPrint,
  printOnly,
}: SocialLinkProps) => {
  const content = (
    <div className="flex gap-4 items-center mb-4 lg:hover:translate-x-2 transition-all">
      {image ? (
        <Image
          src={image}
          alt={title}
          height={256}
          width={256}
          className="rounded-md shadow-md w-10 print:w-8"
        />
      ) : (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
          className="rounded-md shadow-md w-10 print:w-8 shrink-0 p-1.5 text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 print:bg-transparent print:shadow-none print:p-0"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3c2.5 2.5 4 5.7 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.7-4-9s1.5-6.5 4-9Z" />
        </svg>
      )}
      <div className="flex flex-col gap-1 text-slate-700 dark:text-slate-200">
        <span className="tracking-wider">{title}</span>
        <span className="text-xs tracking-wider hidden sm:block">
          {subtitle || url}
        </span>
      </div>
    </div>
  );
  const visibilityClass = printOnly
    ? "hidden print:block"
    : hiddenForPrint
      ? "print:hidden"
      : "";

  if (printOnClick) {
    return (
      <button
        type="button"
        onClick={() => window.print()}
        className={classNames(
          "social-link block w-1/2 lg:w-full text-left cursor-pointer",
          visibilityClass
        )}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={classNames(
        "social-link block w-1/2 lg:w-full",
        visibilityClass
      )}
    >
      {content}
    </a>
  );
};