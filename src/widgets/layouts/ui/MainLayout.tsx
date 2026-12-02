import { AudioMainpageVidget } from "@/widgets/mp3-player-widget/ui/AudioMainpageVidget";
import { AppAside } from "@/widgets/app-aside";
import { AppHeader } from "@/widgets/app-header";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import styles from "./MainLayout.module.scss";
import { useLogout } from "@/entities/user/model/useLogout";

export const MainLayout = () => {
  const [vidgetOpened, setVidgetOpened] = useState(false);
  const logout = useLogout();

  return (
    <>
      <AppHeader
        onToggleMp3={() => {
          if (vidgetOpened === false) {
            setVidgetOpened(true);
          } else {
            setVidgetOpened(false);
          }
        }}
        onUnauthorize={logout}
      />

      {vidgetOpened === true && <AudioMainpageVidget />}

      <div className={styles.mainSection}>
        <AppAside />
        <main className={styles.appWorkSpace}>
          <Outlet />
        </main>
      </div>
    </>
  );
};
