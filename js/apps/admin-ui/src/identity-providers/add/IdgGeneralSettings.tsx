import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

import { TextControl } from "@keycloak/keycloak-ui-shared";
import { DefaultSwitchControl } from "../../components/SwitchControl";
import { DisplayOrder } from "../component/DisplayOrder";
import { RedirectUrl } from "../component/RedirectUrl";
import { TextField } from "../component/TextField";
import type { IdentityProviderParams } from "../routes/IdentityProvider";

export const IdgGeneralSettings = ({ id }: { id: string }) => {
  const { t } = useTranslation();
  const { tab } = useParams<IdentityProviderParams>();

  return (
    <>
      <RedirectUrl id={id} />

      <TextControl
        name="alias"
        label={t("alias")}
        labelIcon={t("aliasHelp")}
        rules={{
          required: t("required"),
        }}
        readOnly={tab === "settings"}
      />

      <TextField field="displayName" label="displayName" />
      <DisplayOrder />
      <TextControl
        name="config.allowedCertificateProfiles"
        labelIcon={t("possibleCertificateProfilesHelp")}
        label={t("allowedCertificateProfiles")}
      />
      <TextControl
        name="config.meteringEventType"
        label={t("meteringEventType")}
        labelIcon={t("meteringEventTypeHelp")}
      />
      <DefaultSwitchControl
        name="config.sendToMetering"
        label={t("sendToMetering")}
        labelIcon={t("sendToMeteringHelp")}
        stringify
      />
    </>
  );
};
