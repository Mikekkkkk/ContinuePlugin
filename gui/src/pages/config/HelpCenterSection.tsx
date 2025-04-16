import {
  ArrowTopRightOnSquareIcon,
  DocumentArrowUpIcon,
  TableCellsIcon,
} from "@heroicons/react/24/outline";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { IdeMessengerContext } from "../../context/IdeMessenger";
import { t } from '../../i18n';
import { useAppDispatch } from "../../redux/hooks";
import { setOnboardingCard } from "../../redux/slices/uiSlice";
import { saveCurrentSession } from "../../redux/thunks/session";
import MoreHelpRow from "./MoreHelpRow";

export function HelpCenterSection() {
  const ideMessenger = useContext(IdeMessengerContext);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  return (
    <div className="py-5">
      <h3 className="mb-4 mt-0 text-xl">{t('config.helpCenter')}</h3>
      <div className="-mx-4 flex flex-col">
        <MoreHelpRow
          title={t('helpCenter.documentation', "文档")}
          description={t('helpCenter.documentationDesc', "了解如何配置和使用 Continue")}
          Icon={ArrowTopRightOnSquareIcon}
          onClick={() =>
            ideMessenger.post("openUrl", "https://docs.continue.dev/")
          }
        />

        <MoreHelpRow
          title={t('helpCenter.issues', "遇到问题？")}
          description={t('helpCenter.issuesDesc', "在 GitHub 上告诉我们，我们会尽力解决")}
          Icon={ArrowTopRightOnSquareIcon}
          onClick={() =>
            ideMessenger.post(
              "openUrl",
              "https://github.com/continuedev/continue/issues/new/choose",
            )
          }
        />

        <MoreHelpRow
          title={t('helpCenter.community', "加入社区！")}
          description={t('helpCenter.communityDesc', "加入我们的 Discord 以获取最新动态")}
          Icon={ArrowTopRightOnSquareIcon}
          onClick={() =>
            ideMessenger.post("openUrl", "https://discord.gg/vapESyrFmJ")
          }
        />

        <MoreHelpRow
          title={t('helpCenter.tokenUsage', "令牌用量")}
          description={t('helpCenter.tokenUsageDesc', "查看各模型的每日令牌使用情况")}
          Icon={TableCellsIcon}
          onClick={() => navigate("/stats")}
        />

        <MoreHelpRow
          title={t('helpCenter.quickstart', "快速入门")}
          description={t('helpCenter.quickstartDesc', "重新打开快速入门和教程文件")}
          Icon={DocumentArrowUpIcon}
          onClick={async () => {
            navigate("/");
            // Used to clear the chat panel before showing onboarding card
            await dispatch(
              saveCurrentSession({
                openNewSession: true,
                generateTitle: true,
              }),
            );
            dispatch(setOnboardingCard({ show: true, activeTab: "Best" }));
            ideMessenger.post("showTutorial", undefined);
          }}
        />
      </div>
    </div>
  );
}
