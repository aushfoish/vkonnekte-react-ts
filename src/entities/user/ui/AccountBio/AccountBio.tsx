import {
  useSelectBio,
  useSelectFirstname,
  useSelectLastname,
} from "../../model/useProfileData";
import styles from "./AccountBio.module.scss";

interface Props {
  actionSlot?: React.ReactNode
}

export const AccountBio = (props: Props) => {

  const {
    actionSlot
  } = props

  const firstname = useSelectFirstname();
  const lastname = useSelectLastname();
  const bioSelector = useSelectBio();

  const fname = firstname || "";
  const lname = lastname || "";
  const combinedName = `${fname} ${lname}`.trim();

  const fullname = combinedName;
  const bio = bioSelector || "статус не указан";

  if (fullname || bio)
    return (
      <div className={styles.profileNameContainer}>
        <div className={styles.userName}>
          <h2 className={styles.accountName}>{fullname}</h2>
          <p className={styles.bio}>{bio}</p>
        </div>
        {actionSlot}
      </div>
    );
};
