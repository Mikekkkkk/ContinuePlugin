import { IndexingProgressUpdate } from "core";
import { AnimatedEllipsis } from "../../../components";
import { t } from "../../../i18n"; // 导入国际化函数

export interface IndexingProgressTitleTextProps {
  update: IndexingProgressUpdate;
}

const STATUS_TO_TEXT: Record<IndexingProgressUpdate["status"], string> = {
  done: t('indexingProgressTitle.complete', "Indexing complete"),
  loading: t('indexingProgressTitle.initializing', "Initializing"),
  indexing: t('indexingProgressTitle.inProgress', "Indexing in-progress"),
  paused: t('indexingProgressTitle.paused', "Indexing paused"),
  failed: t('indexingProgressTitle.failed', "Indexing failed"),
  disabled: t('indexingProgressTitle.disabled', "Indexing disabled"),
  cancelled: t('indexingProgressTitle.cancelled', "Indexing cancelled"),
};

function IndexingProgressTitleText({ update }: IndexingProgressTitleTextProps) {
  const showEllipsis = update.status === "loading";

  return (
    <span>
      {STATUS_TO_TEXT[update.status]}
      {showEllipsis && <AnimatedEllipsis />}
    </span>
  );
}

export default IndexingProgressTitleText;
