import { useId, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  AccountBio,
  AccountPersonal,
  AccountPersonalHidden,
} from "@/entities/user";
import { AccountWall } from "@/widgets/account-wall";
import { AccountPersonalSpoilerButton } from "@/shared/ui/AccountSpoilerBtn";
import styles from "./UserInfo.module.scss";
import {
  PersonalInfoCheck,
  ContactsInfoCheck,
} from "@/entities/user/model/useProfileData";
import { useParams } from "react-router-dom";
import { EditProfile } from "@/features/follow-to-user";

export const UserInfo = () => {
  const personalInfo = PersonalInfoCheck();
  const contactsInfo = ContactsInfoCheck();
  const isHiddenInfoExists = personalInfo || contactsInfo;
  const [isOpen, setIsOpen] = useState(false);
  const infoID = useId();
  const { userId } = useParams();

  return (
    <div className={styles.userInfo}>
      <AccountBio actionSlot={<EditProfile />}/>

      <AccountPersonal />

      {isHiddenInfoExists && (
        <AccountPersonalSpoilerButton
          isOpen={isOpen}
          children={
            isOpen
              ? "Скрыть подробную информацию"
              : "Показать подробную информацию"
          }
          onClick={() => {
            if (!isOpen) {
              setIsOpen(true);
            } else if (isOpen) {
              setIsOpen(false);
            }
          }}
          ariaControls={infoID}
        />
      )}

      <AnimatePresence>
        {isOpen === true && <AccountPersonalHidden id={infoID} />}
      </AnimatePresence>


      {userId && <AccountWall wallId={userId} />}
    </div>
  );
};
