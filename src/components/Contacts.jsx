import { site } from "../content/site.js";
import { useLang } from "../hooks/useLang.jsx";

const ICONS = {
  whatsapp:
    "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.5-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.6-.7c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.3.3-.9 1-.9 2.2 0 1.3.9 2.5 1 2.7.1.2 1.7 2.7 4.2 3.7 2 .8 2.4.7 2.9.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3Z",
  email: "M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5v-11Zm2.2-.5 6.8 5.2L18.8 6H5.2Z",
  linkedin:
    "M4.5 3A1.5 1.5 0 1 0 4.5 6 1.5 1.5 0 0 0 4.5 3ZM3.2 8h2.6v12.8H3.2V8Zm5 0h2.5v1.8c.5-1 1.7-2 3.5-2 2.6 0 4.1 1.6 4.1 4.7v8.3h-2.6v-7.6c0-1.9-.7-2.8-2.1-2.8-1.5 0-2.3 1-2.3 2.8v7.6H8.2V8Z",
};

// أيقونات التواصل بس: واتساب، جيميل، لينكد إن.
export default function Contacts({ className = "" }) {
  const { isAr } = useLang();
  const links = [
    { key: "whatsapp", href: site.whatsapp, label: isAr ? "واتساب" : "WhatsApp", out: true },
    { key: "email", href: `mailto:${site.email}`, label: isAr ? "جيميل" : "Gmail" },
    { key: "linkedin", href: site.linkedin, label: "LinkedIn", out: true },
  ];
  return (
    <ul className={`contacts ${className}`.trim()}>
      {links.map((link) => (
        <li key={link.key}>
          <a
            href={link.href}
            target={link.out ? "_blank" : undefined}
            rel="noreferrer"
            aria-label={link.label}
            title={link.label}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d={ICONS[link.key]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
