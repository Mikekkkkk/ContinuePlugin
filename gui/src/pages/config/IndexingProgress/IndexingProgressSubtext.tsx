import { IndexingProgressUpdate } from "core";
import { t } from "../../../i18n"; // 导入国际化函数

export interface IndexingProgressSubtextProps {
  update: IndexingProgressUpdate;
  onClick: () => void;
}

const STATUS_TO_SUBTITLE_TEXT: Record<
  IndexingProgressUpdate["status"],
  string | undefined
> = {
  done: t('indexingProgressSubtext.clickToReindex', "Click to re-index"),
  loading: "",
  indexing: t('indexingProgressSubtext.clickToPause', "Click to pause"),
  paused: t('indexingProgressSubtext.clickToResume', "Click to resume"),
  failed: t('indexingProgressSubtext.clickToRetry', "Click to retry"),
  disabled: t('indexingProgressSubtext.clickToOpenConfig', "Click to open assistant configuration"),
  cancelled: t('indexingProgressSubtext.clickToRestart', "Click to restart"),
};

function IndexingProgressSubtext({
  update,
  onClick,
}: IndexingProgressSubtextProps) {
  const showIndexingDesc = update.status === "indexing";

  return (
    <div className="flex justify-between">
      <span
        className={`text-lightgray inline-block cursor-pointer text-xs underline`}
        onClick={onClick}
      >
        {STATUS_TO_SUBTITLE_TEXT[update.status]}
      </span>

      <div className={`${showIndexingDesc ? "w-2/3" : "flex-1"}`}>
        {showIndexingDesc && (
          <span className="text-lightgray block truncate text-right text-xs">
            {update.desc}
          </span>
        )}
      </div>
    </div>
  );
}

export default IndexingProgressSubtext;
