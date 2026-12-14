import { useEffect, useRef, useState } from 'react';
import { MascotIllustrationKey, MascotPreviewSlot } from '../data/siteContent';

interface MascotArtworkProps {
  slot: MascotPreviewSlot;
  size?: 'card' | 'modal' | 'hero-bg';
  isDancing?: boolean;
  /** True for visible/adjacent cards and modal previews to load eagerly. */
  priority?: boolean;
  /** True for the currently highlighted character to prioritize image decoding/fetching. */
  isActive?: boolean;
}

type ImageLoadStatus = 'idle' | 'loading' | 'loaded' | 'error';

function resolveImageFit(slot: MascotPreviewSlot, src?: string): 'contain' | 'cover' {
  if (slot.imageFit === 'contain' || slot.imageFit === 'cover') {
    return slot.imageFit;
  }

  if (!src) return 'contain';

  const cleanPath = src.split(/[?#]/)[0].toLowerCase();
  if (cleanPath.endsWith('.png')) {
    return 'contain';
  }

  return 'cover';
}

export function CharacterSvg({
  illustrationKey,
}: {
  illustrationKey: MascotIllustrationKey;
}) {
  switch (illustrationKey) {
    case 'black-gorilla':
      return (
        <svg viewBox="0 0 220 245" className="h-full w-full overflow-visible" aria-hidden="true">
          {/* Sturdy gorilla feet */}
          <g className="mascot-foot-left">
            <ellipse cx="84" cy="226" rx="22" ry="12" fill="#181B26" stroke="#334155" strokeWidth="2.5" />
            <ellipse cx="84" cy="228" rx="12" ry="5" fill="#333B4F" />
          </g>
          <g className="mascot-foot-right">
            <ellipse cx="136" cy="226" rx="22" ry="12" fill="#181B26" stroke="#334155" strokeWidth="2.5" />
            <ellipse cx="136" cy="228" rx="12" ry="5" fill="#333B4F" />
          </g>

          <g className="mascot-body">
            {/* Powerful playful gorilla arms with orange celebration wristbands */}
            <g className="mascot-arm-left">
              <path
                d="M68 144 C42 150 34 182 48 202 C56 212 72 206 74 190 C76 176 74 160 76 148 Z"
                fill="#181B26"
                stroke="#334155"
                strokeWidth="2.8"
              />
              <rect x="42" y="182" width="24" height="9" rx="4.5" transform="rotate(-14 54 186)" fill="#F97316" />
              <circle cx="53" cy="199" r="11" fill="#2A3042" stroke="#11131C" strokeWidth="2" />
            </g>
            <g className="mascot-arm-right">
              <path
                d="M152 144 C178 150 186 182 172 202 C164 212 148 206 146 190 C144 176 146 160 144 148 Z"
                fill="#181B26"
                stroke="#334155"
                strokeWidth="2.8"
              />
              <rect x="154" y="182" width="24" height="9" rx="4.5" transform="rotate(14 166 186)" fill="#F97316" />
              <circle cx="167" cy="199" r="11" fill="#2A3042" stroke="#11131C" strokeWidth="2" />
            </g>

            {/* Broad obsidian plush gorilla torso */}
            <ellipse cx="110" cy="180" rx="52" ry="46" fill="#141720" stroke="#334155" strokeWidth="3" />
            {/* Sculpted charcoal chest plate */}
            <path
              d="M78 164 C82 150 138 150 142 164 C146 188 134 210 110 212 C86 210 74 188 78 164 Z"
              fill="#2B3144"
            />
            <path d="M88 176 Q110 184 132 176" fill="none" stroke="#181B26" strokeWidth="2.5" strokeLinecap="round" />

            {/* Signature Orange & Cyan Party Bandana */}
            <path
              d="M74 142 Q110 158 146 142 L134 164 L110 174 L86 164 Z"
              fill="#EA580C"
              stroke="#FACC15"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon points="110,152 114,160 122,160 115,165 118,172 110,167 102,172 105,165 98,160 106,160" fill="#22D3EE" />

            {/* Expressive Black Gorilla Head */}
            <g className="mascot-head">
              {/* Rounded ears */}
              <circle cx="63" cy="96" r="13" fill="#181B26" stroke="#334155" strokeWidth="2.5" />
              <circle cx="64" cy="96" r="6" fill="#333B4F" />
              <circle cx="157" cy="96" r="13" fill="#181B26" stroke="#334155" strokeWidth="2.5" />
              <circle cx="156" cy="96" r="6" fill="#333B4F" />

              {/* Domed gorilla crown & head fur */}
              <path
                d="M66 102 C64 60 84 42 110 42 C136 42 156 60 154 102 C154 132 136 144 110 144 C84 144 66 132 66 102 Z"
                fill="#141720"
                stroke="#334155"
                strokeWidth="3"
              />
              {/* Subtle glossy fur rim highlight */}
              <path
                d="M84 54 Q110 45 136 54"
                fill="none"
                stroke="#22D3EE"
                strokeOpacity="0.45"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Sculpted gorilla face mask & friendly muzzle */}
              <ellipse cx="110" cy="108" rx="34" ry="27" fill="#343B4E" />
              <path
                d="M78 90 Q110 78 142 90"
                fill="none"
                stroke="#141720"
                strokeWidth="7"
                strokeLinecap="round"
              />

              {/* Cheerful sparkling eyes */}
              <circle cx="94" cy="92" r="7.5" fill="#FFFFFF" />
              <circle cx="95.5" cy="92" r="4.2" fill="#0F172A" />
              <circle cx="97" cy="90" r="1.7" fill="#FFFFFF" />

              <circle cx="126" cy="92" r="7.5" fill="#FFFFFF" />
              <circle cx="124.5" cy="92" r="4.2" fill="#0F172A" />
              <circle cx="126" cy="90" r="1.7" fill="#FFFFFF" />

              {/* Classic wide friendly gorilla nose */}
              <ellipse cx="110" cy="107" rx="16" ry="9" fill="#252B3B" />
              <ellipse cx="104" cy="107" rx="3.2" ry="2.4" fill="#0F172A" />
              <ellipse cx="116" cy="107" rx="3.2" ry="2.4" fill="#0F172A" />

              {/* Big joyful grin */}
              <path
                d="M92 120 Q110 134 128 120"
                fill="#FFFFFF"
                stroke="#11131C"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M95 122 Q110 129 125 122"
                fill="none"
                stroke="#F97316"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          </g>
        </svg>
      );

    case 'grey-gorilla':
      return (
        <svg viewBox="0 0 220 245" className="h-full w-full overflow-visible" aria-hidden="true">
          {/* Sturdy Silverback feet */}
          <g className="mascot-foot-left">
            <ellipse cx="84" cy="226" rx="22" ry="12" fill="#475569" stroke="#1E293B" strokeWidth="2.5" />
            <ellipse cx="84" cy="228" rx="12" ry="5" fill="#94A3B8" />
          </g>
          <g className="mascot-foot-right">
            <ellipse cx="136" cy="226" rx="22" ry="12" fill="#475569" stroke="#1E293B" strokeWidth="2.5" />
            <ellipse cx="136" cy="228" rx="12" ry="5" fill="#94A3B8" />
          </g>

          <g className="mascot-body">
            {/* Energetic Silverback arms with cyan wristbands */}
            <g className="mascot-arm-left">
              <path
                d="M68 144 C42 150 34 182 48 202 C56 212 72 206 74 190 C76 176 74 160 76 148 Z"
                fill="#64748B"
                stroke="#1E293B"
                strokeWidth="2.8"
              />
              <rect x="42" y="182" width="24" height="9" rx="4.5" transform="rotate(-14 54 186)" fill="#22D3EE" />
              <circle cx="53" cy="199" r="11" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
            </g>
            <g className="mascot-arm-right">
              <path
                d="M152 144 C178 150 186 182 172 202 C164 212 148 206 146 190 C144 176 146 160 144 148 Z"
                fill="#64748B"
                stroke="#1E293B"
                strokeWidth="2.8"
              />
              <rect x="154" y="182" width="24" height="9" rx="4.5" transform="rotate(14 166 186)" fill="#22D3EE" />
              <circle cx="167" cy="199" r="11" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
            </g>

            {/* Silverback grey plush torso */}
            <ellipse cx="110" cy="180" rx="52" ry="46" fill="#64748B" stroke="#1E293B" strokeWidth="3" />
            {/* Silver-light chest */}
            <path
              d="M78 164 C82 150 138 150 142 164 C146 188 134 210 110 212 C86 210 74 188 78 164 Z"
              fill="#CBD5E1"
            />
            <path d="M88 176 Q110 184 132 176" fill="none" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />

            {/* Cyan & Orange Festival Collar */}
            <path
              d="M74 142 Q110 158 146 142 L134 164 L110 174 L86 164 Z"
              fill="#0891B2"
              stroke="#22D3EE"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="110" cy="161" r="6" fill="#F97316" stroke="#FEF9C3" strokeWidth="1.5" />

            {/* Expressive Grey Silverback Head */}
            <g className="mascot-head">
              {/* Rounded ears */}
              <circle cx="63" cy="96" r="13" fill="#64748B" stroke="#1E293B" strokeWidth="2.5" />
              <circle cx="64" cy="96" r="6" fill="#CBD5E1" />
              <circle cx="157" cy="96" r="13" fill="#64748B" stroke="#1E293B" strokeWidth="2.5" />
              <circle cx="156" cy="96" r="6" fill="#CBD5E1" />

              {/* Silverback head silhouette */}
              <path
                d="M66 102 C64 60 84 42 110 42 C136 42 156 60 154 102 C154 132 136 144 110 144 C84 144 66 132 66 102 Z"
                fill="#64748B"
                stroke="#1E293B"
                strokeWidth="3"
              />
              {/* Silver crest fur highlight */}
              <path
                d="M82 56 Q110 44 138 56"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Cool slate face mask */}
              <ellipse cx="110" cy="108" rx="34" ry="27" fill="#94A3B8" />
              <path
                d="M78 90 Q110 78 142 90"
                fill="none"
                stroke="#475569"
                strokeWidth="7"
                strokeLinecap="round"
              />

              {/* Friendly sparkling eyes */}
              <circle cx="94" cy="92" r="7.5" fill="#FFFFFF" />
              <circle cx="95.5" cy="92" r="4.2" fill="#0F172A" />
              <circle cx="97" cy="90" r="1.7" fill="#FFFFFF" />

              <circle cx="126" cy="92" r="7.5" fill="#FFFFFF" />
              <circle cx="124.5" cy="92" r="4.2" fill="#0F172A" />
              <circle cx="126" cy="90" r="1.7" fill="#FFFFFF" />

              {/* Sculpted silverback nose */}
              <ellipse cx="110" cy="107" rx="16" ry="9" fill="#475569" />
              <ellipse cx="104" cy="107" rx="3.2" ry="2.4" fill="#0F172A" />
              <ellipse cx="116" cy="107" rx="3.2" ry="2.4" fill="#0F172A" />

              {/* Warm joyful smile */}
              <path
                d="M92 120 Q110 133 128 120"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M96 122 Q110 128 124 122"
                fill="none"
                stroke="#22D3EE"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          </g>
        </svg>
      );

    case 'panda':
      return (
        <svg viewBox="0 0 220 245" className="h-full w-full overflow-visible" aria-hidden="true">
          <g className="mascot-foot-left">
            <ellipse cx="88" cy="224" rx="19" ry="11" fill="#181B26" />
            <circle cx="88" cy="224" r="5" fill="#F97316" fillOpacity="0.8" />
          </g>
          <g className="mascot-foot-right">
            <ellipse cx="132" cy="224" rx="19" ry="11" fill="#181B26" />
            <circle cx="132" cy="224" r="5" fill="#F97316" fillOpacity="0.8" />
          </g>
          <g className="mascot-body">
            <g className="mascot-arm-left">
              <ellipse cx="61" cy="176" rx="14" ry="23" transform="rotate(26 61 176)" fill="#181B26" />
            </g>
            <g className="mascot-arm-right">
              <ellipse cx="159" cy="176" rx="14" ry="23" transform="rotate(-26 159 176)" fill="#181B26" />
            </g>
            <ellipse cx="110" cy="186" rx="46" ry="42" fill="#FFFFFF" stroke="#181B26" strokeWidth="3" />
            <path d="M68 166 Q110 178 152 166 Q148 152 110 150 Q72 152 68 166 Z" fill="#181B26" />
            <polygon points="110,176 114,185 124,185 116,191 119,201 110,195 101,201 104,191 96,185 106,185" fill="#F97316" />
            <g className="mascot-head">
              <circle cx="72" cy="62" r="16" fill="#181B26" />
              <circle cx="148" cy="62" r="16" fill="#181B26" />
              <polygon points="110,22 92,60 128,60" fill="#EA580C" stroke="#22D3EE" strokeWidth="2.5" strokeLinejoin="round" />
              <circle cx="110" cy="21" r="6" fill="#FACC15" />
              <ellipse cx="110" cy="102" rx="44" ry="40" fill="#FFFFFF" stroke="#181B26" strokeWidth="3" />
              <ellipse cx="92" cy="98" rx="12" ry="15" transform="rotate(-14 92 98)" fill="#181B26" />
              <ellipse cx="128" cy="98" rx="12" ry="15" transform="rotate(14 128 98)" fill="#181B26" />
              <circle cx="94" cy="95" r="4" fill="#FFFFFF" />
              <circle cx="126" cy="95" r="4" fill="#FFFFFF" />
              <ellipse cx="78" cy="114" rx="6" ry="3.5" fill="#F97316" fillOpacity="0.6" />
              <ellipse cx="142" cy="114" rx="6" ry="3.5" fill="#F97316" fillOpacity="0.6" />
              <ellipse cx="110" cy="110" rx="6.5" ry="4.5" fill="#181B26" />
              <path d="M99 119 Q110 128 121 119" fill="none" stroke="#181B26" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      );

    case 'lion':
      return (
        <svg viewBox="0 0 220 245" className="h-full w-full overflow-visible" aria-hidden="true">
          <g className="mascot-foot-left">
            <ellipse cx="88" cy="226" rx="18" ry="10" fill="#EA580C" stroke="#78350F" strokeWidth="2.5" />
          </g>
          <g className="mascot-foot-right">
            <ellipse cx="132" cy="226" rx="18" ry="10" fill="#EA580C" stroke="#78350F" strokeWidth="2.5" />
          </g>
          <g className="mascot-body">
            <g className="mascot-arm-left">
              <ellipse cx="62" cy="178" rx="14" ry="22" transform="rotate(24 62 178)" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
            </g>
            <g className="mascot-arm-right">
              <ellipse cx="158" cy="178" rx="14" ry="22" transform="rotate(-24 158 178)" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
            </g>
            <ellipse cx="110" cy="188" rx="44" ry="42" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
            <ellipse cx="110" cy="192" rx="25" ry="26" fill="#FEF3C7" />
            <polygon points="110,149 93,141 93,157" fill="#4C1D95" />
            <polygon points="110,149 127,141 127,157" fill="#4C1D95" />
            <circle cx="110" cy="149" r="5" fill="#FACC15" />
            <g className="mascot-head">
              <circle cx="110" cy="98" r="56" fill="#EA580C" stroke="#7C2D12" strokeWidth="3" strokeDasharray="16 6" />
              <circle cx="110" cy="98" r="49" fill="#EA580C" />
              <circle cx="72" cy="60" r="14" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
              <circle cx="72" cy="60" r="7" fill="#FDE68A" />
              <circle cx="148" cy="60" r="14" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
              <circle cx="148" cy="60" r="7" fill="#FDE68A" />
              <circle cx="110" cy="100" r="39" fill="#FACC15" stroke="#78350F" strokeWidth="3" />
              <circle cx="95" cy="93" r="5.5" fill="#1E0B3B" />
              <circle cx="97" cy="91" r="2" fill="#FFFFFF" />
              <circle cx="125" cy="93" r="5.5" fill="#1E0B3B" />
              <circle cx="127" cy="91" r="2" fill="#FFFFFF" />
              <ellipse cx="83" cy="107" rx="6" ry="3.5" fill="#FB923C" fillOpacity="0.6" />
              <ellipse cx="137" cy="107" rx="6" ry="3.5" fill="#FB923C" fillOpacity="0.6" />
              <ellipse cx="110" cy="113" rx="16" ry="12" fill="#FEF9C3" />
              <polygon points="110,106 103,112 117,112" fill="#7C2D12" />
              <path d="M100 118 Q110 127 120 118" fill="none" stroke="#7C2D12" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      );

    case 'teddy':
      return (
        <svg viewBox="0 0 220 245" className="h-full w-full overflow-visible" aria-hidden="true">
          <g className="mascot-foot-left">
            <ellipse cx="88" cy="224" rx="18" ry="11" fill="#92400E" stroke="#581C87" strokeWidth="2.5" />
          </g>
          <g className="mascot-foot-right">
            <ellipse cx="132" cy="224" rx="18" ry="11" fill="#92400E" stroke="#581C87" strokeWidth="2.5" />
          </g>
          <g className="mascot-body">
            <g className="mascot-arm-left">
              <ellipse cx="62" cy="178" rx="14" ry="22" transform="rotate(24 62 178)" fill="#B45309" stroke="#581C87" strokeWidth="3" />
            </g>
            <g className="mascot-arm-right">
              <ellipse cx="158" cy="178" rx="14" ry="22" transform="rotate(-24 158 178)" fill="#B45309" stroke="#581C87" strokeWidth="3" />
            </g>
            <ellipse cx="110" cy="186" rx="45" ry="42" fill="#B45309" stroke="#581C87" strokeWidth="3" />
            <ellipse cx="110" cy="190" rx="26" ry="27" fill="#FDE68A" />
            <polygon points="110,147 90,138 90,156" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.5" />
            <polygon points="110,147 130,138 130,156" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.5" />
            <circle cx="110" cy="147" r="5.5" fill="#FACC15" />
            <g className="mascot-head">
              <circle cx="72" cy="62" r="16" fill="#B45309" stroke="#581C87" strokeWidth="3" />
              <circle cx="72" cy="62" r="8" fill="#FDE68A" />
              <circle cx="148" cy="62" r="16" fill="#B45309" stroke="#581C87" strokeWidth="3" />
              <circle cx="148" cy="62" r="8" fill="#FDE68A" />
              <circle cx="110" cy="100" r="42" fill="#D97706" stroke="#581C87" strokeWidth="3" />
              <circle cx="94" cy="92" r="5.5" fill="#1E0B3B" />
              <circle cx="96" cy="90" r="2" fill="#FFFFFF" />
              <circle cx="126" cy="92" r="5.5" fill="#1E0B3B" />
              <circle cx="128" cy="90" r="2" fill="#FFFFFF" />
              <ellipse cx="110" cy="114" rx="18" ry="14" fill="#FEF3C7" />
              <ellipse cx="110" cy="108" rx="7" ry="5" fill="#4C1D95" />
              <path d="M99 118 Q110 128 121 118" fill="none" stroke="#4C1D95" strokeWidth="2.8" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      );

    case 'elephant':
      return (
        <svg viewBox="0 0 220 245" className="h-full w-full overflow-visible" aria-hidden="true">
          <g className="mascot-foot-left">
            <ellipse cx="88" cy="225" rx="18" ry="10" fill="#6D28D9" stroke="#2E1065" strokeWidth="2.5" />
          </g>
          <g className="mascot-foot-right">
            <ellipse cx="132" cy="225" rx="18" ry="10" fill="#6D28D9" stroke="#2E1065" strokeWidth="2.5" />
          </g>
          <g className="mascot-body">
            <g className="mascot-arm-left">
              <ellipse cx="62" cy="178" rx="13" ry="21" transform="rotate(22 62 178)" fill="#8B5CF6" stroke="#2E1065" strokeWidth="3" />
            </g>
            <g className="mascot-arm-right">
              <ellipse cx="158" cy="178" rx="13" ry="21" transform="rotate(-22 158 178)" fill="#8B5CF6" stroke="#2E1065" strokeWidth="3" />
            </g>
            <ellipse cx="110" cy="188" rx="46" ry="40" fill="#7C3AED" stroke="#2E1065" strokeWidth="3" />
            <path d="M78 160 Q110 176 142 160 L138 208 Q110 216 82 208 Z" fill="#F97316" stroke="#FACC15" strokeWidth="2.5" />
            <g className="mascot-head">
              <ellipse cx="54" cy="100" rx="30" ry="38" fill="#8B5CF6" stroke="#2E1065" strokeWidth="3" />
              <ellipse cx="56" cy="102" rx="18" ry="25" fill="#FDE68A" />
              <ellipse cx="166" cy="100" rx="30" ry="38" fill="#8B5CF6" stroke="#2E1065" strokeWidth="3" />
              <ellipse cx="164" cy="102" rx="18" ry="25" fill="#FDE68A" />
              <circle cx="110" cy="100" r="41" fill="#A78BFA" stroke="#2E1065" strokeWidth="3" />
              <polygon points="86,64 94,42 110,56 126,42 134,64" fill="#FACC15" stroke="#EA580C" strokeWidth="2.5" strokeLinejoin="round" />
              <circle cx="94" cy="94" r="5" fill="#1E0B3B" />
              <circle cx="96" cy="92" r="1.8" fill="#FFFFFF" />
              <circle cx="126" cy="94" r="5" fill="#1E0B3B" />
              <circle cx="128" cy="92" r="1.8" fill="#FFFFFF" />
              <path
                d="M110 104 C110 126 126 134 134 122 C138 116 132 110 126 114"
                fill="none"
                stroke="#7C3AED"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M110 104 C110 126 126 134 134 122 C138 116 132 110 126 114"
                fill="none"
                stroke="#C4B5FD"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path d="M94 116 Q102 122 108 117" fill="none" stroke="#2E1065" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      );
  }
}

