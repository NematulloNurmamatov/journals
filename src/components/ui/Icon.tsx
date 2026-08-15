import { cn } from "@/utils";

import addedIcon from "@/assets/image/icon/addedIcon.svg";
import arrowRightUpLine from "@/assets/image/icon/arrow-right-up-line.svg";
import avatar from "@/assets/image/icon/avatar.svg";
import bookReadFill from "@/assets/image/icon/book-read-fill.svg";
import calendar from "@/assets/image/icon/calendar.svg";
import download2Line from "@/assets/image/icon/download-2-line.svg";
import earthLine from "@/assets/image/icon/earth-line.svg";
import eye from "@/assets/image/icon/eye.svg";
import facebookCircleFill from "@/assets/image/icon/facebook-circle-fill.svg";
import fileTextLine from "@/assets/image/icon/file-text-line.svg";
import iconInfo from "@/assets/image/icon/IconInfo.svg";
import instagramFill from "@/assets/image/icon/instagram-fill.svg";
import lock from "@/assets/image/icon/lock.svg";
import mailFill from "@/assets/image/icon/mail-fill.svg";
import pdf from "@/assets/image/icon/pdf.svg";
import pdfIcon from "@/assets/image/icon/pdfIcon.svg";
import phoneFill from "@/assets/image/icon/phone-fill.svg";
import searchNormal from "@/assets/image/icon/search-normal.svg";
import starFill from "@/assets/image/icon/star-fill.svg";
import teamFill from "@/assets/image/icon/team-fill.svg";
import telegram2Fill from "@/assets/image/icon/telegram-2-fill.svg";
import trueIcon from "@/assets/image/icon/true.svg";
import unlock from "@/assets/image/icon/unlock.svg";
import wordFile from "@/assets/image/icon/wordFile.svg";
import youtubeFill from "@/assets/image/icon/youtube-fill.svg";

/**
 * Every project icon, in one place. Import the file here once and call it by name
 * everywhere else — `<Icon name="calendar" />` — instead of importing the SVG in each
 * component.
 */
const ICONS = {
  added: addedIcon,
  "arrow-right-up": arrowRightUpLine,
  avatar,
  "book-read": bookReadFill,
  calendar,
  download: download2Line,
  earth: earthLine,
  eye,
  facebook: facebookCircleFill,
  "file-text": fileTextLine,
  info: iconInfo,
  instagram: instagramFill,
  lock,
  mail: mailFill,
  pdf,
  "pdf-file": pdfIcon,
  phone: phoneFill,
  search: searchNormal,
  star: starFill,
  team: teamFill,
  telegram: telegram2Fill,
  true: trueIcon,
  unlock,
  "word-file": wordFile,
  youtube: youtubeFill,
} as const;

export type IconName = keyof typeof ICONS;

export interface IconProps {
  name: IconName;
  /** Box size in pixels; the icon scales to fit. */
  size?: number;
  /** Colour comes from `currentColor`, so `text-*` classes work: `<Icon name="lock" className="text-pro-action" />`. */
  className?: string;
  /** Set for icons that carry meaning on their own; decorative icons stay hidden from screen readers. */
  label?: string;
  /** Override the default `currentColor` with a specific colour. */
  color?: string;
}

/**
 * A project SVG, painted in the current text colour.
 *
 * The file is used as a CSS mask rather than an `<img>`, which is what makes the colour
 * settable — an `<img>` renders the SVG's own `fill` and no CSS can reach inside it. The
 * trade-off is that a multi-colour icon collapses to a single colour, so these are all
 * single-colour glyphs; anything that must keep its own palette (a logo, a flag) belongs in
 * `next/image`, not here.
 */
export function Icon({ name, size = 24, className, label }: IconProps) {
  const maskUrl = `url(${ICONS[name].src})`;

  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{
        width: size,
        height: size,
        maskImage: maskUrl,
        WebkitMaskImage: maskUrl,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
      className={cn("inline-block shrink-0 bg-current", className)}
    />
  );
}
