import { useContext } from "react";
import { ButtonSubtext } from ".";
import { IdeMessengerContext } from "../context/IdeMessenger";
import { t } from "../i18n"; // 导入国际化函数

function AddModelButtonSubtext() {
  const ideMessenger = useContext(IdeMessengerContext);

  return (
    <ButtonSubtext>
      {t('models.willUpdateYour')}{" "}
      <span
        className="cursor-pointer underline"
        onClick={() =>
          ideMessenger.post("config/openProfile", {
            profileId: undefined,
          })
        }
      >
        {t('models.configFile')}
      </span>
    </ButtonSubtext>
  );
}

export default AddModelButtonSubtext;
