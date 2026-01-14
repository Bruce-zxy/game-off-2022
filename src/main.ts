import RAPIER from "@dimforge/rapier2d-compat";
import { loadingScreen } from "./controller/loading";
import { mainMenu } from "./controller/main-menu";
import { setMenuResources } from "./controller/menu";

const version = localStorage.getItem("version");
if (version === null) {
  localStorage.clear();
  localStorage.setItem("version", "1");
  location.reload();
}

async function main() {
  try {
    await RAPIER.init();
  } catch (err) {
    console.log("Rapier failed to load.", err);
  }
  let resources: any;
  try {
    resources = await loadingScreen();
  } catch (err) {
    console.log("Rapier failed to load.", err);
  }
  setMenuResources(resources);
  try {
    while (true) {
      await mainMenu(resources);
    }
  } catch (error) {
    console.log(error);
  }
}

main();

export {};