export function MascotArtwork({
  slot,
  size = 'card',
  isDancing = false,
  priority = false,
  isActive = false,
}: MascotArtworkProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const useGalleryPhoto = size !== 'hero-bg' && Boolean(slot.galleryImageUrl?.trim());
  const primarySrc = useGalleryPhoto
    ? slot.galleryImageUrl!.trim()
    : slot.imageUrl?.trim() || slot.webpUrl?.trim() || '';
  const resolvedAlt = useGalleryPhoto
    ? slot.galleryImageAlt || slot.imageAlt || slot.name
    : slot.imageAlt || slot.name;
  const hasPhotoSource = Boolean(primarySrc);

  const [loadStatus, setLoadStatus] = useState<ImageLoadStatus>(
    hasPhotoSource ? 'loading' : 'idle'
  );

  useEffect(() => {
    if (!hasPhotoSource) {
      setLoadStatus('idle');
      return;
    }

    const img = imgRef.current;
    if (img && img.complete) {
      setLoadStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
    } else {
      setLoadStatus('loading');
    }
  }, [hasPhotoSource, primarySrc, slot.webpUrl]);

  const stagePalette = {
    purple: {
      bg: 'from-[#240B4F] via-[#4C1D95] to-[#170636] midnight:from-[#0C1018] midnight:via-[#111827] midnight:to-[#07080D]',
      ring: '#22D3EE',
      festiveRing: '#FACC15',
    },
    orange: {
      bg: 'from-[#3D1206] via-[#7C2D12] to-[#240B4F] midnight:from-[#1B110A] midnight:via-[#141722] midnight:to-[#07080D]',
      ring: '#F97316',
      festiveRing: '#FACC15',
    },
    cyan: {
      bg: 'from-[#0E2936] via-[#1B3A54] to-[#170636] midnight:from-[#061820] midnight:via-[#101827] midnight:to-[#07080D]',
      ring: '#22D3EE',
      festiveRing: '#22D3EE',
    },
    yellow: {
      bg: 'from-[#2E1065] via-[#5B21B6] to-[#6B3A0E] midnight:from-[#081A22] midnight:via-[#121826] midnight:to-[#07080D]',
      ring: '#22D3EE',
      festiveRing: '#F97316',
    },
  }[slot.accentTone];

  const showPhoto = hasPhotoSource && loadStatus !== 'error';
  const resolvedFit = useGalleryPhoto ? 'cover' : resolveImageFit(slot, primarySrc);
  const isCutout = resolvedFit === 'contain';
  const objectPosition = useGalleryPhoto
    ? '50% 35%'
    : isCutout
      ? slot.imageFit === 'contain' && slot.imagePosition
        ? slot.imagePosition
        : '50% 100%'
      : slot.imagePosition || '50% 20%';

  if (size === 'hero-bg') {
    return (
      <div className={`relative h-full w-full ${isDancing ? 'mascot-dancing' : ''}`}>
        {showPhoto ? (
          <div className="hero-mascot-feather relative h-full w-full overflow-hidden rounded-[2.2rem]">
            <picture className="block h-full w-full">
              {slot.webpUrl && slot.imageUrl && slot.webpUrl !== slot.imageUrl && (
                <source type="image/webp" srcSet={slot.webpUrl} />
              )}
              <img
                ref={imgRef}
                src={primarySrc}
                alt={resolvedAlt}
                width={600}
                height={800}
                loading="eager"
                decoding="async"
                fetchPriority={isActive ? 'high' : 'auto'}
                draggable={false}
                referrerPolicy="no-referrer"
                onLoad={() => setLoadStatus('loaded')}
                onError={() => setLoadStatus('error')}
                className={`mascot-photo-cutout h-full w-full select-none object-cover object-center transition-opacity duration-300 ${
                  loadStatus === 'loaded' ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </picture>
          </div>
        ) : (
          <div className="h-full w-full drop-shadow-[0_24px_38px_rgba(0,0,0,0.55)]">
            <CharacterSvg illustrationKey={slot.illustrationKey} />
          </div>
        )}
      </div>
    );
  }

  const imgWidth = useGalleryPhoto ? 640 : size === 'modal' ? 600 : 480;
  const imgHeight = useGalleryPhoto ? 480 : size === 'modal' ? 800 : 640;
  const imgSizes =
    size === 'modal'
      ? '(max-width: 640px) 92vw, 460px'
      : '(max-width: 640px) 260px, (max-width: 1024px) 290px, 310px';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl bg-[#070910] ${
        useGalleryPhoto
          ? 'aspect-[4/3]'
          : size === 'modal'
            ? 'aspect-[4/4.2] max-h-[380px]'
            : 'aspect-[3/3.85]'
      } ${!showPhoto ? `bg-gradient-to-b ${stagePalette.bg}` : ''} ${
        isDancing && !useGalleryPhoto ? 'mascot-dancing' : ''
      }`}
    >
      {/* Stage spotlight & pedestal backdrop for transparent PNGs or SVG fallback */}
      {(!showPhoto || isCutout) && (
        <svg
          viewBox="0 0 240 260"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id={`stage-halo-${slot.id}-${size}`} cx="50%" cy="84%" r="50%">
              <stop offset="0%" stopColor={stagePalette.festiveRing} stopOpacity="0.32" />
              <stop offset="100%" stopColor="#07080D" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g className="mascot-stage-shadow">
            <ellipse cx="120" cy="222" rx="92" ry="28" fill={`url(#stage-halo-${slot.id}-${size})`} />
            <ellipse
              cx="120"
              cy="222"
              rx="74"
              ry="14"
              fill="none"
              stroke={stagePalette.ring}
              strokeOpacity="0.45"
              strokeWidth="1.75"
            />
          </g>
        </svg>
      )}

      {showPhoto ? (
        <div className="relative h-full w-full">
          {loadStatus === 'loading' && (
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center bg-[#070910]"
            >
              <div className="h-10 w-10 rounded-full border-2 border-[#22D3EE]/30 border-t-[#F97316] motion-safe:animate-spin" />
            </div>
          )}

          <picture className="block h-full w-full">
            {!useGalleryPhoto && slot.webpUrl && slot.imageUrl && slot.webpUrl !== slot.imageUrl && (
              <source type="image/webp" srcSet={slot.webpUrl} sizes={imgSizes} />
            )}
            <img
              ref={imgRef}
              src={primarySrc}
              alt={resolvedAlt}
              width={imgWidth}
              height={imgHeight}
              sizes={imgSizes}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={isActive ? 'high' : 'auto'}
              draggable={false}
              referrerPolicy="no-referrer"
              onLoad={() => setLoadStatus('loaded')}
              onError={() => setLoadStatus('error')}
              style={{ objectPosition: size === 'modal' && !useGalleryPhoto ? '50% 50%' : objectPosition }}
              className={`h-full w-full select-none transition-all duration-300 ${
                loadStatus === 'loaded' ? 'opacity-100' : 'opacity-0'
              } ${
                useGalleryPhoto
                  ? 'object-cover group-hover:scale-[1.04]'
                  : size === 'modal'
                    ? 'mascot-photo-framed object-contain p-1'
                    : isCutout
                      ? 'mascot-photo-cutout object-contain p-3 pb-2 pt-5 drop-shadow-[0_14px_18px_rgba(0,0,0,0.55)]'
                      : 'mascot-photo-framed object-cover'
              }`}
            />
          </picture>

          {!isCutout && size !== 'modal' && loadStatus === 'loaded' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070910]/45 via-transparent to-transparent"
            />
          )}
        </div>
      ) : (
        <div
          className="relative flex h-full w-full flex-col items-center justify-center p-4"
          role="img"
          aria-label={slot.imageAlt || `Preview illustration for ${slot.name}`}
        >
          <div className="relative mx-auto flex w-full max-w-[172px] flex-1 items-center justify-center">
            <CharacterSvg illustrationKey={slot.illustrationKey} />
          </div>
          {loadStatus === 'error' && (
            <span className="sr-only">Costume image unavailable; showing preview.</span>
          )}
        </div>
      )}
    </div>
  );
}
