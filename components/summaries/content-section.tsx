import { cn } from "@/lib/utils";
import { parseEmojiPoint, parsePoint } from "@/utils/summary-helpers";



const EmojiPoint = ({ point }: { point: string }) => {
  const parsed = parseEmojiPoint(point);

  if (!parsed) return null;

  const { emoji, text } = parsed;

  return (
    <div
      className={cn(
        "group relative",
        "bg-linear-to-br from-gray-200/[0.08] to-gray-400/[0.03]",
        "p-4 rounded-2xl border border-gray-500/10",
        "hover:shadow-lg transition-all",
      )}
    >
      <div
        className={cn(
          "absolute inset-0",
          "bg-linear-to-r from-gray-500/10 to-transparent",
          "opacity-0 group-hover:opacity-100",
          "transition-opacity rounded-2xl",
        )}
      />

      <div className="relative flex items-start gap-3">
        <span className="text-lg lg:text-xl shrink-0 pt-1">{emoji}</span>

        <p className="text-lg lg:text-xl text-muted-foreground/90 leading-relaxed">
          {text}
        </p>
      </div>
    </div>
  );
};

const RegularPoint = ({ point }: { point: string }) => {
  return (
    <div
      className={cn(
        "group relative",
        "bg-linear-to-br from-gray-200/[0.08] to-gray-400/[0.03]",
        "p-4 rounded-2xl border border-gray-500/10",
        "hover:shadow-lg transition-all",
      )}
    >
      <div
        className={cn(
          "absolute inset-0",
          "bg-linear-to-r from-gray-500/10 to-transparent",
          "opacity-0 group-hover:opacity-100",
          "transition-opacity rounded-2xl",
        )}
      />

      <p className="relative text-lg lg:text-xl text-muted-foreground/90 leading-relaxed text-left">
        {point}
      </p>
    </div>
  );
};

export default function ContentSection({
  title,
  points,
}: {
  title: string;
  points: string[];
}) {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold mb-6">{title}</h2>

      {points.map((point, index) => {
        const { isMainPoint, hasEmoji, isEmpty } = parsePoint(point);

        if (isEmpty) return null;

        if (hasEmoji || isMainPoint) {
          return <EmojiPoint key={`point-${index}`} point={point} />;
        }

        return <RegularPoint key={`point-${index}`} point={point} />;
      })}
    </div>
  );
}
