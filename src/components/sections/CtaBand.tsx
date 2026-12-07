import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { WhatsappIcon } from "@/components/ui/icons";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Pita ajakan menghubungi tim (Tahap R2).
 * Teksnya sudah tampil di situs: judul dan keterangan waktu balasan dari
 * halaman Kontak. Kedua tombol menuju tujuan yang sama dengan halaman itu.
 *
 * Dua tata letak:
 * - "split"  : teks kiri, tombol kanan (bawaan; halaman Tentang Kami).
 * - "center" : judul, teks, dan tombol tersusun di tengah dengan ruang
 *              sendiri di atas-bawah (Beranda, 4 Des 2026) - agar tidak
 *              terkesan menempel pada section sebelumnya.
 */
export function CtaBand({ layout = "split" }: { layout?: "split" | "center" }) {
  const centered = layout === "center";

  return (
    <Section
      id="hubungi"
      spacing="md"
      width="wide"
      className={centered ? "border-t border-line bg-surface-muted" : "pt-0 lg:pt-0"}
    >
      <Reveal
        className={cn(
          "relative overflow-hidden rounded-2xl bg-brand-900 text-white",
          centered
            ? "mx-auto flex max-w-4xl flex-col items-center px-6 py-10 text-center sm:px-10 sm:py-12 lg:px-16 lg:py-14"
            : "flex flex-col gap-8 p-7 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:py-12",
        )}
      >
        {centered ? (
          // Aksen garis emas tipis di atas kartu - elemen identitas yang sama dengan footer.
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 via-accent-400 to-brand-500"
          />
        ) : null}
        <div>
          <h2 className="text-[clamp(1.5rem,1.2rem+0.95vw,2.125rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-white">
            Sampaikan kebutuhan Anda
          </h2>
          <p
            className={cn(
              "mt-3 text-base leading-relaxed text-white/85",
              centered ? "mx-auto max-w-[36rem]" : "max-w-content",
            )}
          >
            Kirim permintaan penawaran atau pertanyaan teknis kepada tim kami. Kami biasanya
            membalas dalam 1-2 hari kerja.
          </p>
        </div>
        <div className={cn("flex flex-wrap gap-3", centered ? "mt-7 justify-center" : "shrink-0")}>
          <Button href="/contact" variant="accent" size="lg">
            Kirim pesan
          </Button>
          <Button
            href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
            variant="inverted"
            size="lg"
          >
            <WhatsappIcon aria-hidden="true" width={18} height={18} />
            Chat WhatsApp
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
