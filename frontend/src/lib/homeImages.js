// Site cover photos that the admin can replace (Admin → Portadas).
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
  // Conócenos → "¡Somos Infinitur!" collage: [0] tall left photo, [1] top right, [2] bottom right
  conocenos: [
    `${ASSETS}/oh5y7bg7_Conocenos_1.jpg`,
    `${ASSETS}/drny2p54_Conocenos_2.jpg`,
    `${ASSETS}/rbp3latd_Conocenos_3.jpg`,
  ],
  // Conócenos → founder photo (Sir Marinerus)
  fundador: [
    "https://customer-assets.emergentagent.com/job_grupos-expedicion/artifacts/4rw8xqhn_Infinitur%20Im%C3%A1genes_Con%C3%B3cenos_1.jpg",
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
