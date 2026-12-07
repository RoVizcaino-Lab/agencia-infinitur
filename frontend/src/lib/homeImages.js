// Home page photos that the admin can replace (Admin → Inicio).
// The backend stores one URL per slot; "" means "use the original photo below".
const ASSETS = "https://customer-assets-gfyr7b9c.emergentagent.net/job_grupos-expedicion/artifacts";

export const HOME_IMAGE_DEFAULTS = {
  hero: [
    `${ASSETS}/hvqau9qy_Hero%20Img_1.jpg`,
    `${ASSETS}/3cltp27h_Hero%20Img_2.jpg`,
    `${ASSETS}/wpl21vgg_Hero%20Img_3.jpg`,
  ],
  como_viajamos: [
    `${ASSETS}/do654mne_Como%20Viajamos_1b.jpg`,
    `${ASSETS}/1m3n7mdm_Como%20Viajamos_2.jpg`,
    `${ASSETS}/dmsqkuk5_Como%20Viajamos_3.jpg`,
    `${ASSETS}/4jmekd58_Como%20Viajamos_4.jpg`,
  ],
};

// Merge the stored slots (may be missing or contain "") over the defaults.
export function withDefaults(stored) {
  const out = {};
  for (const [section, defaults] of Object.entries(HOME_IMAGE_DEFAULTS)) {
    out[section] = defaults.map((d, i) => stored?.[section]?.[i] || d);
  }
  return out;
}
