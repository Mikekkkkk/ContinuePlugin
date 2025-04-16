import {
  ArrowTopRightOnSquareIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import { useContext } from "react";
import { GhostButton } from "../../..";
import { useAuth } from "../../../../context/Auth";
import { IdeMessengerContext } from "../../../../context/IdeMessenger";
import { t } from "../../../../i18n"; // 导入国际化函数
import { useAppDispatch } from "../../../../redux/hooks";
import {
  setDialogMessage,
  setShowDialog,
} from "../../../../redux/slices/uiSlice";
import { fontSize } from "../../../../util";
import AddDocsDialog from "../../../dialogs/AddDocsDialog";

export function ExploreBlocksButton(props: { blockType: string }) {
  const { selectedProfile } = useAuth();
  const ideMessenger = useContext(IdeMessengerContext);
  const dispatch = useAppDispatch();

  const isLocal = selectedProfile?.profileType === "local";

  const Icon = isLocal ? PlusIcon : ArrowTopRightOnSquareIcon;
  // 使用国际化函数获取按钮文本
  const text = isLocal 
    ? t(`${props.blockType}.add`) 
    : t(`${props.blockType}.explore`);

  const handleClick = () => {
    if (isLocal) {
      switch (props.blockType) {
        case "docs":
          dispatch(setShowDialog(true));
          dispatch(setDialogMessage(<AddDocsDialog />));
          break;
        default:
          ideMessenger.request("config/openProfile", {
            profileId: selectedProfile.id,
          });
      }
    } else {
      ideMessenger.request("controlPlane/openUrl", {
        path: `new?type=block&blockType=${props.blockType}`,
        orgSlug: undefined,
      });
    }
  };

  return (
    <GhostButton
      className="w-full cursor-pointer rounded px-2 text-center text-gray-400 hover:text-gray-300"
      style={{
        fontSize: fontSize(-3),
      }}
      onClick={(e) => {
        e.preventDefault();
        handleClick();
      }}
    >
      <div className="flex items-center justify-center gap-1">
        <Icon className="h-3 w-3" /> {text}
      </div>
    </GhostButton>
  );
}
