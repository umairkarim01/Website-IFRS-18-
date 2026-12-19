import Source from "@/components/Source";

// The reminder about local adoption, shown on Home and Your dates.
export default function PakistanNote() {
  return (
    <div className="note">
      <p>
        <strong>In Pakistan:</strong> the dates on this site are the ones set by
        the International Accounting Standards Board (IASB). A standard becomes
        part of IFRS as adopted in Pakistan once the Securities and Exchange
        Commission of Pakistan (SECP) notifies it, so confirm the date that
        applies to your company.
      </p>
      <Source from="pakistanProfile" />
    </div>
  );
}
