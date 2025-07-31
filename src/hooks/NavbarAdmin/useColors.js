import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateAccount } from "../../actions/user";

export default function useColors() {
  //
  const { user } = useSelector((state) => state.user);

  const [presetColors, setPresetColors] = useState(
    user?.themeSettings?.presetColors || []
  );
  const dispatch = useDispatch();

  /**
   * Add a new color, keeping max 21 colors
   */
  function addPresetColor(newColor) {
    setPresetColors((prevColors) => {
      if (prevColors.length >= 21) {
        // Add new color at the start, remove last
        return [newColor, ...prevColors.slice(0, 20)];
      }
      return [newColor, ...prevColors];
    });
  }

  useEffect(() => {
    
    syncPresetColorsInDb();
  }, [presetColors]);



  /**
   * This function syncs the selected colors in DB
   */
  async function syncPresetColorsInDb() {
    // Logic to sync selected colors with the database
    console.log("Syncing selected colors:");

    await dispatch(
      updateAccount({
        data: {
          themeSettings: {
            ...user?.themeSettings,
            presetColors: presetColors,
          },
        },
      })
    );
    console.log("Colors synced successfully");
  }

  return {
    presetColors,
    setPresetColors,
    addPresetColor, // export new function
  };
}
