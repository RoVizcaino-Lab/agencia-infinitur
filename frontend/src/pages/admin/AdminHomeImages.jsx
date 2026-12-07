import { useEffect, useRef, useState } from "react";
import api, { formatApiError, resolveImage } from "@/lib/api";
import { HOME_IMAGE_DEFAULTS } from "@/lib/homeImages";
import { toast } from "sonner";
import { Upload, Loader2, RotateCcw } from "lucide-react";

const SECTIONS = [
  {
    key: "hero",
    title: "Inicio · Portada (Hero)",
    help: "Las 3 fotos verticales junto a “¡El viaje de los viajes!”. Usa fotos verticales (aprox. 11:16).",
    aspect: "aspect-[11/16]",
    grid: "grid-cols-2 sm:grid-cols-3",
  },
  {
    key: "como_viajamos",
    title: "Inicio · Cómo viajamos",
    help: "Las 4 fotos de la franja “No vendemos paquetes. Compartimos caminos.”. Se recortan en vertical.",
    aspect: "aspect-[3/4]",
    grid: "grid-cols-2 sm:grid-cols-4",
  },
  {
    key: "conocenos",
    title: "Conócenos · ¡Somos Infinitur!",
    help: "Las 3 fotos junto a “Un colectivo de viajeros de verdad”. La foto 1 es la alta de la izquierda; la 2 y la 3 van una sobre otra a la derecha.",
    aspect: "aspect-[4/5]",
    grid: "grid-cols-2 sm:grid-cols-3",
  },
  {
    key: "fundador",
    title: "Conócenos · Foto del fundador",
    help: "La foto de Sir Marinerus en “Nuestra filosofía y quién te guía”. Vertical (4:5); la parte de abajo queda tapada por su nombre.",
    aspect: "aspect-[4/5]",
    grid: "grid-cols-2 sm:grid-cols-3",
  },
];

export default function AdminHomeImages() {
  const [stored, setStored] = useState(null);

  useEffect(() => {
    api.get("/site/home-images")
      .then((r) => setStored(r.data))
      .catch((e) => toast.error(formatApiError(e.response?.data?.detail)));
  }, []);

  return (
    <div data-testid="admin-home-images">
      <h2 className="font-heading text-3xl text-ink mb-2">Fotos de Portada del Sitio</h2>
      <p className="text-ink/60 mb-8 text-sm max-w-2xl">
        Al subir una foto, <strong>reemplaza de inmediato</strong> a la que se ve en el sitio. Formatos: JPG, PNG o WEBP, máx. 8 MB.
      </p>
      {!stored ? (
        <p className="text-ink/50 py-10 text-center">Cargando…</p>
      ) : (
        SECTIONS.map((s) => (
          <section key={s.key} className="bg-white border border-[#E5E0D8] rounded-2xl p-5 mb-8">
            <h3 className="font-heading text-xl text-ink">{s.title}</h3>
            <p className="text-ink/60 text-sm mb-5">{s.help}</p>
            <div className={`grid ${s.grid} gap-4`}>
              {HOME_IMAGE_DEFAULTS[s.key].map((def, i) => (
                <Slot
                  key={i}
                  section={s.key}
                  index={i}
                  aspect={s.aspect}
                  custom={stored[s.key][i]}
                  fallback={def}
                  onSaved={setStored}
                />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}

function Slot({ section, index, aspect, custom, fallback, onSaved }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const testId = `home-img-${section}-${index}`;

  const save = async (url) => {
    const { data } = await api.put(`/admin/site/home-images/${section}/${index}`, { url });
    onSaved(data);
  };

  const upload = async (file) => {
    if (!file) return;
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const { data } = await api.post("/admin/upload", fd, { headers: { "Content-Type": "multipart/form-data" } });
      await save(data.url);
      toast.success("Foto reemplazada");
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    } finally {
      setBusy(false);
      if (ref.current) ref.current.value = "";
    }
  };

  const restore = async () => {
    if (!window.confirm("¿Volver a la foto original de este espacio?")) return;
    setBusy(true);
    try {
      await save("");
      toast.success("Foto original restaurada");
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-testid={testId}>
      <div className={`relative ${aspect} rounded-xl overflow-hidden border border-[#E5E0D8] bg-bone`}>
        <img src={resolveImage(custom || fallback)} alt="" className="w-full h-full object-cover" />
        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/90 text-[11px] font-semibold text-ink">
          Foto {index + 1}{custom ? "" : " · original"}
        </span>
        {busy && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <Loader2 className="animate-spin text-orange-600" />
          </div>
        )}
      </div>
      <input
        ref={ref}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => upload(e.target.files?.[0])}
        data-testid={`${testId}-file`}
      />
      <div className="flex flex-wrap gap-2 mt-2">
        <button
          type="button"
          onClick={() => ref.current?.click()}
          disabled={busy}
          data-testid={`${testId}-replace`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-orange-300 text-orange-600 hover:bg-orange-50 text-xs font-semibold disabled:opacity-50"
        >
          <Upload size={13} /> Reemplazar
        </button>
        {custom && (
          <button
            type="button"
            onClick={restore}
            disabled={busy}
            data-testid={`${testId}-restore`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E5E0D8] text-ink/60 hover:text-ink text-xs font-semibold disabled:opacity-50"
          >
            <RotateCcw size={13} /> Original
          </button>
        )}
      </div>
    </div>
  );
}
