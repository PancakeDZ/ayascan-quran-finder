import { amiri } from "../fonts";

type Props = {
  onClick: () => void;
  listening?: boolean;
};

export default function BasmalaButton({
  onClick,
  listening = false,
}: Props) {
  return (
    <button
      onClick={onClick}
      className={`
        relative
        w-44
        h-44
        shrink-0
        rounded-full
        border-2
        border-amber-400
        bg-gradient-to-br
        from-emerald-900
        via-emerald-950
        to-slate-950
        flex
        items-center
        justify-center
        transition-all
        duration-300
        hover:border-amber-300
        hover:shadow-[0_0_40px_rgba(251,191,36,0.35)]
        shadow-[0_0_35px_rgba(16,185,129,0.5)]
        ${listening ? "animate-pulse" : ""}
      `}
    >
      <span
        lang="ar"
        dir="rtl"
        className={`${amiri.className} flex flex-col items-center px-3 text-[1.75rem] leading-[1.55] text-amber-300 sm:text-[2rem]`}
      >
        <span>بِسْمِ اللهِ</span>
        <span>الرَّحْمَٰنِ</span>
        <span>الرَّحِيمِ</span>
      </span>
    </button>
  );
}